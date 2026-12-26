# Novdora API Reference (Markdown)

Base URL: `https://auth.owenonline.uk/novdora-api`

The Novdora REST API v1 lets developers read and write synced links, groups,
tags, webhooks and API keys. Free accounts can create a **read-only API key**
for a 3,000 calls/month trial; paid plans unlock write scopes, batch writes and
higher monthly quotas. Responses are UTF-8 JSON, writes use `POST` / `PATCH` /
`DELETE`, and every response is `Cache-Control: no-store`.

Machine-readable versions:

- OpenAPI 3.1: <https://novdora.uk/api/openapi.json>
- Postman collection: <https://novdora.uk/api/novdora.postman_collection.json>
- LLM index: <https://novdora.uk/llms.txt>
- Interactive docs: <https://novdora.uk/api/>
- API changelog: <https://novdora.uk/api/changelog/>
- Public status: <https://novdora.uk/status/>

## One-line install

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
      "env": { "NOVDORA_API_KEY": "nvm_YOUR_KEY" }
    }
  }
}
```

Hosted Streamable HTTP endpoint (no local install):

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

### CLI

```bash
npm install -g @novdora/cli   # or: npx @novdora/cli --help
NOVDORA_API_KEY=nvm_YOUR_KEY npx @novdora/cli links search "design" --json
```

### TypeScript SDK

```bash
npm install @novdora/sdk
```

```ts
import { NovdoraClient } from "@novdora/sdk";
const client = new NovdoraClient({ apiKey: process.env.NOVDORA_API_KEY! });
const results = await client.searchLinks({ q: "design", limit: 10 });
```

### Python SDK

```bash
# From this repository (zero third-party dependencies)
pip install ./packages/sdk-python
```

```python
from novdora import NovdoraClient

