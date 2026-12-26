#!/usr/bin/env bash
set -euo pipefail

if [ "$#" -lt 1 ]; then
  echo "Usage: bash examples/obsidian-plugin/install.sh <vault-dir> [api-url]" >&2
  exit 2
fi

VAULT="$1"
API_URL="${2:-https://auth.owenonline.uk/novdora-api}"
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
REPO_ROOT="$(cd "$SCRIPT_DIR/../.." && pwd)"
SOURCE="$REPO_ROOT/integrations/obsidian/novdora"

if [ ! -d "$VAULT" ]; then
  echo "Vault directory not found: $VAULT" >&2
  exit 1
fi

TARGET="$VAULT/.obsidian/plugins/novdora"
mkdir -p "$TARGET"
cp "$SOURCE/main.js" "$SOURCE/manifest.json" "$SOURCE/styles.css" "$SOURCE/versions.json" "$TARGET/"
mkdir -p "$TARGET"
cat > "$TARGET/data.json" <<JSON
{
  "apiUrl": "$API_URL",
  "apiKey": "",
  "limit": 20
}
JSON

echo "Installed Novdora plugin to: $TARGET"
echo "Next: open Obsidian -> Settings -> Community plugins -> enable Novdora, then paste your API key in Settings -> Novdora."
