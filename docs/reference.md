# Reference

Lookup tables for files, agents, statuses, events, commands and terms.

## Commands

| Command | Does |
|---|---|
| `/watchkeeper <idea>` | Starts a run, or adds work to an existing one |
| `/watchkeeper spin` | Picks one of the twelve starter ideas in `IDEAS.md` with a random number from the shell |
| `/watchkeeper continue` | Resumes an approved plan |
| `/watchkeeper continue unattended` | Resumes without check-ins until a stop condition |
| `/watchkeeper continue unattended, <night orders>` | The same, with limits for this run only |
| `/watchkeeper status` | Summarises `STATUS.md` and recent events; does no work |
| `/watchkeeper feedback` | Drafts a short note about how Watchkeeper went, shows it to you, and sends it to the Watchkeeper project as a public issue if you say yes |
| `run-unattended.sh [budget] ["night orders"]` / `run-unattended.ps1 -Budget n -NightOrders "..."` | Runs `continue unattended` in the background with a spending cap and optional night orders |

## Files in `.watchkeeper/`

| File or folder | Holds | Written by |
|---|---|---|
| `INTAKE.md` | Goal, what done looks like, constraints, out of scope, mode | Orchestrator, from your answers |
| `READINESS.md` | Whether agents can build, test and run the project | Orchestrator |
| `CONTRACT.md` | The checks that define done | Orchestrator; you approve |
| `PLAN.md` | Approach, milestones, task board, cost estimate | Orchestrator |
| `STANDING-ORDERS.md` | Who decides what, your standing orders, when to wake you, night orders, decision log | Orchestrator, from your answers |
| `STATUS.md` | Live dashboard | Orchestrator, after every step |
| `LOG.md` | Append-only event log | Orchestrator |
| `RETRO.md` | Scorecard and proposed improvements | Orchestrator |
| `tasks/T-NNN.md` | One task: status, checks, scope, history | Orchestrator only |
| `briefs/T-NNN.md` | What the worker was told | Orchestrator |
| `handoffs/T-NNN-R.md` | What the worker reported, per run R | That worker |
| `reports/` | Review, test and drift check reports | Orchestrator saves them unedited |
| `runs/` | Raw results of unattended runs | Run script |
| `scratch/` | Temporary files from agents: test scripts, browser profiles. `.watchkeeper/.gitignore` keeps it out of git | Any agent |
| `telemetry/hook-events.jsonl` | Automatic event log | Hook script |
| `telemetry/stage-events.jsonl` | Stage marks and recorded work | `telemetry.mjs` |
| `telemetry/TELEMETRY.md`, `telemetry/summary.json` | Time and tokens by stage | `telemetry.mjs report` |

One writer per file. Nobody edits a file someone else owns.

## Agents

| Agent | Job | Tools | Default model |
|---|---|---|---|
| Your main session (the orchestrator) | Plans, delegates, keeps the log | Your session's tools | Your session's model |
| `watchkeeper-worker` | Builds one task | All of the session's tools | `sonnet` |
| `watchkeeper-reviewer` | Code-level checks | Read, Grep, Glob, Bash | `sonnet` |
| `watchkeeper-tester` | Behaviour checks | Read, Grep, Glob, Bash (add MCP run tools as needed) | `sonnet` |
| `watchkeeper-drift-checker` | Drift checks | Read, Grep, Glob, Bash | `sonnet` |
| `watchkeeper-researcher` | Read-only research | Read, Grep, Glob, WebSearch, WebFetch | `haiku` |

## Task statuses

| Status | Meaning |
|---|---|
| `todo` | Not started |
| `in_progress` | A worker is on it |
| `in_review` | Built; waiting for the milestone checks |
| `done` | Passed its checks |
| `blocked` | Can't continue without something; see the task and `STATUS.md` |
| `canceled` | Dropped, with a reason in the task history |

## Check results

`pass`, `fail`, `blocked` (couldn't be checked), `needs human check` (a person has to do it).

## Drift check verdicts

`on_course` (carry on), `minor_drift` (orchestrator corrects and logs), `off_course` (stop and ask you).

## Log events

| Event | Logged when |
|---|---|
| `run_started` / `run_resumed` | A run starts or picks up again |
| `question_asked` | The orchestrator asks you something |
| `plan_approved` | You approve the plan or an addition |
| `task_started` / `task_finished` | A worker starts or returns |
| `check_finished` | A review, test or drift check report comes back |
| `fix_created` | A fix task is added after a failure |
| `drift_check` | Drift was found and corrected |
| `waiting_on_user` | Something needs your decision |
| `budget_warning` | Agent runs pass the estimate by about 30% |
| `night_orders` | Night orders for an unattended run were recorded |
| `paused` | An unattended run stopped, with the reason |
| `handed_back` | The work is ready for your review |
| `feedback_sent` | You sent feedback about Watchkeeper to its GitHub project |

## IDs

| Thing | Format | Example |
|---|---|---|
| Task | `T-NNN` | `T-004` |
| Check | `CHK-<AREA>-<NN>` | `CHK-EXPORT-02` |
| Milestone | `M<n>` | `M1` |
| Branch | `wk/<short-slug>` | `wk/todo-cli` |

## Who decides what

| Who | Decides |
|---|---|
| You, always | Goal and definition of done; contract changes; scope or cost changes over about 30%; merging, pushing, deploying; deleting data; production systems; spending money; messages to real people; credentials |
| Orchestrator, and logs it | How work is split and ordered; brief contents; fix tasks inside the contract; answers already settled by the intake or the standing orders |
| Agents | How to build inside their brief's scope |

## Glossary

| Term | Meaning |
|---|---|
| Agent | An AI model working in a loop with tools: reading files, running commands, writing code |
| Orchestrator | The agent that plans and delegates but doesn't build. In Watchkeeper, the watchkeeper |
| Captain | You. You set the goal and make the big calls |
| Standing orders | Your rules for a project: what agents may decide alone and when they must stop and ask |
| Night orders | Extra limits for one unattended run, such as a stopping point or an area to avoid |
| Drift check | A check that the work still matches your goal and rules |
| Subagent | An agent started by another agent, with its own fresh context |
| Context | Everything an agent can "see" at once: its instructions, files it read, the conversation |
| Skill | A packaged set of instructions an agent loads on demand; Watchkeeper is one |
| Brief | The written instructions a worker gets for one task |
| Handoff | A worker's written report back |
| Contract | The list of checks that define done |
| Evidence | Proof attached to a check result: output, a screenshot path, a run ID |
| Drift | Work moving away from the agreed goal, scope or rules |
| Milestone | A point where work stops to be checked |
| MCP | Model Context Protocol: the standard way to connect agents to other apps |
| Hook | A command Claude Code runs automatically on an event |
| Telemetry | An automatic record of what happened |
| Eval | A repeatable test of quality, here used to test Watchkeeper itself |
| Headless | Running Claude Code without a window (`claude -p`) |
| Branch | A separate line of work in git, so changes don't touch your main code until you merge |
