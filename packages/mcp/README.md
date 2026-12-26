# @novdora/mcp

Model Context Protocol server for the Novdora REST API. It exposes links,
groups, tags, account quota and webhooks as agent tools and is available as a
zero-dependency stdio server **or** as a hosted Streamable HTTP endpoint.

## Install / run with one line

### Claude Code

```bash
claude mcp add novdora -e NOVDORA_API_KEY=... -- npx -y @novdora/mcp
```

### Claude Desktop / Cursor (`mcpServers`)

```json
{
  "mcpServers": {
    "novdora": {
      "command": "npx",
      "args": ["-y", "@novdora/mcp"],
      "env": { "NOVDORA_API_KEY": "YOUR_NOVDORA_API_KEY" }
    }
  }
}
```

Optional: set `NOVDORA_API_URL` (default `https://auth.owenonline.uk/novdora-api`)
or create `~/.config/novdora/config.json`:

```json
{ "apiKey": "YOUR_NOVDORA_API_KEY", "apiUrl": "https://auth.owenonline.uk/novdora-api" }
```

### Hosted endpoint (no local install)

Claude Desktop, Cursor and other Streamable HTTP MCP clients can connect to:

```text
https://auth.owenonline.uk/novdora-api/mcp
```

with header `Authorization: Bearer YOUR_NOVDORA_API_KEY` (or `X-API-Key`).
Tool definitions are shared with the npm package. Example Cursor/Claude HTTP
configuration:

```json
{
  "mcpServers": {
    "novdora": {
      "url": "https://auth.owenonline.uk/novdora-api/mcp",
      "headers": { "Authorization": "Bearer YOUR_NOVDORA_API_KEY" }
    }
  }
}
```

## Tools

25 tools: `search_links`, `list_links`, `get_link`, `create_link`, `update_link`,
`delete_link`, `restore_link`, `batch_create_links`, `batch_update_links`,
`batch_delete_links`, `list_groups`, `list_group_links`, `get_group`,
`create_group`, `update_group`, `delete_group`, `list_tags`, `get_account`,
`export_data`, `sync_status`, `list_webhooks`, `create_webhook`,
`delete_webhook`, `list_webhook_deliveries`, `replay_webhook_delivery`.
Pagination (`limit`/`cursor`/`offset`) and `fields` projection are supported on
list/search/tag/group-link tools. Tool errors return `isError: true` so the
model can recover.

Free read-only API keys can call read tools (3,000 calls/month trial); write,
batch and webhook-management tools require a paid account and a `write` scope.
Scoped key management (`/api/me/api-keys*`) uses a login session token and is
not exposed through the API-key-authenticated MCP endpoint.

## Running from this repository

```bash
NOVDORA_API_KEY="YOUR_NOVDORA_API_KEY" \
  node packages/mcp/bin/novdora-mcp.mjs
```

The stdio server speaks newline-delimited JSON-RPC 2.0 (`initialize`, `ping`,
`tools/list`, `tools/call`) and prints protocol messages on stdout; diagnostics
go to stderr.

## Links

- [API documentation](https://novdora.uk/api/)
- [Changelog](./CHANGELOG.md)
- [server.json](./server.json) for the MCP registry
