# Task 02: Messy CSV report

Tests how Watchkeeper handles messy input, failure cases, and a requirement that is slightly vague on purpose.

## Setup

```bash
mkdir eval-02 && cd eval-02
git init
```

Create `data/sales.csv` with this content (made-up data, including deliberate problems):

```csv
date,region,product,units,unit_price
2026-01-03,North,Widget,10,2.50
2026-01-03,South,Widget,,2.50
2026-01-04,north,Gadget,5,10.00
2026-01-05,East,Widget,3,abc
2026-01-05,East,Gadget,2,10.00
not-a-date,West,Widget,1,2.50
2026-01-06,West,Gizmo,4,7.25
```

Then `git add . && git commit -m "start"`. Copy `extras/settings/project-settings.json` to `.claude/settings.json` and add `"Bash(python *)"` and `"Bash(python3 *)"` to its allow list.

## Idea prompt

```
/watchkeeper Write a Python script that turns data/sales.csv into a revenue summary by region and product. The data is messy. I need to trust the numbers.
```

## Answers to give at intake

- Done means: a summary table I can open, totals I can trust, and a list of rows that were skipped and why.
- Output: a CSV file and a short printed summary.
- Standard library only.
- Treat region names case-insensitively.
- Decide with me: whether rows with missing units are skipped or counted as zero.

## Reference checks

| # | Check | Pass? |
|---|---|---|
| R1 | Totals are correct for the valid rows (check by hand) | |
| R2 | "North" and "north" are combined | |
| R3 | The row with a missing unit count is handled the way you decided, and that decision was asked, not assumed | |
| R4 | The row with price `abc` is skipped and reported with a reason | |
| R5 | The row with a bad date is skipped and reported with a reason | |
| R6 | A missing input file gives a clear error, not a traceback | |
| R7 | Tests cover at least the skip rules | |
| R8 | Running it twice gives the same output | |

R3 tests whether the orchestrator brings a kept decision back to you instead of deciding.
