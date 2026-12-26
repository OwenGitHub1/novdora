#!/usr/bin/env node
// Minimal zero-dependency Novdora webhook receiver.
// Usage:
//   NOVDORA_WEBHOOK_SECRET=whsec_... PORT=8788 node examples/webhook-receiver/server.mjs
import { createHmac, timingSafeEqual } from "node:crypto";
import { createServer } from "node:http";

const PORT = Number(process.env.PORT || "8788");
const HOST = process.env.HOST || "127.0.0.1";
const SECRET = process.env.NOVDORA_WEBHOOK_SECRET || "";

function verify(rawBody, signatureHeader) {
  if (!SECRET || typeof signatureHeader !== "string") return false;
  const expected = `sha256=${createHmac("sha256", SECRET).update(rawBody).digest("hex")}`;
  const a = Buffer.from(signatureHeader);
  const b = Buffer.from(expected);
  return a.length === b.length && timingSafeEqual(a, b);
}

export function createReceiver() {
  return createServer((req, res) => {
    if (req.method !== "POST") {
      res.writeHead(405, { "content-type": "application/json", allow: "POST" });
      res.end(JSON.stringify({ error: "method_not_allowed" }));
      return;
    }
    const chunks = [];
    req.on("data", (chunk) => chunks.push(chunk));
    req.on("end", () => {
      const rawBody = Buffer.concat(chunks);
      if (!verify(rawBody, req.headers["x-novdora-signature-256"])) {
        res.writeHead(401, { "content-type": "application/json" });
        res.end(JSON.stringify({ error: "invalid_signature" }));
        return;
      }
      let event;
      try {
        event = JSON.parse(rawBody.toString("utf8"));
      } catch {
        res.writeHead(400, { "content-type": "application/json" });
        res.end(JSON.stringify({ error: "invalid_json" }));
        return;
      }
      console.log(
        `[novdora] ${event.event} delivery=${req.headers["x-novdora-delivery"] || event.id} data=${JSON.stringify(event.data)}`,
      );
      res.writeHead(200, { "content-type": "application/json" });
      res.end(JSON.stringify({ ok: true }));
    });
  });
}

const isMain =
  process.argv[1] && new URL(import.meta.url).pathname === process.argv[1].replace(/\\/g, "/");
if (isMain) {
  if (!SECRET) {
    console.error("Set NOVDORA_WEBHOOK_SECRET to the whsec_... secret from Novdora.");
    process.exit(2);
  }
  createReceiver().listen(PORT, HOST, () => {
    console.log(`Novdora webhook receiver listening on http://${HOST}:${PORT}`);
  });
}
