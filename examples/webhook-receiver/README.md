# Webhook receiver examples

Novdora webhooks deliver a JSON `POST` with:

- `X-Novdora-Event` (for example `link.created`)
- `X-Novdora-Delivery`
- `X-Novdora-Webhook-Id`
- `X-Novdora-Signature-256: sha256=<hex>` — HMAC-SHA256 over the **raw body**
  using the `whsec_...` secret shown once when the webhook is created/rotated.

## Run the local receiver

```bash
NOVDORA_WEBHOOK_SECRET="whsec_..." PORT=8788 node examples/webhook-receiver/server.mjs
```

It verifies the signature in constant time, logs each accepted event and
returns `200 { "ok": true }`. For local testing create the webhook with a
public tunnel URL (for example `https://your-tunnel.example/hook`) because
Novdora rejects localhost and private IP targets. Self-hosted deployments can
set `WEBHOOKS_ALLOW_PRIVATE=true` on the server for explicit private-network
deliveries.

Quick signature self-test with Node:

```bash
node -e '
const {createHmac}=require("node:crypto");
const body=JSON.stringify({id:"dlv_demo",event:"link.created",createdAt:Date.now(),data:{}});
const sig="sha256="+createHmac("sha256",process.env.NOVDORA_WEBHOOK_SECRET).update(body).digest("hex");
fetch("http://127.0.0.1:8788",{method:"POST",headers:{"content-type":"application/json","x-novdora-signature-256":sig},body}).then(r=>console.log(r.status));
'
```

## n8n workflow

Import [`n8n-workflow.json`](./n8n-workflow.json) into n8n:

1. Set the environment variable `NOVDORA_WEBHOOK_SECRET` in your n8n instance
   to the webhook secret.
2. Activate the workflow and copy the production webhook URL
   (`https://<your-n8n>/webhook/novdora`, or the test URL while editing).
3. In Novdora create a webhook pointing at that URL and subscribe to the
   events you need (`link.created`, `link.updated`, `link.deleted`,
   `link.restored`, `group.*`, `sync.updated`).

The Code node verifies `X-Novdora-Signature-256` against the raw request body
and throws on invalid signatures; connect further n8n nodes after it to route
the parsed `event` / `data` payload.
