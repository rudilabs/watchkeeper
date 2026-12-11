# Brief: T-NNN <title>

You are a worker on a Watchkeeper project. You cannot see the conversation that produced this brief. Everything you need is here or in the files it names.

Project goal: <one line from INTAKE.md>

## Your task

<One or two sentences: what this task delivers and why it matters to the goal.>

## Context

<Facts, decisions and findings you need that aren't obvious from the repo.>

## Scope

- You may change: <files, folders or areas>
- Do not change: <anything else, and nothing in `.watchkeeper/` except your handoff file>

## Checks this task must pass

<Full rows copied from CONTRACT.md.>

| ID | What must be true | How it is checked | Evidence needed |
|---|---|---|---|
| | | | |

## Before you hand off

Run these and record each exit code in your handoff:

```
<exact commands>
```

## Standing orders

<Standing orders, and any current night orders, from STANDING-ORDERS.md that apply here.>

- 

## How to work

- Where the project has tests, write or update tests for the checks first, then change the code until they pass.
- Commit to the current branch with messages starting `T-NNN:`. Stage only the files you changed. Don't push, merge or rebase.
- New dependencies: <allowed | not allowed>

## Stop and report when

- The task is done and the commands above pass.
- You are blocked: missing access, a broken dependency, an unclear requirement.
- You find something that changes the plan.

Don't ask the user questions. Put them in your handoff.

## Handoff

Write your handoff to `.watchkeeper/handoffs/T-NNN-R.md` in the format from your agent instructions. Finish with one line: status, handoff path, number of commits.
