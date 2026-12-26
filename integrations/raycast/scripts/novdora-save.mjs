#!/usr/bin/env node
// @raycast.schemaVersion 1
// @raycast.title Save Link to Novdora
// @raycast.mode compact
// @raycast.icon ➕
// @raycast.packageName Novdora
// @raycast.description Save a URL to Novdora (strips tracking parameters; uses clipboard when no URL is passed).
// @raycast.argument1 { "type": "text", "placeholder": "URL (empty = clipboard)", "optional": true }
// @raycast.argument2 { "type": "text", "placeholder": "Title (optional)", "optional": true }
// @raycast.argument3 { "type": "text", "placeholder": "Tags (comma separated)", "optional": true }

import { execFileSync } from "node:child_process";
import { apiRequest, loadConfig } from "../lib.mjs";

try {
  const config = await loadConfig();
  let url = process.argv[2]?.trim() ?? "";
  if (!url) {
    const clipboard = execFileSync("pbpaste", { encoding: "utf8" }).trim();
    url = clipboard.split(/\s+/).find((part) => /^https?:\/\//i.test(part)) ?? "";
  }
  if (!/^https?:\/\//i.test(url)) {
    throw new Error("Provide an http(s) URL in the argument or clipboard.");
  }
  const title = process.argv[3]?.trim() ?? "";
  const tags = (process.argv[4] ?? "")
    .split(/[,，;；|]/)
    .map((tag) => tag.trim())
    .filter(Boolean);
  const data = await apiRequest(config, "POST", "/api/v1/links", {
    body: {
      url,
      ...(title ? { title } : {}),
      ...(tags.length ? { tags } : {}),
    },
  });
  console.log(`Saved: ${data.link.title || data.link.url}`);
} catch (error) {
  console.error(error instanceof Error ? error.message : String(error));
  process.exit(1);
}
