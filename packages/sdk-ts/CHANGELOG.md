# Changelog

All notable changes to `@novdora/sdk` are documented here. The package follows
[Semantic Versioning](https://semver.org/).

## [1.0.0] - 2026-12-25

### Added

- Initial public release of the zero-dependency TypeScript SDK.
- `NovdoraClient` covering links (list/search/get/create/update/delete/restore,
  pagination/fields, batch create/update/delete, export JSON/gzip, sync status),
  groups, tags, search, account quota and webhooks (including delivery pages and
  replay).
- Session-token API key management helpers (`getApiKeyState`, `createApiKey`,
  `updateApiKey`, `deleteApiKey`, `rotateApiKey`).
- `NovdoraApiError` with `status`, `code`, `message`, `details` and `retryAfterSeconds`.
- ESM build with bundled TypeScript declarations (`dist/index.js`, `dist/index.d.ts`).

[1.0.0]: https://www.npmjs.com/package/@novdora/sdk/v/1.0.0
