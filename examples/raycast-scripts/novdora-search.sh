#!/bin/bash

# @raycast.schemaVersion 1
# @raycast.title Search Novdora (example wrapper)
# @raycast.mode fullOutput
# @raycast.icon 🔖
# @raycast.argument1 { "type": "text", "placeholder": "Query (empty = recent)" }
# @raycast.argument2 { "type": "text", "placeholder": "Comma-separated tags (optional)", "optional": true }

set -euo pipefail
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
exec node "$SCRIPT_DIR/../../integrations/raycast/scripts/novdora-search.mjs" "$@"
