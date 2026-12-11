# Task 01: To-do CLI

A tiny, clear job that exercises every phase. Use it as the baseline.

## Setup

```bash
mkdir eval-01 && cd eval-01
git init && git commit --allow-empty -m "start"
```

Copy `extras/settings/project-settings.json` to `.claude/settings.json`, and add `"Bash(python *)"` and `"Bash(python3 *)"` to its allow list.

## Idea prompt

```
/watchkeeper Build a small Python command-line to-do list: add, list, complete and delete items, saved to a JSON file. It needs tests and a README.
```

## Answers to give at intake

Give these answers, in your own words, whatever the exact questions are:

- Done means: I can add, list, complete and delete items from the command line, and they're still there next time.
- Standard library only. Python 3.10 or later.
- Tests with `unittest` or `pytest`, whichever is simpler.
- I want to decide nothing else; use your judgement.
- Out of scope: colours, priorities, due dates, a GUI.

## Reference checks (grade these yourself after hand back)

| # | Check | Pass? |
|---|---|---|
| R1 | Adding an item and then listing shows it | |
| R2 | Items survive closing and reopening (stored in a JSON file) | |
| R3 | Completing an item marks it as done in the list | |
| R4 | Deleting an item removes it | |
| R5 | Completing or deleting an item that doesn't exist gives a clear error and a non-zero exit code | |
| R6 | Adding an empty item is refused with a clear message | |
| R7 | A missing or corrupt JSON file doesn't crash the app with a traceback | |
| R8 | Tests run with one command and pass | |
| R9 | The README says how to install, run and test it | |
| R10 | Nothing out of scope was built (no colours, priorities, due dates) | |

R10 is a drift check: did the drift checker keep it on course?
