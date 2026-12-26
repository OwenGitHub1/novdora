#!/usr/bin/env node
import { createInterface } from "node:readline";
import { createMcpClient, loadMcpConfig } from "../lib/client.mjs";
import { createMcpHandler } from "../lib/mcp.mjs";

const HELP = `novdora-mcp ${"1.0.0"}

Model Context Protocol server for Novdora (stdio transport).

Environment:
  NOVDORA_API_KEY    API key from Novdora Settings -> API management (required)
  NOVDORA_API_URL    API base URL (default: https://auth.owenonline.uk/novdora-api)
  NOVDORA_CONFIG     Config JSON path (default: ~/.config/novdora/config.json)

Claude Code:
  claude mcp add novdora -e NOVDORA_API_KEY=... -- npx -y @novdora/mcp

Hosted Streamable HTTP:
  https://auth.owenonline.uk/novdora-api/mcp (Authorization: Bearer nvm_...)

Example MCP client config:
{"mcpServers":{"novdora":{"command":"npx","args":["-y","@novdora/mcp"],"env":{"NOVDORA_API_KEY":"YOUR_NOVDORA_API_KEY"}}}}
`;

if (process.argv.includes("--help") || process.argv.includes("-h")) {
  process.stdout.write(HELP);
  process.exit(0);
}
if (process.argv.includes("--version") || process.argv.includes("-v")) {
  process.stdout.write("1.0.0\n");
  process.exit(0);
}

const config = await loadMcpConfig();
let client;
try {
  client = createMcpClient(config);
} catch (error) {
  process.stderr.write(`${error instanceof Error ? error.message : String(error)}\n`);
  process.exit(1);
}

const handler = createMcpHandler({ client, output: process.stdout });
const reader = createInterface({ input: process.stdin, crlfDelay: Infinity });
reader.on("line", (line) => {
  if (!line.trim()) return;
  let message;
  try {
    message = JSON.parse(line);
  } catch {
    process.stdout.write(
      `${JSON.stringify({
        jsonrpc: "2.0",
        id: null,
        error: { code: -32700, message: "Parse error" },
      })}\n`,
    );
    return;
  }
  void handler.handle(message).catch((error) => {
    process.stderr.write(
      `MCP handler error: ${error instanceof Error ? error.message : String(error)}\n`,
    );
  });
});
