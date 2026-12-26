# Raycast integration

> Prefer a one-line CLI setup? Run `npx @novdora/cli links search "design" --json`
> or connect Claude/Cursor with `npx -y @novdora/mcp`; see
> `examples/raycast-scripts/` for wrapper script commands.

Two zero-dependency [Raycast Script Commands](https://www.raycast.com/blog/getting-started-with-script-commands)
for Novdora, plus a shared REST client in `lib.mjs`.

## Install

1. Ensure Node.js 20+ is installed and available in Raycast's environment.
2. Create a Novdora API key in **Settings → API management**.
3. Save it in `~/.config/novdora/config.json`:

   ```json
   { "apiKey": "nvm_...", "apiUrl": "https://auth.owenonline.uk/novdora-api" }
   ```

   (Alternatively export `NOVDORA_API_KEY` / `NOVDORA_API_URL` if Raycast inherits
   your shell environment.)

4. In Raycast, open **Extensions → Script Commands → Add Script Directory** and
   choose `integrations/raycast/scripts/`.
5. Run **Search Novdora** or **Save Link to Novdora** from Raycast.

## Commands

- **Search Novdora** — `argument1` is the search query (leave empty to list
  recent links); `argument2` receives comma-separated AND tags. Prints title,
  URL, tags, summary and link id for up to 20 matches.
- **Save Link to Novdora** — `argument1` URL (empty = first `http(s)://` token
  from the macOS clipboard via `pbpaste`), `argument2` optional title,
  `argument3` comma-separated tags. Tracking parameters are stripped
  server-side and duplicate active URLs return a clear error.

Scripts retry HTTP 429 (rate limit) up to three attempts using `Retry-After`.
Parameterised bash wrappers that invoke these scripts live in `examples/raycast-scripts/`.
Only the configured Novdora API base URL receives the API key.
