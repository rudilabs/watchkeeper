# Contract: <project name>

Status: <draft | approved YYYY-MM-DD>

This is the definition of done: the list of things that must be true when the work is finished. It is written before the task list and approved by the user. Any change after approval needs the user's OK and a line in `STANDING-ORDERS.md`.

## Checks

| ID | What must be true (something you can observe) | How it is checked | Evidence needed | Checked by | Claimed by |
|---|---|---|---|---|---|
| CHK-AREA-01 | | | | reviewer | T-001 |
| CHK-AREA-02 | | | | tester | T-001 |

## How to write a good check

- Describe what a person could see or measure, not how the code does it.
- One thing per row.
- Name the method: a command, a request, a click path, a workflow trigger, a question for the code review.
- Name the evidence: output with exit code, a response body, a screenshot path, a run ID, a file and line.
- Cover what should happen when things go wrong too: bad input, missing data, a service that is down.
- `reviewer` checks the code itself (tests pass, types check, no secrets in code). `tester` checks behaviour from the outside.
