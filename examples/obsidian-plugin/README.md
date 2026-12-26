# Obsidian plugin example

Use the bundled Novdora Obsidian community plugin to search your bookmarks and
insert Markdown links, or save the current note/clipboard URL to Novdora.

## Option A — copy manually

1. Create an API key in Novdora **Settings → API management**.
2. Copy `integrations/obsidian/novdora/` into
   `<your-vault>/.obsidian/plugins/novdora/`.
3. In Obsidian open **Settings → Community plugins**, disable Restricted Mode
   and enable **Novdora**.
4. In **Settings → Novdora** paste the API key (and optionally change the API
   URL or result limit).
5. Open the Command Palette (`Ctrl/Cmd+P`) and run:
   - **Novdora: Search links and insert** — inserts `[title](url)` at the cursor.
   - **Novdora: Search links and open** — opens the selected URL in the browser.
   - **Novdora: Save current note URL or selection** — saves the selected URL,
     frontmatter `url`/`source`, or note title.
   - **Novdora: Save clipboard URL** — saves the first URL from the clipboard.

## Option B — runnable installer

```bash
bash examples/obsidian-plugin/install.sh /path/to/your-vault
```

The script copies the plugin into `.obsidian/plugins/novdora/` and prints the
next steps. Pass a second argument to use a custom API URL.

## Example note

See [`sample-note.md`](./sample-note.md) for a note template that works with
the **Save current note URL or selection** command.
