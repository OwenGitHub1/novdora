# Changelog

All notable changes to `@novdora/cli` are documented here. The package follows
[Semantic Versioning](https://semver.org/).

## [1.0.0] - 2026-12-25

### Added

- Initial public release of the zero-dependency `novdora` CLI.
- Commands for `me`, `links` (list/search/get/add/update/delete/restore and
  batch create/update/delete), `groups` (including `groups links`), `tags list`,
  `export` (JSON/gzip), `sync status`, `webhooks` (including deliveries and
  replay) and `keys` (list/create/update/delete/rotate with session token).
- `--json` output, `bookmarks`/`lists` aliases and `~/.config/novdora/config.json`
  plus `NOVDORA_API_KEY` / `NOVDORA_SESSION_TOKEN` / `NOVDORA_API_URL` /
  `NOVDORA_CONFIG` configuration.
- Automatic retry of HTTP 429 responses using `Retry-After` (up to 3 attempts),
  except `daily_quota_exceeded` / `monthly_quota_exceeded`.

[1.0.0]: https://www.npmjs.com/package/@novdora/cli/v/1.0.0
