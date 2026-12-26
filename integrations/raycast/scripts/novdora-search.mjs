#!/usr/bin/env node
// @raycast.schemaVersion 1
// @raycast.title Search Novdora
// @raycast.mode fullOutput
// @raycast.icon 🔖
// @raycast.packageName Novdora
// @raycast.description Search Novdora links by title, URL, description, summary or tags.
// @raycast.argument1 { "type": "text", "placeholder": "Search links (empty = recent)" }
// @raycast.argument2 { "type": "text", "placeholder": "Tags (comma separated, optional)", "optional": true }

import { apiRequest, loadConfig } from "../lib.mjs";

try {
  const config = await loadConfig();
  const query = process.argv[2]?.trim() ?? "";
  const tags = (process.argv[3] ?? "")
    .split(/[,，;；|]/)
    .map((tag) => tag.trim())
    .filter(Boolean);
  const data = await apiRequest(config, "GET", "/api/v1/search", {
    query: { q: query, tag: tags, limit: 20 },
  });
  if (!data.links?.length) {
    console.log("No matching Novdora links.");
    process.exit(0);
  }
  for (const link of data.links) {
    const tagsText = link.tags?.length ? ` #${link.tags.join(" #")}` : "";
    const summary = link.summary || link.description || "";
    console.log(`${link.title || "(untitled)"} — ${link.url}${tagsText}`);
    if (summary) console.log(`  ${summary}`);
    console.log(`  [${link.id}]${link.favorite ? " ★" : ""}`);
  }
  console.log(`\n${data.meta.count} of ${data.meta.total} matching link(s)`);
} catch (error) {
  console.error(error instanceof Error ? error.message : String(error));
  process.exit(1);
}
