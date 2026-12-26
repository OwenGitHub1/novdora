# Changelog

## [1.0.0] - 2026-12-25

### Added

- Initial zero-dependency Python SDK (`novdora` package).
- Links (list/search/get/create/update/delete/restore, pagination/fields),
  batch create/update/delete, export JSON/gzip, sync status, groups, tags,
  webhooks (including delivery pagination/replay), account (`get_me`) and
  session-token scoped API key management (`get_api_keys`, `create_api_key`,
  `update_api_key`, `delete_api_key`, `rotate_api_key`) methods with type hints
  and docstrings.
- Structured errors (`NovdoraError`, `NovdoraConfigurationError`,
  `NovdoraNetworkError`, `NovdoraApiError` with `request_id`) and automatic
  `Retry-After` retry on HTTP 429 rate limits (except `daily_quota_exceeded` and
  `monthly_quota_exceeded`).
