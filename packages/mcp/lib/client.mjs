import { readFile } from "node:fs/promises";
import os from "node:os";
import path from "node:path";

export const DEFAULT_API_URL = "https://auth.owenonline.uk/novdora-api";

class McpApiError extends Error {
  constructor(status, code, message, details) {
    super(message || code || `HTTP ${status}`);
    this.name = "McpApiError";
    this.status = status;
    this.code = code;
    this.details = details;
  }
}

export async function loadMcpConfig(env = process.env) {
  let fileConfig = {};
  const configPath = env.NOVDORA_CONFIG
    ? env.NOVDORA_CONFIG.startsWith("~/")
      ? path.join(os.homedir(), env.NOVDORA_CONFIG.slice(2))
      : env.NOVDORA_CONFIG
    : path.join(os.homedir(), ".config", "novdora", "config.json");
  try {
    const parsed = JSON.parse(await readFile(configPath, "utf8"));
    if (parsed && typeof parsed === "object") fileConfig = parsed;
  } catch {
    // Missing config is fine; environment variables still configure the server.
  }
  return {
    apiUrl: (
      env.NOVDORA_API_URL ||
      env.NOVDORA_API_BASE ||
      fileConfig.apiUrl ||
      DEFAULT_API_URL
    ).replace(/\/+$/, ""),
    apiKey: env.NOVDORA_API_KEY || fileConfig.apiKey || "",
  };
}

export function createMcpClient({ apiUrl, apiKey, fetchImpl = globalThis.fetch }) {
  if (!apiKey) {
    throw new McpApiError(
      0,
      "missing_api_key",
      "Missing NOVDORA_API_KEY. Create an API Key in Novdora Settings -> API management.",
    );
  }
  async function request(method, requestPath, { query, body } = {}) {
    const params = new URLSearchParams();
    if (query) {
      for (const [key, raw] of Object.entries(query)) {
        if (raw === undefined || raw === null || raw === "") continue;
        const param = key === "tags" ? "tag" : key;
        const values = Array.isArray(raw) ? raw : [raw];
        for (const value of values) {
          if (value === undefined || value === null || value === "") continue;
          params.append(param, typeof value === "boolean" ? String(value) : String(value));
        }
      }
    }
    const qs = params.toString();
    const url = `${apiUrl}${requestPath}${qs ? `?${qs}` : ""}`;
    const headers = { Accept: "application/json", "X-API-Key": apiKey };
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
        throw new McpApiError(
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
      if (!response.ok) {
        const code = typeof payload.error === "string" ? payload.error : `http_${response.status}`;
        const retryAfter = Number(response.headers?.get?.("retry-after") ?? 1);
        if (
          response.status === 429 &&
          code !== "daily_quota_exceeded" &&
          code !== "monthly_quota_exceeded" &&
          attempt < 3
        ) {
          const waitMs =
            Math.min(5, Math.max(0.2, Number.isFinite(retryAfter) ? retryAfter : 1)) * 1000;
          await new Promise((resolve) => setTimeout(resolve, waitMs));
          continue;
        }
        throw new McpApiError(response.status, code, payload.message || code, payload);
      }
      return payload;
    }
  }
  return { request };
}
