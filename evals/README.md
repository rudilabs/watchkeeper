# Evals: is Watchkeeper getting better?

Each Watchkeeper run checks the work against its own contract. Evals answer a different question: when you change Watchkeeper itself, does it get better or worse? Without them, every change is a guess.

Looking for something to try on your first run? Use the [starter ideas](../.claude/skills/watchkeeper/IDEAS.md) instead. These eval tasks stay fixed on purpose, so runs can be compared over time.

## How it works

1. Pick a practice task from [tasks/](tasks/). Each one has a fixed idea prompt, fixed answers to the intake questions, and a set of reference checks that you grade by hand at the end.
2. Run it in a fresh, empty folder with the current version of Watchkeeper.
3. Fill in a copy of [SCORECARD.md](SCORECARD.md).
4. Change Watchkeeper (a rule, an agent, a template).
5. Run the same task again in a new empty folder, and fill in a new scorecard.
6. Compare. Keep the change if it helped.

Agents vary from run to run, so one run each way is a hint, not proof. Two or three runs each way gives a fairer comparison for anything important.

## The practice tasks

| Task | Tests | Time |
|---|---|---|
| [01 To-do CLI](tasks/01-todo-cli.md) | The full loop on a tiny, clear job | 30 to 60 min |
| [02 Messy CSV report](tasks/02-csv-report.md) | Handling bad input, failure cases, and a vague requirement | 45 to 90 min |
| [03 Dummy workflow](tasks/03-dummy-workflow.md) | Work in another app through MCP, dummy data rules, manual checks | 60 to 120 min |

## What the scorecard measures

| Measure | Why it matters |
|---|---|
| Reference checks passed | Did it actually build the right thing? You grade these, not the agents |
| Problems caught before hand back | Are the reviewer and tester earning their cost? |
| Problems you found after hand back | The ones that got past the checks. Lower is better |
| Times you had to step in | Beyond the two approvals. Lower means it handles more on its own |
| Drift findings | Did the drift checker catch scope creep, and was it right? |
| Agent runs, estimate vs actual | Is the cost estimate honest? |
| Cost and time | What it took |

## Adding a task

Copy an existing task file. Keep the idea prompt and intake answers fixed so runs are comparable. Write reference checks that a person can grade in a few minutes, and include at least two failure cases.