client = NovdoraClient(api_key="nvm_YOUR_KEY")
print(client.get_me())
```

## Authentication, scopes & limits

Data endpoints accept either header:

```http
X-API-Key: nvm_YOUR_KEY
Authorization: Bearer nvm_YOUR_KEY
```

- **Scopes**: `read` allows read endpoints (links, groups, tags, search,
  account, export, sync status, webhook reads). `write` allows create/update/
  delete, batch writes, webhook management and replay. A read-only key calling
  a write endpoint receives `403 insufficient_scope`.
- **Free read-only trial**: free accounts can create keys with only the `read`
  scope and call read endpoints. Write endpoints and requesting `write` scope
  return `403 premium_required`.
- **Monthly quota**: free 3,000 requests/month (read-only); monthly 30,000;
  yearly, lifetime and team 60,000. Resets at UTC 00:00 on the 1st of each
  month. `GET /api/v1/me` and key-management responses expose
  `monthlyLimit`, `usedThisMonth`, `remainingThisMonth`, `resetAt` and
  `resetSeconds`; `dailyLimit`, `usedToday` and `remainingToday` remain as
  aliases of the monthly values.
- **Rate limit**: paid 5 requests/second, free 1 request/second, counted per
  account across all keys (1-second sliding window). Exceeding it returns
  `429 rate_limited` with `Retry-After` and does not consume quota.
- **Charging**: requests that authenticate, pass key/scope/plan checks and
  match a route count against the monthly quota. Failed auth, rate-limited
  requests and 404/405 responses do not consume quota. Batch requests are
  charged once per submitted item (`items.length`, including validation
  failures) and consume one rate-limit slot.
- **Response headers**: `X-Quota-Limit`, `X-Quota-Remaining`, `X-Quota-Reset`,
  `X-RateLimit-Limit`, `X-RateLimit-Remaining`, `X-RateLimit-Reset`,
  `Retry-After` (on 429) and `X-Request-Id` on every response.
- **CORS**: `Access-Control-Allow-Origin: *`, methods `GET, POST, PATCH, DELETE,
  OPTIONS`, headers `X-API-Key, Authorization, Content-Type,
  X-Novdora-Delivery, X-Request-Id`.

## Errors and request IDs

Errors use one envelope for `/api/v1/*` and `/api/me/*`:

```json
{
  "error": "link_exists",
  "message": "An active link with this URL already exists.",
  "requestId": "8f2b8c6e-4c43-4e5f-9c0d-1a2b3c4d5e6f",
  "details": { "id": "l-docs" }
}
```

Every response carries `X-Request-Id`. A valid client-supplied value
(`[A-Za-z0-9][A-Za-z0-9._:-]{0,127}`) is echoed; otherwise the server generates a
UUID. Server logs record only route/status/error and requestId, never API keys,
bookmark contents or webhook payloads.

| Status | Codes |
| --- | --- |
| 400 | `bad_request`, `invalid_limit`, `invalid_offset`, `invalid_cursor`, `invalid_fields`, `invalid_format`, `invalid_url`, `invalid_tags`, `invalid_title`, `invalid_description`, `invalid_summary`, `invalid_favorite`, `invalid_order`, `invalid_parent_id`, `invalid_name`, `invalid_scopes`, `invalid_disabled`, `invalid_expires_at`, `expires_at_in_past`, `expires_at_too_far`, `no_changes`, `invalid_days`, `invalid_events`, `invalid_webhook_url`, `blocked_webhook_url`, `invalid_batch`, `batch_too_large` (`details.limit: 100`), `invalid_link_id`, `invalid_group_id`, `invalid_webhook_id`, `invalid_delivery_id` |
| 401 | `missing_api_key`, `invalid_api_key`, `api_key_expired`, `unauthorized` |
| 403 | `premium_required`, `insufficient_scope`, `api_key_disabled` |
| 404 | `not_found`, `link_not_found`, `group_not_found`, `webhook_not_found`, `delivery_not_found`, `api_key_not_found`, `no_sync_data` |
| 405 | `method_not_allowed` (with `Allow` header) |
| 409 | `link_exists`, `group_exists`, `api_key_exists`, `api_key_limit` (`details.limit: 10`), `delivery_payload_unavailable` |
| 429 | `rate_limited`, `monthly_quota_exceeded` |
| 500 | `sync_data_invalid` |

## Pagination and field projection

The five read endpoints support `limit` (1–200), `cursor`, `offset` and
`fields`:

- `GET /api/v1/links`
- `GET /api/v1/groups`
- `GET /api/v1/groups/:id/links`
- `GET /api/v1/search`
- `GET /api/v1/tags`

Without `limit` (and without `cursor`) they keep the original shapes (`links`
group tree / `groups` count tree / `{ links }` / etc.) for older clients. With
`limit` or `cursor`, they return:

```json
{
  "items": [],
  "nextCursor": "eyJvIjoyMH0",
  "meta": { "total": 120, "count": 20, "limit": 20, "offset": 0, "generatedAt": "..." }
}
```

`search` also keeps its `links` alias. `cursor` takes precedence over `offset`.
Invalid values return `400 invalid_limit` / `invalid_offset` / `invalid_cursor`
/ `invalid_fields`. `fields` accepts comma-separated or repeated parameters and
is validated against the resource's allowed fields (`LINK_FIELDS`, `GROUP_FIELDS`
or `TAG_FIELDS`); tree structure keys (`links`, `children`) are always kept.

## Data endpoints

| Method | Path | Description |
| --- | --- | --- |
| GET | `/api/v1/me` | Plan, scopes, monthly limit/usage, reset time and per-second rate limit |
| GET | `/api/v1/search` | Search with `q`, repeated `tag` (AND), `favorite`, pagination and `fields` |
| GET | `/api/v1/links` | Group tree + `ungrouped`, or paginated flat `items` |
| POST | `/api/v1/links` | Create link: `url` required; optional `title`, `description`, `summary`, `tags`, `groupId`, `favorite` |
| GET | `/api/v1/links/:id` | Fetch active link |
| PATCH | `/api/v1/links/:id` | Update link fields |
| DELETE | `/api/v1/links/:id` | Soft-delete to trash; `?permanent=true` purges |
| POST | `/api/v1/links/:id/restore` | Restore from trash |
| POST / PATCH / DELETE | `/api/v1/links/batch` | Batch create / update / soft-delete up to 100 links |
| GET | `/api/v1/groups` | Group tree with counts, or paginated flat `items` |
| POST | `/api/v1/groups` | Create group: `name` required; optional `parentId`, `order` |
| GET | `/api/v1/groups/:id` | Group with links, children and `path` |
| PATCH | `/api/v1/groups/:id` | Rename, move or reorder group |
| DELETE | `/api/v1/groups/:id` | Delete group subtree; `?deleteLinks=true` soft-deletes links |
| GET | `/api/v1/groups/:id/links` | Group links; `?recursive=1`, pagination and `fields` |
| GET | `/api/v1/tags` | Tag counts, or paginated flat `items` |
| GET | `/api/v1/export` | Full account export (`format=json` or `format=json.gz`) |
| GET | `/api/v1/sync/status` | Last sync time, revision, active/deleted counts and snapshot size |

Writes strip tracking parameters, derive a title when omitted, return
`409 link_exists` for duplicate active URLs and `409 group_exists` for
duplicate siblings, and trigger matching webhook events. Writes merge
atomically into the latest sync snapshot and preserve cloud history.

### Batch links

`POST /api/v1/links/batch` creates, `PATCH` updates (items include `id` plus
patch fields), and `DELETE` soft-deletes. Body: `{ "items": [...] }`, 1–100
items; empty/non-array returns `400 invalid_batch`, more than 100 returns
`400 batch_too_large` (`details.limit: 100`). Quota is charged once by
`items.length`; if remaining quota is insufficient the whole batch returns
`429 monthly_quota_exceeded` and executes nothing. Items run sequentially in
one snapshot transaction; a failure does not roll back successful items. The
response is always `200` for an accepted batch:

```json
{
  "total": 3,
  "succeeded": 1,
  "failed": 2,
  "results": [
    { "index": 0, "ok": true, "link": { "id": "l_ab12", "url": "https://example.com/a" } },
    { "index": 1, "ok": false, "error": "invalid_url" },
    { "index": 2, "ok": false, "error": "link_exists", "details": { "id": "l-docs" } }
  ]
}
```

### Export and sync status

`GET /api/v1/export` returns:

```json
{
  "exportedAt": "2026-12-25T12:00:00.000Z",
  "formatVersion": 1,
  "account": { "userId": "u_1", "plan": "monthly", "premium": true },
  "groups": [],
  "links": [],
  "tags": [],
  "meta": {
    "groups": 0, "links": 0, "tags": 0,
    "revision": 12, "lastSyncedAt": "2026-12-25T11:59:00.000Z",
    "exportedAt": "2026-12-25T12:00:00.000Z"
  }
}
```

`?format=json.gz` returns gzip bytes as an attachment
(`novdora-export-<timestamp>.json.gz`). Trashed links are excluded from
`links` and counted in `/api/v1/sync/status.deletedLinks`.

`GET /api/v1/sync/status` returns:

```json
{
  "lastSyncedAt": "2026-12-25T11:59:00.000Z",
  "revision": 12,
  "snapshotVersion": 12,
  "links": 42,
  "groups": 5,
  "deletedLinks": 1,
  "bytes": 12345,
  "compressed": true,
  "generatedAt": "2026-12-25T12:00:00.000Z"
}
```

It returns `404 no_sync_data` when the account has no sync snapshot.

## Webhooks

Supported events: `link.created`, `link.updated`, `link.deleted`,
`link.restored`, `group.created`, `group.updated`, `group.deleted`,
`sync.updated`.

| Method | Path | Description |
| --- | --- | --- |
| GET / POST | `/api/v1/webhooks` | List (secrets omitted) or create (returns one-time `secret`) |
| GET / PATCH / DELETE | `/api/v1/webhooks/:id` | Read, update or delete a subscription |
| POST | `/api/v1/webhooks/:id/test` | Send a `webhook.test` delivery |
| GET | `/api/v1/webhooks/:id/deliveries` | Paginated delivery attempts (`limit`, `cursor`, `offset`) |
| POST | `/api/v1/webhooks/:id/deliveries/:deliveryId/replay` | Replay a failed delivery (new delivery id, same eventId/payload) |
| POST | `/api/v1/webhooks/:id/rotate-secret` | Rotate and return the new `whsec_...` secret once |

Deliveries are JSON `POST` requests with a 5 second timeout and no redirects.
Each attempt uses a 5-attempt policy (initial + retries after 5s, 30s, 5m,
30m) and retries reuse the same delivery id, `eventId` and payload. Delivery
logs are retained 30 days and at most 1,000 rows per webhook. Event envelopes
contain `{ id, eventId, deliveryId, event, occurredAt, createdAt, resourceType,
resourceId, data }`. Headers include `X-Novdora-Event`, `X-Novdora-Event-Id`,
`X-Novdora-Delivery`, `X-Novdora-Webhook-Id` and
`X-Novdora-Signature-256: sha256=<hex>` (HMAC-SHA256 over the raw request body
using the `whsec_...` secret). Targets must be public HTTP(S) URLs: credentials,
localhost, private/reserved IPs and DNS results resolving to those ranges are
rejected.

Replay creates a new delivery (new `whd_...` id, `replayOf` points to the
original) with the original `eventId` and stored payload; responses include
`{ delivered, delivery }`.

```js
import { createHmac, timingSafeEqual } from "node:crypto";

const expected = "sha256=" + createHmac("sha256", process.env.NOVDORA_WEBHOOK_SECRET)
  .update(rawBody)
  .digest("hex");
const a = Buffer.from(signatureHeader || "");
const b = Buffer.from(expected);
if (a.length !== b.length || !timingSafeEqual(a, b)) {
  return new Response("invalid signature", { status: 401 });
}
```

```python
import hashlib, hmac

expected = "sha256=" + hmac.new(secret.encode(), raw_body, hashlib.sha256).hexdigest()
if not hmac.compare_digest(signature_header or "", expected):
    return 401
```

See `examples/webhook-receiver/` for a runnable Node receiver and n8n workflow.

## API key management (login session token)

Management endpoints accept only the login session token
(`Authorization: Bearer <login session token>`), never an API key (`nvm_...`
receives 401). Free and paid accounts can manage keys.

| Method | Path | Description |
| --- | --- | --- |
| GET | `/api/me/api-keys` | Plan, monthly quota/usage, reset time, rate limit, `maxKeys` (10), `keys` (id/name/hint/scopes/primary/status) and primary `key`; no secrets |
| POST | `/api/me/api-keys` | Create key: `{ name, scopes?: ["read"|"write"], expiresAt?: timestamp|ISO|null }`; default paid `["read","write"]`, free `["read"]`; returns `201 { key: { ...summary, secret } }` |
| PATCH | `/api/me/api-keys/:id` | Update `name`, `expiresAt`, `disabled`, `scopes`; returns `{ key: summary }` |
| DELETE | `/api/me/api-keys/:id` | Revoke one key immediately; deleting the primary promotes the oldest remaining key |
| POST | `/api/me/api-keys/:id/rotate` | Rotate one key; old secret fails immediately with `401 invalid_api_key`; returns new secret once |
| GET/POST/PATCH/DELETE | `/api/me/api-key` | Legacy compatibility route mapped to the primary key; POST returns `409 api_key_exists` when the primary exists |
| POST | `/api/me/api-key/rotate` | Rotate the primary key |
| GET | `/api/me/api-key/usage?days=7\|30` | Monthly quota/usage plus daily series; includes legacy `dailyLimit/usedToday/remainingToday` aliases |

Up to 10 keys per account (`409 api_key_limit`). Secrets are returned once at
creation or rotation; the server stores only a SHA-256 hash and hint. Expiry
must be in the future and at most 10 years away.

## Hosted MCP endpoint

`POST /mcp` implements stateless MCP Streamable HTTP and shares the tool
definitions with `@novdora/mcp` (25 tools, including pagination, field
projection, batch links, export, sync status, webhook delivery listing and
replay). Authenticate with `Authorization: Bearer nvm_YOUR_KEY` (or
`X-API-Key`). Send JSON-RPC 2.0 messages such as `initialize`, `tools/list` and
`tools/call`; notifications return HTTP 202. Responses are `application/json`
by default or `text/event-stream` when the request `Accept` header includes
`text/event-stream`. `GET /mcp` returns 405.

```bash
curl -sS https://auth.owenonline.uk/novdora-api/mcp \
  -H "Authorization: Bearer $NOVDORA_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"jsonrpc":"2.0","id":1,"method":"tools/list"}'
```

## Status and changelog

- `GET /api/status` (public, CORS `*`): overall status plus `api`, `sync`,
  `auth`, `webhooks` and `mcp` components.
- `GET /health`: lightweight liveness probe `{ "ok": true, "service": "nav-man-sync" }`.
- Public pages: <https://novdora.uk/status/> and
  <https://novdora.uk/api/changelog/>.
