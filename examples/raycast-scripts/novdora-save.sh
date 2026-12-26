#!/bin/bash

# @raycast.schemaVersion 1
# @raycast.title Save Link to Novdora (example wrapper)
# @raycast.mode compact
# @raycast.icon 💾
# @raycast.argument1 { "type": "text", "placeholder": "URL (empty = clipboard)" }
# @raycast.argument2 { "type": "text", "placeholder": "Title (optional)", "optional": true }
# @raycast.argument3 { "type": "text", "placeholder": "Comma-separated tags (optional)", "optional": true }

set -euo pipefail
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
exec node "$SCRIPT_DIR/../../integrations/raycast/scripts/novdora-save.mjs" "$@"
