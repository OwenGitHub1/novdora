# Raycast script command example

This example wraps the bundled Raycast Script Commands in
`integrations/raycast/scripts/` so you can run them directly or add them to
Raycast.

## Quick start

1. Create an API key in Novdora **Settings → API management**.
2. Run a search from a terminal to verify the setup:

   ```bash
   NOVDORA_API_KEY="nvm_..." bash examples/raycast-scripts/novdora-search.sh "design" "ui"
   ```

   Or use the config file shared by the CLI:

   ```json
   { "apiKey": "nvm_...", "apiUrl": "https://auth.owenonline.uk/novdora-api" }
   ```

   Save it to `~/.config/novdora/config.json`.

3. In Raycast open **Extensions → Script Commands → Add Script Directory**
   and select either:
   - `examples/raycast-scripts/` (this wrapper directory), or
   - `integrations/raycast/scripts/` (the original JS scripts, Node.js 20+).

4. Run **Search Novdora** or **Save Link to Novdora** from Raycast.

## Commands

- **Search Novdora** — `argument1` query (empty lists recent links),
  `argument2` comma-separated AND tags. Prints up to 20 results.
- **Save Link to Novdora** — `argument1` URL (empty uses the first `http(s)` URL
  from the macOS clipboard via `pbpaste`), `argument2` optional title,
  `argument3` comma-separated tags.

Both commands retry HTTP 429 using `Retry-After` and keep the API key in local
configuration/environment only. For the npm-installed CLI alternative use
`npx @novdora/cli links search "design" --json`.
