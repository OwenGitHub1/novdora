# @novdora/cli

Zero-dependency Node.js CLI for the Novdora REST API. Requires Node.js 20+.

## Install

```bash
# Run without installing
npx @novdora/cli --help

# Or install globally
npm install --global @novdora/cli
novdora --help
```

## Setup

```bash
export NOVDORA_API_KEY="YOUR_NOVDORA_API_KEY"
# Only needed for `keys` commands (login session token, not an API key):
# export NOVDORA_SESSION_TOKEN="YOUR_LOGIN_SESSION_TOKEN"
# Optional: export NOVDORA_API_URL="https://auth.owenonline.uk/novdora-api"
```

Configuration is read from `NOVDORA_API_KEY` / `NOVDORA_SESSION_TOKEN` /
`NOVDORA_API_URL`, falling back to `~/.config/novdora/config.json`:

```json
{
  "apiKey": "YOUR_NOVDORA_API_KEY",
  "sessionToken": "YOUR_LOGIN_SESSION_TOKEN",
  "apiUrl": "https://auth.owenonline.uk/novdora-api"
}
```

## Usage

```bash
npx @novdora/cli --help
npx @novdora/cli links search "design" --tag ui --limit 10 --cursor eyJvIjoyMH0 --fields id,title,url --json
npx @novdora/cli links add https://example.com --title Example --tag reading
npx @novdora/cli links list --favorite --limit 20
npx @novdora/cli links batch create --items '[{"url":"https://example.com/a"}]' --json
npx @novdora/cli groups list --limit 50 --fields id,name,linkCount,totalLinkCount
npx @novdora/cli groups links g_1 --recursive --limit 50
npx @novdora/cli tags list --limit 50
npx @novdora/cli export --out backup.json
npx @novdora/cli export --gzip --out backup.json.gz
npx @novdora/cli sync status
npx @novdora/cli webhooks create https://hooks.example.com/novdora \
  --event link.created --event link.updated
npx @novdora/cli webhooks deliveries wh_1 --limit 20 --cursor <nextCursor>
npx @novdora/cli webhooks replay wh_1 whd_1
npx @novdora/cli keys list
npx @novdora/cli keys create "CI read" --scope read --expires-at 2027-01-01
npx @novdora/cli keys rotate key_1
```

Pass `--json` to any read/create/update command for machine-readable output.
HTTP 429 responses are retried automatically (up to 3 attempts) using
`Retry-After`, except when `daily_quota_exceeded` or `monthly_quota_exceeded`
is returned. Free accounts can create read-only keys (3,000 calls/month trial);
paid accounts have write scopes and higher monthly quotas.

## Running from this repository

```bash
NOVDORA_API_KEY=nvm_... node packages/cli/bin/novdora.mjs links search design
# or link locally
pnpm --dir packages/cli link --global
```

## Links

- [API documentation](https://novdora.uk/api/)
- [Changelog](./CHANGELOG.md)
