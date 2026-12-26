import { readFile } from "node:fs/promises";
import os from "node:os";
import path from "node:path";

export const DEFAULT_API_URL = "https://auth.owenonline.uk/novdora-api";

export async function loadConfig(env = process.env) {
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
    // Missing config is fine when env vars are used.
  }
  const apiKey = env.NOVDORA_API_KEY || fileConfig.apiKey || "";
  if (!apiKey) {
    throw new Error(
      'Missing Novdora API key. Set NOVDORA_API_KEY or create ~/.config/novdora/config.json with {"apiKey":"nvm_..."}.',
    );
  }
  const apiUrl = (
    env.NOVDORA_API_URL ||
    env.NOVDORA_API_BASE ||
    fileConfig.apiUrl ||
    DEFAULT_API_URL
  ).replace(/\/+$/, "");
  return { apiUrl, apiKey };
}

export async function apiRequest(config, method, requestPath, { query, body } = {}) {
  const params = new URLSearchParams();
  if (query) {
    for (const [key, raw] of Object.entries(query)) {
      if (raw === undefined || raw === null || raw === "") continue;
      const param = key === "tags" ? "tag" : key;
      const values = Array.isArray(raw) ? raw : [raw];
      for (const value of values)
        if (value !== undefined && value !== null && value !== "")
          params.append(param, String(value));
    }
  }
  const qs = params.toString();
  const url = `${config.apiUrl}${requestPath}${qs ? `?${qs}` : ""}`;
  const headers = { Accept: "application/json", "X-API-Key": config.apiKey };
  const init = { method, headers };
  if (body !== undefined) {
    headers["Content-Type"] = "application/json";
    init.body = JSON.stringify(body);
  }
  for (let attempt = 1; attempt <= 3; attempt += 1) {
    const response = await fetch(url, init);
    const text = await response.text();
    let payload = {};
    if (text) {
      try {
        payload = JSON.parse(text);
      } catch {
        payload = {};
      }
    }
    if (response.ok) return payload;
    const code = typeof payload.error === "string" ? payload.error : `http_${response.status}`;
    if (
      response.status === 429 &&
      code !== "daily_quota_exceeded" &&
      code !== "monthly_quota_exceeded" &&
      attempt < 3
    ) {
      const wait = Number(response.headers.get("retry-after") ?? 1);
      await new Promise((resolve) => setTimeout(resolve, Math.min(5, Math.max(0.2, wait)) * 1000));
      continue;
    }
    throw new Error(
      `Novdora API ${response.status} [${code}]: ${payload.message || payload.error || "request failed"}`,
    );
  }
  throw new Error("Novdora API request failed");
}
