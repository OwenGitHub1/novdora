# Obsidian integration

> Prefer a one-line CLI/MCP setup instead of the plugin? Use
> `npx -y @novdora/mcp` (Claude Code: `claude mcp add novdora -e NOVDORA_API_KEY=... -- npx -y @novdora/mcp`)
> or `npx @novdora/cli --help`; see `examples/obsidian-plugin/`.

A self-contained Obsidian community plugin (`novdora/`) using Obsidian's
`requestUrl` (no CORS issues; works on desktop and mobile) to talk to the
Novdora REST API.

## Features

- **Search links and insert into note** — command palette modal backed by
  `/api/v1/search`; inserts `[title](url)` at the cursor in the active Markdown
  note.
- **Search links and open in browser** — same modal, opens the selected link
  externally.
- **Save current note URL or selection to Novdora** — uses the selected
  `http(s)://` URL first, then frontmatter `url` / `source`, with the note title.
- **Save clipboard URL to Novdora** — reads the clipboard via
  `navigator.clipboard` and creates the link.
- Settings tab for API URL (default `https://auth.owenonline.uk/novdora-api`),
  API key and search result limit (1–200). HTTP 429 rate limits are retried up
  to 3 times honoring `Retry-After`.

## Install (manual / BRAT)

1. Copy the `integrations/obsidian/novdora/` folder into
   `<your-vault>/.obsidian/plugins/novdora/`.
2. In Obsidian, open **Settings → Community plugins**, disable Restricted Mode
   and enable **Novdora**.
3. Create an API key in Novdora **Settings → API management** and paste it in
   **Settings → Novdora → API key**.
4. Run the commands from the Command Palette (`Ctrl/Cmd+P`).

The API key is stored in `.obsidian/plugins/novdora/data.json` inside the
vault. If you sync or share that vault, use a dedicated API key, or keep the
vault's `.obsidian` folder out of shared sync. Only the configured API URL
receives the key.

## Files

- `manifest.json` / `versions.json` — Obsidian plugin metadata.
- `main.js` — plugin implementation (CommonJS, no build step, no external
  dependencies beyond Obsidian and Node/browser APIs provided by the host).
- `styles.css` — modal/settings styles using Obsidian theme variables.
