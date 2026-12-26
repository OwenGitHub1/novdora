#!/usr/bin/env node
// Runnable MCP demo: spawns the repository's stdio server, performs the
// initialize/tools/list handshake and optionally calls search_links.
import { spawn } from "node:child_process";
import { createInterface } from "node:readline";
import path from "node:path";
import { fileURLToPath } from "node:url";

const here = path.dirname(fileURLToPath(import.meta.url));
const serverPath = path.resolve(here, "../../packages/mcp/bin/novdora-mcp.mjs");
const callTool = process.argv.includes("--call");
const apiKey = process.env.NOVDORA_API_KEY || "nvm_placeholder_key_for_handshake_only";

const child = spawn(process.execPath, [serverPath], {
  env: { ...process.env, NOVDORA_API_KEY: apiKey },
  stdio: ["pipe", "pipe", "inherit"],
});
const lines = createInterface({ input: child.stdout });
const pending = new Map();
let nextId = 1;

lines.on("line", (line) => {
  if (!line.trim()) return;
  let message;
  try {
    message = JSON.parse(line);
  } catch {
    return;
  }
  const waiter = pending.get(message.id);
  if (waiter) {
    pending.delete(message.id);
    waiter(message);
  }
});

function rpc(method, params) {
  const id = nextId++;
  return new Promise((resolve, reject) => {
    const timer = setTimeout(() => {
      pending.delete(id);
      reject(new Error(`MCP request timed out: ${method}`));
    }, 15000);
    pending.set(id, (message) => {
      clearTimeout(timer);
      if (message.error) reject(new Error(`${message.error.code}: ${message.error.message}`));
      else resolve(message.result);
    });
    child.stdin.write(`${JSON.stringify({ jsonrpc: "2.0", id, method, params })}\n`);
  });
}

try {
  const init = await rpc("initialize", {
    protocolVersion: "2025-03-26",
    capabilities: {},
    clientInfo: { name: "novdora-example", version: "1.0.0" },
  });
  console.log(`Connected to ${init.serverInfo.name} ${init.serverInfo.version} (protocol ${init.protocolVersion})`);
  child.stdin.write(`${JSON.stringify({ jsonrpc: "2.0", method: "notifications/initialized" })}\n`);
  const tools = await rpc("tools/list", {});
  console.log(`Tools (${tools.tools.length}): ${tools.tools.map((tool) => tool.name).join(", ")}`);
  if (callTool) {
    if (!process.env.NOVDORA_API_KEY) {
      console.error("Set NOVDORA_API_KEY to run the tools/call example.");
      process.exitCode = 2;
    } else {
      const result = await rpc("tools/call", {
        name: "search_links",
        arguments: { query: process.argv[3] || "docs", limit: 5 },
      });
      console.log(result.content?.[0]?.text || JSON.stringify(result));
    }
  }
} finally {
  child.stdin.end();
  child.kill();
}
