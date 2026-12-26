# @novdora/sdk

Zero-dependency TypeScript client for the Novdora REST API (`v1`). Requires an
API key created in **Settings → API management**. Free accounts can create a
read-only key (3,000 calls/month trial); paid accounts get write scopes and
higher monthly quotas (30,000 for monthly, 60,000 for yearly/lifetime/team).

## Install

```bash
npm install @novdora/sdk
# or pnpm add @novdora/sdk
```

## Usage

```ts
import { NovdoraClient, NovdoraApiError } from "@novdora/sdk";

const client = new NovdoraClient({
  apiKey: process.env.NOVDORA_API_KEY!,
  // Optional; defaults to https://auth.owenonline.uk/novdora-api
  // baseUrl: "https://auth.owenonline.uk/novdora-api",
});

const results = await client.searchLinks({ q: "design", tags: ["inspiration"], limit: 20 });
console.log(results.links);

const link = await client.createLink({
  url: "https://example.com/article?utm_source=newsletter",
  title: "Example article",
  tags: ["reading"],
});

await client.updateLink(link.id, { favorite: true });
await client.deleteLink(link.id); // soft delete; pass { permanent: true } to purge
await client.restoreLink(link.id);

const webhook = await client.createWebhook({
  url: "https://hooks.example.com/novdora",
  events: ["link.created", "link.updated"],
});
console.log(webhook.secret); // shown once; use it to verify X-Novdora-Signature-256

// Pagination, field projection, batch, export and sync status
const page = await client.listLinks({ limit: 20, fields: ["id", "title", "url"] });
const batch = await client.createLinksBatch([
  { url: "https://example.com/a" },
  { url: "https://example.com/b" },
]);
const exported = await client.exportData(); // ExportData
const gzip = await client.exportData({ format: "json.gz" }); // Uint8Array
const status = await client.syncStatus();

// Webhook delivery replay
await client.replayWebhookDelivery(webhook.id, "whd_delivery_id");

// Scoped multi-key management uses a login session token
const sessionClient = new NovdoraClient({
  apiKey: process.env.NOVDORA_API_KEY!,
  sessionToken: process.env.NOVDORA_SESSION_TOKEN,
});
const keyState = await sessionClient.getApiKeyState();
const created = await sessionClient.createApiKey({ name: "CI", scopes: ["read"] });
await sessionClient.rotateApiKey(created.key.id);
await sessionClient.deleteApiKey(created.key.id);
```

Errors are thrown as `NovdoraApiError` with `status`, `code`, `message`,
`details` and `retryAfterSeconds` for 429 responses.

## Running from this repository

```bash
npx -y -p typescript@5.9.3 tsc -p packages/sdk-ts/tsconfig.json
node -e 'import("./packages/sdk-ts/dist/index.js").then((m) => console.log(Object.keys(m)))'
```

## Links

- [API documentation](https://novdora.uk/api/)
- [OpenAPI 3.1 specification](https://novdora.uk/api/openapi.json)
- [Changelog](./CHANGELOG.md)
