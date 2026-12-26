import { readFile } from "node:fs/promises";
import os from "node:os";
import path from "node:path";

export const DEFAULT_API_URL = "https://auth.owenonline.uk/novdora-api";

export class CliApiError extends Error {
  constructor(status, code, message, details, retryAfterSeconds = null) {
    super(message || code || `HTTP ${status}`);
    this.name = "CliApiError";
    this.status = status;
    this.code = code;
    this.details = details;
    this.retryAfterSeconds = retryAfterSeconds;
  }
}

function expandHome(filePath) {
  if (!filePath.startsWith("~/")) return filePath;
  return path.join(os.homedir(), filePath.slice(2));
}

export async function loadConfig(env = process.env) {
  let fileConfig = {};
  const configPath = env.NOVDORA_CONFIG
    ? expandHome(env.NOVDORA_CONFIG)
    : path.join(os.homedir(), ".config", "novdora", "config.json");
  try {
    const raw = await readFile(configPath, "utf8");
    const parsed = JSON.parse(raw);
    if (parsed && typeof parsed === "object") fileConfig = parsed;
  } catch {
    // Missing or malformed user config is treated as empty; env/flags still work.
  }
  const apiUrl = (
    env.NOVDORA_API_URL ||
    env.NOVDORA_API_BASE ||
    fileConfig.apiUrl ||
    DEFAULT_API_URL
  ).replace(/\/+$/, "");
  const apiKey = env.NOVDORA_API_KEY || fileConfig.apiKey || "";
  const sessionToken =
    env.NOVDORA_SESSION_TOKEN || env.NOVDORA_SESSION || fileConfig.sessionToken || "";
  return { apiUrl, apiKey, sessionToken };
}

function appendQuery(url, query) {
  if (!query) return url;
  const params = new URLSearchParams();
  for (const [key, raw] of Object.entries(query)) {
    if (raw === undefined || raw === null || raw === "") continue;
    const paramName = key === "tags" ? "tag" : key;
    const values = Array.isArray(raw) ? raw : [raw];
    for (const value of values) {
      if (value === undefined || value === null || value === "") continue;
      params.append(paramName, String(value));
    }
  }
  const encoded = params.toString();
  return encoded ? `${url}?${encoded}` : url;
}

export function createApiClient({
  apiUrl,
  apiKey,
  sessionToken = "",
  fetchImpl = globalThis.fetch,
}) {
  if (!apiKey) {
    throw new CliApiError(
      0,
      "missing_api_key",
      "Missing API key. Set NOVDORA_API_KEY or add apiKey to ~/.config/novdora/config.json.",
    );
  }
  async function request(method, requestPath, { query, body, retry = true, session = false } = {}) {
    const url = appendQuery(`${apiUrl}${requestPath}`, query);
    const headers = { Accept: "application/json" };
    if (session) {
      if (!sessionToken) {
        throw new CliApiError(
          0,
          "missing_session_token",
          "Missing login session token. Set NOVDORA_SESSION_TOKEN or add sessionToken to ~/.config/novdora/config.json.",
        );
      }
      headers.Authorization = `Bearer ${sessionToken}`;
    } else {
      headers["X-API-Key"] = apiKey;
    }
    const init = { method, headers };
    if (body !== undefined) {
      headers["Content-Type"] = "application/json";
      init.body = JSON.stringify(body);
    }
    let attempt = 0;
    while (true) {
      attempt += 1;
      let response;
      try {
        response = await fetchImpl(url, init);
      } catch (cause) {
        throw new CliApiError(
          0,
          "network_error",
          `Network error: ${cause instanceof Error ? cause.message : String(cause)}`,
        );
      }
      const text = await response.text();
      let payload = {};
      if (text) {
        try {
          const parsed = JSON.parse(text);
          if (parsed && typeof parsed === "object") payload = parsed;
        } catch {
          payload = {};
        }
      }
      const retryHeader = response.headers?.get?.("retry-after");
      const retryAfter = Number(retryHeader ?? payload.retryAfter ?? 0);
      if (!response.ok) {
        const code = typeof payload.error === "string" ? payload.error : `http_${response.status}`;
        const message =
          typeof payload.message === "string" && payload.message ? payload.message : code;
        if (
          retry &&
          response.status === 429 &&
          payload.error !== "daily_quota_exceeded" &&
          payload.error !== "monthly_quota_exceeded" &&
          attempt < 3
        ) {
          const waitMs =
            Math.min(5, Math.max(0.2, Number.isFinite(retryAfter) ? retryAfter : 1)) * 1000;
          await new Promise((resolve) => setTimeout(resolve, waitMs));
          continue;
        }
        throw new CliApiError(
          response.status,
          code,
          message,
          payload,
          Number.isFinite(retryAfter) && retryAfter > 0 ? retryAfter : null,
        );
      }
      return payload;
    }
  }
  async function requestBinary(method, requestPath, { query } = {}) {
    const url = appendQuery(`${apiUrl}${requestPath}`, query);
    let response;
    try {
      response = await fetchImpl(url, { method, headers: { "X-API-Key": apiKey } });
    } catch (cause) {
      throw new CliApiError(
        0,
        "network_error",
        `Network error: ${cause instanceof Error ? cause.message : String(cause)}`,
      );
    }
    if (!response.ok) {
      const text = await response.text();
      let payload = {};
      try {
        const parsed = text ? JSON.parse(text) : {};
        if (parsed && typeof parsed === "object") payload = parsed;
      } catch {
        payload = {};
      }
      const code = typeof payload.error === "string" ? payload.error : `http_${response.status}`;
      throw new CliApiError(
        response.status,
        code,
        typeof payload.message === "string" ? payload.message : code,
        payload,
      );
    }
    return new Uint8Array(await response.arrayBuffer());
  }
  return { request, requestBinary };
}
