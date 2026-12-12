# Checking quality

Watchkeeper checks work in two ways: against the contract you approved (does this work do what we agreed?), and through evals of Watchkeeper itself (is the framework getting better?). This guide covers the first. For the second, see [evals](../../evals/README.md).

## The contract

`CONTRACT.md` is a table of checks. Each check is one thing that must be true when the work is done, with how it's checked and what evidence proves it.

A good check:

- Describes something you could see or measure. "Running `todo list` after adding two items shows both" is good. "The list function works" isn't.
- Covers one thing.
- Names the method and the evidence.
- Includes failure cases: "Adding an empty item prints an error and exits with code 1."

When you approve the plan, read the checks. This is your best moment to shape quality. If something you care about isn't a check, it won't be checked.

## Who checks what

| Agent | Checks | How |
|---|---|---|
| Reviewer, `watchkeeper-reviewer` | The code: tests pass, types check, no secrets in code, nothing changed outside scope | Reads the changes and runs the project's checks |
| Tester, `watchkeeper-tester` | The behaviour: does it do what you'd expect when you use it | Runs or triggers the system with test data, the way a person would |

Neither can edit files. They report; the orchestrator turns failures into fix tasks.

## Reading a report

Reports are in `.watchkeeper/reports/`. Each row has a result:

| Result | Meaning |
|---|---|
| `pass` | Checked, with evidence attached |
| `fail` | Checked, and it doesn't hold. The evidence shows why |
| `blocked` | Couldn't be checked, for example the app wouldn't start. Not the same as fail |
| `needs human check` | Only a person can check this. Exact steps are in the report |

Look at the evidence, not just the word "pass". A pass should come with command output, a response or a file reference you could check yourself.

## When checks can't run

If the readiness step finds the project can't be run or tested by an agent, it tells you before planning. Fixing that first (a start command, test data, readable logs) usually pays for itself on the first run.

For web pages, a browser on your computer is usually enough. If Chrome or Edge is installed, say so when it asks, and the tester can open the page in it invisibly and click through it.

## Self-checked reports

If the agents aren't installed, or the tool can't start separate agents, the orchestrator does the checking itself and marks reports `self-checked, not independent`. Treat those with more caution: they catch slips, not misunderstandings.
