# How Watchkeeper works

Watchkeeper turns one person and a few AI agents into a small, disciplined team. The person sets the goal and the definition of done. An orchestrator plans and delegates. Workers build. Independent agents check the result and watch for drift. Everything is written to files, so nothing depends on an agent remembering.

## Why not just ask one agent to do it all?

A single agent working for hours on a big job runs into three problems:

1. Its context fills up. Details from early on get pushed out or blurred, and quality drops.
2. It grades its own homework. An agent that wrote the code is too ready to believe the code works.
3. The goal drifts. Small choices add up, and the work slowly moves away from what you asked for, while every individual step looks reasonable.

Watchkeeper answers each one:

| Problem | Watchkeeper's answer |
|---|---|
| Context fills up | Each task gets a fresh worker with a short, complete brief |
| Grading its own homework | The reviewer and tester didn't write the code and can't edit it |
| Drift | The goal and definition of done are fixed before work starts, and the drift checker compares the work against them at every milestone |

## The roles

| Role | Does | Never does |
|---|---|---|
| You (the captain) | Set the goal, approve the plan, make the big calls, review and merge | Get pulled into routine coordination |
| Orchestrator (the watchkeeper) | Asks questions, plans, writes the contract and briefs, starts agents, keeps the status and log | Builds anything itself |
| Worker | Builds one task, writes tests first where it can, commits, writes a handoff | Leaves its scope, asks you directly, marks its own work done |
| Reviewer | Reads the changes, runs tests, type checks and linters, reports with evidence | Edits files |
| Tester | Uses the result like a person would, reports with evidence | Edits files, uses real data |
| Drift checker | Compares the work with your goal, contract and rules, and reports drift | Edits files, judges by its own taste |
| Researcher | Answers read-only questions about docs and code | Changes anything |

## The phases

1. Intake. Up to five questions, then `INTAKE.md`. Small jobs get sent back to a normal session, because Watchkeeper costs more than a single agent and isn't worth it for a ten-minute change.
2. Readiness. Can the agents build, test and run this project? If not, that gets fixed first or written into the plan.
3. Plan and contract. The checks come first, then the tasks. The drift checker reviews the plan. You approve.
4. Build. One worker per task, one at a time, each from a written brief.
5. Check. At each milestone: reviewer, tester and drift checker. Failures become fix tasks. After three failed rounds, it stops and asks you.
6. Hand back. A summary with evidence. You review and merge.
7. Retro. What went wrong, and which rules to add so it doesn't happen again.

## Why the definition of done comes first

If you write the tests after the code, they tend to describe what the code does, not what it should do. Watchkeeper writes the contract before the task list for the same reason: so the plan can't bend what "done" means. Once you approve it, only you can change it.

## Why workers go one at a time

Two agents changing the same code at the same time step on each other's work. So workers run in sequence. Research, which only reads, can run in parallel. A future version may allow parallel workers on completely separate parts of a project.

## How drift is caught

Drift is the hardest problem to see from inside the work, so a separate agent looks for it. The drift checker runs at four points: the plan, each milestone, every three tasks when running unattended, and hand back. It looks for scope creep, missing work, extra polish nobody asked for, rules quietly broken, the contract edited without your OK, and decisions taken that were yours. Small drift gets corrected. Serious drift stops the run until you decide.

See [Keeping it on course](guides/keeping-it-on-course.md).

## How you stay in the loop without watching

You decide at two fixed gates: approving the plan and reviewing the result. In between, the orchestrator only stops for things in your column of `STANDING-ORDERS.md`: goal or contract changes, anything irreversible, repeated failures, serious drift, or going over budget. Everything else it handles and logs.

When you leave it running, you can add night orders: limits for that run only, such as "stop after milestone 1". They can make it more careful, never less.

The record is always up to date: `STATUS.md` is a dashboard you can glance at, `LOG.md` lists every event, and the reports hold the evidence.

## What it doesn't do (yet)

- Run several builders in parallel.
- Give each agent its own machine.
- Open pull requests and send CI failures back to the right worker automatically.
- Enforce its rules with code. Today the rules are enforced by instructions and tool limits (checkers have no edit tools), plus the permission defaults you install. Hooks that block rule-breaking are planned.
- Use models other than Claude's. The method and templates aren't tied to one tool, but the agent files are written for Claude Code.
