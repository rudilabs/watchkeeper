# Running unattended

Once you've approved a plan, Watchkeeper can keep working without you. It stops by itself when it needs you, when the work is done, or when the budget runs out. When you come back, `STATUS.md` tells you where it got to.

## Option 1: in the same Claude Code window

Type:

```
/watchkeeper continue unattended
```

To add night orders, put them after a comma:

```
/watchkeeper continue unattended, stop after milestone 1 and don't add any new libraries
```

It stops posting status lines and keeps going. Keep the window open. If it needs a permission you haven't granted, Claude Code will still ask, so set up permissions first (below).

## Option 2: as a background job

This runs Claude Code without a window, using its non-interactive mode (`claude -p`). From your project folder:

macOS or Linux:

```bash
~/.claude/watchkeeper/scripts/run-unattended.sh 5 "stop after milestone 1"
```

Windows:

```powershell
powershell -ExecutionPolicy Bypass -File "$env:USERPROFILE\.claude\watchkeeper\scripts\run-unattended.ps1" -Budget 5 -NightOrders "stop after milestone 1"
```

The number is a spending cap in US dollars. The night orders are optional. The script refuses to start unless `PLAN.md` says the plan is approved. It saves Claude Code's raw result, including its cost estimate, to `.watchkeeper/runs/`.

The script runs Claude Code with:

| Setting | Why |
|---|---|
| `--permission-mode acceptEdits` | File edits go ahead without asking |
| `--permission-prompts none` | Anything that would need your approval is refused instead of waiting forever |
| `--max-budget-usd` | Stops the run when the cap is reached |
| `--output-format json` | Saves a result you can read later, with a cost estimate |

You can schedule the script with Task Scheduler on Windows, or `cron` on macOS and Linux, for example to run overnight.

## Night orders

On a ship, the captain leaves night orders before going below: what to do tonight, and when to wake them. Here they're a sentence or two of limits for one unattended run, for example:

- `stop after milestone 1`
- `don't touch the database files`
- `if a check fails twice, stop instead of trying a third fix`

The orchestrator writes them into `STANDING-ORDERS.md` with the date, and they last for that run only. Night orders can only make it more careful. If you ask for something that would loosen the rules, such as skipping checks or allowing a merge, it won't do it while you're away. It notes the request under **Waiting on you** for when you're back.

For rules that should apply every time, ask the orchestrator to add them to your standing orders instead, or to the "Wake the captain if" list.

## Set up permissions first

Unattended runs can only do what your permissions allow. Anything else is refused, and the orchestrator records it under **Waiting on you**.

1. Copy [extras/settings/project-settings.json](../../extras/settings/project-settings.json) into your project as `.claude/settings.json`. It allows Watchkeeper's own files, safe git commands and `node`, and blocks push, merge, rebase, hard reset, `rm -rf` and reading `.env` files.
2. Add allow rules for your project's own commands, for example its tests:

```json
"allow": [
  "Bash(npm test *)",
  "Bash(pytest *)",
  "Bash(python -m pytest *)"
]
```

3. Read the plan before you approve it. Watchkeeper lists any commands the run will need that your settings don't allow yet, such as a test runner or a headless browser. Allow them before you leave. An unattended run stops at the first command nobody can approve.

Rules use Claude Code's [permission rule syntax](https://code.claude.com/docs/en/permissions). A trailing ` *` matches the command with or without arguments. Deny rules always win over allow rules.

Permission rules match the command text Claude writes, so they are guard rails, not a security boundary. Never run unattended on a machine or account where a mistake could do real damage.

## When it stops

It stops and writes the reason in `STATUS.md` when:

- Something on your "Wake the captain if" list happens, or your night orders say to stop.
- The drift checker finds serious drift.
- A change to your goal, the contract or a standing order would be needed.
- It needs something irreversible or outside its permissions: merging, pushing, deploying, deleting, spending, contacting someone, credentials.
- A milestone fails its checks three times.
- Agent runs pass the estimate by about 30%, or the budget runs out.
- Everything left is waiting on you.
- The work is done.

Read `STATUS.md`, answer what's under **Waiting on you** in Claude Code, then run `/watchkeeper continue` again.

## Get told when it needs you

Claude Code can run a command whenever it sends a notification, through a `Notification` hook. The telemetry hooks in [Seeing what happened](seeing-what-happened.md) log these events. You can add your own command to show a desktop alert. See Claude Code's [hooks documentation](https://code.claude.com/docs/en/hooks).
