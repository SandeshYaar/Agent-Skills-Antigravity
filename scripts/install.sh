#!/usr/bin/env bash
set -euo pipefail

# Install Addy's Agent Skills for Antigravity on macOS / Linux.
# Credits: Addy Osmani — https://github.com/addyosmani/agent-skills

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"

if command -v node >/dev/null 2>&1; then
  exec node "$SCRIPT_DIR/install.mjs" "$@"
fi

REPO_ROOT="$(cd "$SCRIPT_DIR/.." && pwd)"
TARGET="${HOME}/.gemini/config/plugins/agent-skills-antigravity"
FORCE=0

for arg in "$@"; do
  case "$arg" in
    --workspace) TARGET="${PWD}/.agents/plugins/agent-skills-antigravity" ;;
    --force) FORCE=1 ;;
  esac
done

if [[ -e "$TARGET" && "$FORCE" -ne 1 ]]; then
  echo "Destination already exists: $TARGET (re-run with --force to replace)" >&2
  exit 1
fi

rm -rf "$TARGET"
mkdir -p "$TARGET"

for item in plugin.json README.md CREDITS.md LICENSE NOTICE assets rules skills agents references docs; do
  cp -R "$REPO_ROOT/$item" "$TARGET/$item"
done

echo "Installed Addy's Agent Skills for Antigravity to: $TARGET"
echo "Credits: Addy Osmani — https://github.com/addyosmani/agent-skills"
