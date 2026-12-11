#!/usr/bin/env bash
# Installs Watchkeeper for Claude Code (macOS, Linux, or Windows with Git Bash).
#
#   ./install.sh                              install for your user, works in every project
#   ./install.sh --project /path/to/project   install into one project only
#
# Run it again to upgrade. It replaces Watchkeeper's own files and nothing else.

set -euo pipefail

here="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
target="$HOME/.claude"

if [ "${1:-}" = "--project" ]; then
  if [ -z "${2:-}" ] || [ ! -d "$2" ]; then
    echo "Usage: ./install.sh --project /path/to/existing/project" >&2
    exit 1
  fi
  target="$(cd "$2" && pwd)/.claude"
fi

mkdir -p "$target/skills" "$target/agents" "$target/watchkeeper/hooks" "$target/watchkeeper/scripts"

rm -rf "$target/skills/watchkeeper"
cp -R "$here/.claude/skills/watchkeeper" "$target/skills/"
cp "$here"/.claude/agents/watchkeeper-*.md "$target/agents/"
cp "$here"/extras/hooks/log-event.sh "$here"/extras/hooks/log-event.ps1 "$target/watchkeeper/hooks/"
cp "$here"/extras/scripts/run-unattended.sh "$here"/extras/scripts/run-unattended.ps1 "$target/watchkeeper/scripts/"
chmod +x "$target/watchkeeper/hooks/log-event.sh" "$target/watchkeeper/scripts/run-unattended.sh"

echo "Installed Watchkeeper into $target"
echo "  skill:   $target/skills/watchkeeper"
echo "  agents:  $target/agents/watchkeeper-*.md"
echo "  extras:  $target/watchkeeper/"
echo
echo "Next: restart Claude Code, type / and look for 'watchkeeper'."
