**English** · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md) · [Español](README.es.md) · [Français](README.fr.md) · [Deutsch](README.de.md) · [Русский](README.ru.md)

# Novdora

**A private, local-first start page and new-tab workspace.**

Turn every new tab into a clean, fast page that keeps your data on-device: bookmark import & migration, unlimited nested groups, tags, offline instant search, one-click quick save, bulk open, local tools, and optional cloud sync with multi-device access.

![Novdora workspace](https://novdora.uk/lp/media/novdora-app.webp)

> This repository publishes the product overview, browser-extension packages for each release, and the open-source developer tools described in [Open-source developer tools](#open-source-developer-tools). **The Novdora web app, browser-extension runtime, native apps, and cloud sync/server source code are not published here.**

## Online pages

| Entry | URL |
|---|---|
| Web app (new tab / navigation) | https://novdora.uk/ |
| Landing page | https://novdora.uk/lp/ |
| Help | https://novdora.uk/help/ |
| Privacy policy | https://novdora.uk/privacy/ |
| Refund policy | https://novdora.uk/refund/ |
| Terms of service | https://novdora.uk/terms/ |
| 30-second demo | https://novdora.uk/lp/media/novdora-demo.mp4 |

## Browser extension downloads

Latest version: **v1.2.15** · all past releases: [Releases](https://github.com/OwenGitHub1/novdora/releases)

| Browser | Recommended | Offline package (v1.2.15) |
|---|---|---|
| Chrome | [Chrome Web Store](https://chromewebstore.google.com/detail/novdora-%E2%80%94-private-start-p/aahgafdbkfpkcmbgjfpmnlmaomfcapma) | [novdora-chrome-1.2.15.zip](https://github.com/OwenGitHub1/novdora/releases/download/v1.2.15/novdora-chrome-1.2.15.zip) |
| Edge | [Download Edge package](https://github.com/OwenGitHub1/novdora/releases/download/v1.2.15/novdora-edge-1.2.15.zip) | [novdora-edge-1.2.15.zip](https://github.com/OwenGitHub1/novdora/releases/download/v1.2.15/novdora-edge-1.2.15.zip) |
| Firefox | [Download Firefox package](https://github.com/OwenGitHub1/novdora/releases/download/v1.2.15/novdora-firefox-1.2.15.zip) | [novdora-firefox-1.2.15.zip](https://github.com/OwenGitHub1/novdora/releases/download/v1.2.15/novdora-firefox-1.2.15.zip) |

> v1.2.9 is the Novdora brand-update release (nav-man renamed to Novdora; the site moved to novdora.uk).
> The Chrome Web Store listing is live (Novdora — Private Start Page). If store review lags behind GitHub Releases, use the v1.2.15 offline package above or the Releases page for the newest features.
> Firefox is also on AMO (existing listing, currently named “nav-man — Private Start Page”): https://addons.mozilla.org/en-US/firefox/addon/nav-man-private-start-page/. Edge Add-ons listing is not live yet; use the GitHub Release package for now.

### Install the offline package

**Chrome / Edge**

1. Download and unzip `novdora-chrome-<version>.zip` or `novdora-edge-<version>.zip`.
2. Open `chrome://extensions` (or `edge://extensions`) and turn on Developer mode.
3. Click "Load unpacked" and select the unzipped folder.
4. Open a new tab — Novdora takes over.

**Firefox (Firefox 142+)**

1. Download and unzip `novdora-firefox-<version>.zip`.
2. Open `about:debugging#/runtime/this-firefox`.
3. Click "Load Temporary Add-on" and select `manifest.json` inside the unzipped folder.
4. A new tab opens Novdora. Temporary add-ons are dropped on restart; for long-term use wait for the AMO-signed build (or run Firefox Developer Edition / Nightly with signature enforcement off).
5. The Firefox package uses an MV3 event page (`background.scripts`), minimum version `142.0`; see "Privacy & permissions" below for the data-collection declaration.

### Version history

Full artifacts live in each GitHub Release. Releases before v1.2.8 shipped Chrome only; from v1.2.8 on, all three platforms (Chrome / Edge / Firefox) are published.

| Version | Artifacts | Highlights |
|---|---|---|
| [v1.2.15](https://github.com/OwenGitHub1/novdora/releases/tag/v1.2.15) | Chrome / Edge / Firefox | **Popup & login fixes**: 360px action popup, tree group picker, auto-close after save; extension login reuses the in-app form with Google sign-in; popup language auto-detects from the browser. |
| [v1.2.14](https://github.com/OwenGitHub1/novdora/releases/tag/v1.2.14) | Chrome / Edge / Firefox | **Widget Pro notice fix**: non-member widget add now shows a lightweight toast above the settings dialog instead of a red error banner. |
| [v1.2.13](https://github.com/OwenGitHub1/novdora/releases/tag/v1.2.13) | Chrome / Edge / Firefox | **AI provider expansion** (15+ OpenAI-compatible providers with logos, BYOK). **AI organize & tracking cleanup are free** (no Premium gate). Landing/pricing copy aligned with actual entitlements; refreshed store screenshots. |
| [v1.2.10](https://github.com/OwenGitHub1/novdora/releases/tag/v1.2.10) | Chrome / Edge / Firefox + desktop & mobile | **Explore page**: curated link collections by profession & interest (11 personas, 344 links, one-click save); **built-in blog** with multilingual articles; **native desktop & mobile clients** (macOS / Windows / Linux / Android); **AI organize & rename** with your own API key (OpenAI / DeepSeek / Gemini / custom); **workspace widgets & live weather** (member feature); calculator and expanded local tools; staggered card entrance animations and view-transition menu switches |
| [v1.2.9](https://github.com/OwenGitHub1/novdora/releases/tag/v1.2.9) | Chrome / Edge / Firefox | **Novdora brand update**: nav-man renamed to Novdora; extension and site moved to novdora.uk; Route design system applied site-wide; editorial landing-page redesign; 13-language UI, subscription management and account deletion; login-page redesign with Turnstile fix; settings improvements |
| [v1.2.8](https://github.com/OwenGitHub1/novdora/releases/tag/v1.2.8) | Chrome / Edge / Firefox | Edge / Firefox packaging and install support; Raindrop HTML/CSV, Pocket CSV and standard HTML migration wizard; tag system with `#tag` / `tag:` / exact-phrase search; mobile PWA `share_target` and quick-add panel; dead-link checker with archive.org lookup; measured sync capacity (10MB ≈ 171,800 bookmarks); refund policy, terms of service and real landing-page screenshots / demo video |
| [v1.2.7](https://github.com/OwenGitHub1/novdora/releases/tag/v1.2.7) | Chrome | Latest frontend with membership / sync experience; store-compliance maintenance |
| [v1.2.6](https://github.com/OwenGitHub1/novdora/releases/tag/v1.2.6) | Chrome | Japanese and Korean UI — 10 languages in total |
| [v1.2.5](https://github.com/OwenGitHub1/novdora/releases/tag/v1.2.5) | Chrome | Three member theme packs (Gilded / Velvet / Porcelain) |
| [v1.2.4](https://github.com/OwenGitHub1/novdora/releases/tag/v1.2.4) | Chrome | `tabs` permission removed; the popup uses `activeTab` to read only the active tab; store-permission compliance fix |
| [v1.2.3](https://github.com/OwenGitHub1/novdora/releases/tag/v1.2.3) | Chrome | Direct permission API calls and a compliance packaging gate; latest UI, tool marketplace, membership and auto sync |
| [v1.2.2](https://github.com/OwenGitHub1/novdora/releases/tag/v1.2.2) | Chrome | Search falls back to the browser's default engine (`chrome.search.query`) when local links miss — no hardcoded engine |
| [v1.2.1](https://github.com/OwenGitHub1/novdora/releases/tag/v1.2.1) | Chrome | Per-site metadata fetching moved to runtime per-site grants (`optional_host_permissions`); extension login flow improved |
| [v1.1.0](https://github.com/OwenGitHub1/novdora/releases/tag/v1.1.0) | Chrome | Toolbar-popup quick save and tab-group management |
| [v1.0.0](https://github.com/OwenGitHub1/novdora/releases/tag/v1.0.0) | Chrome | First public release: new-tab workspace, nested groups, local storage and basic search |

## Desktop & mobile apps

Native clients on the nsh runtime share the same store, themes and cloud sync as the web app.

| Platform | Package |
|---|---|
| macOS (Apple silicon) | [Novdora-macos-1.2.10.zip](https://github.com/OwenGitHub1/novdora/releases/download/v1.2.10/Novdora-macos-1.2.10.zip) |
| Windows | [Novdora-windows-1.2.10.zip](https://github.com/OwenGitHub1/novdora/releases/download/v1.2.10/Novdora-windows-1.2.10.zip) |
| Linux | [Novdora-linux-1.2.10.tar.gz](https://github.com/OwenGitHub1/novdora/releases/download/v1.2.10/Novdora-linux-1.2.10.tar.gz) |
| Android | [Novdora-android-1.2.10.apk](https://github.com/OwenGitHub1/novdora/releases/download/v1.2.10/Novdora-android-1.2.10.apk) |

## Open-source developer tools

This repository is the public home for Novdora's developer tooling. Everything under `packages/`, `integrations/`, `examples/`, and `openapi/` is open source under the [MIT License](LICENSE). The hosted Novdora app and REST API live at [novdora.uk](https://novdora.uk/) and are documented at [novdora.uk/api/](https://novdora.uk/api/); these packages call that API with an API key created in **Settings → API management**. They do not contain the Novdora web app or server source code.

| Project | Location | Install / run |
|---|---|---|
| TypeScript SDK (`@novdora/sdk`) | [`packages/sdk-ts`](packages/sdk-ts/) | `npm install @novdora/sdk`; build from repo: `npx -y -p typescript@5.9.3 tsc -p packages/sdk-ts/tsconfig.json` |
| Python SDK (`novdora`) | [`packages/sdk-python`](packages/sdk-python/) | `pip install ./packages/sdk-python` (PyPI release pending) |
| CLI (`@novdora/cli`, bin `novdora`) | [`packages/cli`](packages/cli/) | `npx @novdora/cli --help` or `node packages/cli/bin/novdora.mjs --help` |
| MCP server (`@novdora/mcp`, bin `novdora-mcp`) | [`packages/mcp`](packages/mcp/) | `npx -y @novdora/mcp` or `node packages/mcp/bin/novdora-mcp.mjs`; hosted Streamable HTTP endpoint: `https://auth.owenonline.uk/novdora-api/mcp` |
| Obsidian plugin | [`integrations/obsidian`](integrations/obsidian/) | copy `integrations/obsidian/novdora/` into `<vault>/.obsidian/plugins/novdora/` or run `examples/obsidian-plugin/install.sh` |
| Raycast script commands | [`integrations/raycast`](integrations/raycast/) | add `integrations/raycast/scripts/` in Raycast → Script Commands |
| Runnable examples | [`examples/`](examples/) | MCP client demo, Obsidian installer, Raycast wrappers, webhook receiver + n8n workflow |
| API specifications | [`openapi/`](openapi/) | OpenAPI 3.1 (`openapi.json`), Markdown reference (`reference.md`), Postman collection |

The npm/PyPI package manifests are prepared as `@novdora/sdk`, `@novdora/cli`, `@novdora/mcp`, and `novdora`; until they are published to the registries, use the local commands above and see each package's README for usage. API keys are stored only in your environment or `~/.config/novdora/config.json`; never commit them.

## Features

- **New-tab workspace**: a new tab opens Novdora directly, offline-ready; workspace search, frequent links, groups and recently-used records.
- **Bookmark migration**: Chrome / Firefox / Edge bookmark HTML, Raindrop HTML / CSV, Pocket CSV and standard Netscape HTML; the source is detected automatically, folder hierarchy and tags are preserved, and imports can merge or create a separate root group.
- **Groups & tags**: unlimited nesting, drag-and-drop organizing, favorites, bulk open and bulk mode; every link can carry tags, cards show `#tags`, and the workspace filters by tag in one click.
- **Search**: offline search over titles, URLs, groups and tags; `#tag`, `tag:tag`, `tag:"multi-word tag"` exact filters and quoted exact phrases, combined with AND.
- **Quick save**: click the toolbar icon for a quick-save panel prefilled with the active tab's title, URL and icon; existing bookmarks can be updated. Only the active tab is read — no other tabs are enumerated.
- **Mobile save**: PWA `share_target` accepts links from the system share sheet; a bottom quick-add panel and floating "Quick add" button support clipboard paste, groups and tags.
- **Dead-link checker**: probes links by domain and reports alive / dead / unknown; each dead link offers one-click "Find on archive.org" in the Wayback Machine.
- **Local tools**: built-in QR-code generation, Base64 encode / decode and more — data never leaves the device.
- **Explore**: curated link collections by profession and interest — developer, designer, AI explorer, game dev, research & study, product & ops, writing & creating, data & finance, lawyer, content creator, life & entertainment; save any collection's links to your library in one click.
- **Blog**: a built-in, multilingual blog — product notes and curated link roundups (podcast picks, bioinformatics tools, segmentation-paper summaries).
- **Native apps**: desktop & mobile clients (macOS, Windows, Linux, Android) on the nsh runtime, sharing the same store, themes and cloud sync as the web app.
- **AI organize & rename**: propose groups and clean up titles with your own API key (OpenAI, DeepSeek, Gemini or any OpenAI-compatible endpoint); requests go only to the provider you configure.
- **Themes & languages**: light / dark / system, plus member theme packs; the UI supports English, 简体中文, 繁體中文, Español, Français, Deutsch, Português, Русский, العربية, Tiếng Việt, Bahasa Indonesia, 日本語, 한국어.
- **Cloud sync & backup**: JSON export / restore and WebDAV sync; log in to enable Novdora Cloud sync and the last 10 cloud history versions.
  - Measured sync capacity (50,000 mixed bookmarks, ~61 B/entry gzipped): **10MB ≈ 171,800 bookmarks**; the free tier's 100KB ≈ 1,677 bookmarks. Actual counts vary with title, URL, description and tag lengths.
- **Optional membership**: free core features stay free forever; members unlock 10MB cloud sync & history, the metadata proxy, dead-link checking, unlimited online tools and theme packs (payments via Creem, activated right after checkout; 14-day refund on first purchase — see the refund policy).

## Privacy & permissions

- **Local-first**: core data (bookmarks, groups, tags, settings) stays in the browser's / extension's local storage (IndexedDB); no ads, no third-party analytics SDK.
- **Optional account**: data is only sent to a service when you log in, enable cloud sync or configure WebDAV; log out, disable sync, export JSON or delete local data at any time.
- **Minimal extension permissions**:
  - `activeTab`: reads the active tab only when you click the toolbar icon, for quick save;
  - `clipboardRead` / `clipboardWrite`: only when you click paste / copy;
  - `search`: only when workspace search misses local links — it calls the browser's default search engine and never hardcodes one;
  - `host_permissions` is only `https://auth.owenonline.uk/*`, for login, cloud sync and the metadata proxy;
  - per-site detail fetching uses `optional_host_permissions`, requested per origin on click;
  - no broad `tabs`, `history` or `bookmarks` permissions; no content scripts.
- **Firefox data-collection declaration** (`data_collection_permissions.required`):
  - `authenticationInfo`: the account identity and token used for OIDC login and token checks via auth.owenonline.uk when you log in;
  - `bookmarksInfo`: the compressed bookmarks, groups, tags and settings state uploaded only when you are logged in with Novdora Cloud sync or WebDAV enabled; local-only otherwise.
  - No browsing history, other tabs, location or ad identifiers are collected.

## Feedback & support

- Issues: [Issues](https://github.com/OwenGitHub1/novdora/issues)
- Email: support@owenonline.uk
- Licensing & distribution: the developer tools in this repository are MIT licensed (see [LICENSE](LICENSE)); the Novdora web app, browser-extension runtime, native apps, and cloud sync/server source are maintained privately. Download the extension packages from this repo's Releases or the official stores.