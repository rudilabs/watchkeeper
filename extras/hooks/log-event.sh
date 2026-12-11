#!/usr/bin/env bash
# Watchkeeper telemetry hook. Claude Code sends each hook event as JSON on stdin.
# This appends it, with a UTC timestamp, to .watchkeeper/telemetry/hook-events.jsonl.
# It does nothing in projects that don't have a .watchkeeper folder, and never blocks Claude.

root="${CLAUDE_PROJECT_DIR:-$PWD}"
[ -d "$root/.watchkeeper" ] || exit 0

dir="$root/.watchkeeper/telemetry"
mkdir -p "$dir" || exit 0

payload="$(tr -d '\r\n' | sed '1s/^\xEF\xBB\xBF//')"
[ -n "$payload" ] || payload="null"

printf '{"ts":"%s","event":%s}\n' "$(date -u +%Y-%m-%dT%H:%M:%SZ)" "$payload" >> "$dir/hook-events.jsonl"
exit 0
