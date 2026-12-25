# Seeing what happened

Telemetry means a record of what the agents did, written as it happens, so you don't have to ask. Watchkeeper has three layers and a report that reads them. The first works out of the box; the other two are optional.

## Layer 1: status and log (always on)

| File | What it is | When it changes |
|---|---|---|
| `.watchkeeper/STATUS.md` | A one-page dashboard: goal, phase, progress, check results, agent runs against the estimate, the last five events, and anything waiting on you | After every step |
| `.watchkeeper/LOG.md` | Every event in order: when, what, which task and agent, the result | One new row per event, never edited |
| `.watchkeeper/reports/` | The full check and drift check reports, with evidence | At milestones and hand back |
| `.watchkeeper/runs/` | Raw results of unattended runs, including Claude Code's cost estimate | Each unattended run |

The orchestrator writes these, so they're as good as its discipline. That's why there's a second layer.

## Layer 2: automatic event logging with hooks (optional)

Hooks are commands Claude Code runs on certain events, whatever the agent does. Watchkeeper ships a small hook script that appends each event to `.watchkeeper/telemetry/hook-events.jsonl`, one JSON line per event with a timestamp. It logs when sessions start and end, when each agent starts and stops, and when Claude Code sends a notification. It only writes in projects that have a `.watchkeeper/` folder and never blocks Claude.

The installer copies the script to `~/.claude/watchkeeper/hooks/`. To turn it on, merge the `hooks` block from one of these files into `~/.claude/settings.json`:

- macOS or Linux, or Windows with Git Bash: [extras/hooks/hooks.macos-linux.json](../../extras/hooks/hooks.macos-linux.json)
- Windows without Git Bash: [extras/hooks/hooks.windows.json](../../extras/hooks/hooks.windows.json)

If `settings.json` already has a `hooks` section, add the events to it rather than replacing it. Restart Claude Code afterwards.

Because the hooks don't depend on the orchestrator, they're a cross-check: if `LOG.md` says a reviewer ran but there's no `SubagentStart` for it in the hook log, something is off.

## Layer 3: token and cost metrics with OpenTelemetry (advanced)

Claude Code can export usage metrics through OpenTelemetry, including token counts and an estimated cost per session. The simplest way to see them is the console exporter, which prints metrics in the terminal:

```bash
export CLAUDE_CODE_ENABLE_TELEMETRY=1
export OTEL_METRICS_EXPORTER=console
export OTEL_METRIC_EXPORT_INTERVAL=10000
claude
```

For a proper dashboard you'd send them to a collector (for example Grafana or Honeycomb). See Claude Code's [monitoring documentation](https://code.claude.com/docs/en/monitoring-usage) for the full list of metrics and settings.

For unattended runs there's a simpler option: the run script saves Claude Code's JSON result, which includes a cost estimate, to `.watchkeeper/runs/`.

## The report: time and tokens by stage

With hooks on (layer 2) and [Node](https://nodejs.org/) installed, run this from your project folder:

```bash
node ~/.claude/skills/watchkeeper/telemetry.mjs report
```

It writes two files in `.watchkeeper/telemetry/`:

- `TELEMETRY.md`: tables you can read. Each stage, each agent run, how long it took and the tokens it used.
- `summary.json`: the same figures for a dashboard or another program.

Stages come from the orchestrator marking them as it goes. You can mark one yourself with `telemetry.mjs stage "research"`, and add work the hooks can't see with `telemetry.mjs record --stage research --agent "me" --what "Rang two suppliers" --outcome "one replied"`.

Read the figures with these in mind:

- "not measured" means there was nothing to measure from. It doesn't mean zero.
- Recorded work is only as good as whoever wrote it down, so it has its own table.
- Agent time is wall-clock time from start to stop, including any wait for you to approve a command.
- Tokens come from Claude Code's transcript files. Claude Code deletes old ones, so run the report soon after a run. Figures already in `summary.json` are kept.
- It shows no cost for attended runs, because Watchkeeper doesn't guess prices.

## Questions the record should answer

- Where is it up to, and is anything waiting on me? `STATUS.md`.
- What happened while I was away? `LOG.md`, then `runs/`.
- Why did a check fail? The report in `reports/`, then the handoff for that task.
- How much did it cost? `runs/`, or OpenTelemetry.
- How long did each stage take, and how many tokens? `telemetry/TELEMETRY.md`.
- Did the agents actually do what the log says? Compare with `telemetry/hook-events.jsonl`.
