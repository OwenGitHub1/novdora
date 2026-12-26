# Changelog

All notable changes to `@novdora/mcp` are documented here. The package follows
[Semantic Versioning](https://semver.org/).

## [1.0.0] - 2026-12-25

### Added

- Initial public release under the `@novdora/mcp` package name (bin:
  `novdora-mcp`).
- Zero-dependency stdio JSON-RPC 2.0 MCP server exposing 25 tools for links,
  groups, tags, batch writes, export, sync status, account quota, webhooks with
  delivery pagination/replay, pagination and field projection.
- Compatible hosted Streamable HTTP endpoint at
  `https://auth.owenonline.uk/novdora-api/mcp` using `Authorization: Bearer`.
- `server.json` metadata for the MCP registry and Smithery configuration.

### Changed

- Renamed from `@novdora/mcp-server` to `@novdora/mcp`; the `novdora-mcp` bin
  name is unchanged.

[1.0.0]: https://www.npmjs.com/package/@novdora/mcp/v/1.0.0
