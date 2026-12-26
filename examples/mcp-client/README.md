# MCP client examples (Cursor / Claude)

Connect Claude Code, Claude Desktop, Cursor or another MCP client to Novdora.
Create an API key in Novdora **Settings → API management** first.

## One-line Claude Code setup

```bash
claude mcp add novdora -e NOVDORA_API_KEY=... -- npx -y @novdora/mcp
```

## Claude Desktop / Cursor (`mcpServers`)

Copy [`claude-desktop.json`](./claude-desktop.json) or
[`cursor.json`](./cursor.json) into the client configuration:

```json
{
  "mcpServers": {
    "novdora": {
      "command": "npx",
      "args": ["-y", "@novdora/mcp"],
      "env": { "NOVDORA_API_KEY": "nvm_YOUR_KEY" }
    }
  }
}
```

- Claude Desktop config path: `~/Library/Application Support/Claude/claude_desktop_config.json` (macOS) or `%APPDATA%\Claude\claude_desktop_config.json` (Windows).
- Cursor: **Settings → MCP → Add new MCP server** or edit `~/.cursor/mcp.json`.

## Hosted MCP (no local install)

Use [`hosted-mcp.json`](./hosted-mcp.json):

```json
{
  "mcpServers": {
    "novdora": {
      "url": "https://auth.owenonline.uk/novdora-api/mcp",
      "headers": { "Authorization": "Bearer nvm_YOUR_KEY" }
    }
  }
}
```

## Runnable local demo

The demo spawns the stdio server from this repository, performs the MCP
handshake and lists tools (it does not call the API, so a placeholder key is
enough for the handshake):

```bash
node examples/mcp-client/demo.mjs
```

With a real key it also demonstrates a `search_links` tool call:

```bash
NOVDORA_API_KEY=nvm_YOUR_KEY node examples/mcp-client/demo.mjs --call
```
