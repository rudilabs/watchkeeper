#!/usr/bin/env bash
# Lets an approved Watchkeeper plan keep running while you're away.
# Run it from your project folder:
#
#   ~/.claude/watchkeeper/scripts/run-unattended.sh [budget in US dollars, default 5] ["night orders"]
#
# Night orders are optional limits for this run only, for example:
#   ~/.claude/watchkeeper/scripts/run-unattended.sh 3 "stop after milestone 1"
#
# It stops on its own when it needs you, when the work is done, or when the budget runs out.
# Then read .watchkeeper/STATUS.md.

set -uo pipefail

budget="${1:-5}"
orders="${2:-}"

prompt="/watchkeeper continue unattended"
if [ -n "$orders" ]; then
  prompt="$prompt, $orders"
fi

if [ ! -f .watchkeeper/PLAN.md ]; then
  echo "No .watchkeeper/PLAN.md in this folder. Run /watchkeeper in Claude Code first and approve a plan." >&2
  exit 1
fi
if ! grep -q '^Status: approved' .watchkeeper/PLAN.md; then
  echo "The plan in .watchkeeper/PLAN.md isn't approved yet. Approve it in Claude Code first." >&2
  exit 1
fi

mkdir -p .watchkeeper/runs
stamp="$(date -u +%Y%m%dT%H%M%SZ)"
out=".watchkeeper/runs/$stamp.json"

echo "Running unattended with a budget cap of US\$$budget."
if [ -n "$orders" ]; then
  echo "Night orders: $orders"
fi
echo "Raw result will be saved to $out"

claude -p "$prompt" \
  --permission-mode acceptEdits \
  --permission-prompts none \
  --max-budget-usd "$budget" \
  --output-format json > "$out"
code=$?

echo
echo "Finished with exit code $code. Read .watchkeeper/STATUS.md to see where it got to."
exit $code
