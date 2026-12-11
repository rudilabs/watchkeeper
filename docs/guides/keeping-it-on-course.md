# Keeping it on course

Drift is when the work slowly moves away from what you asked for. No single step looks wrong, but the result ends up bigger, different, or missing the point. It's the most common way agent projects go off track, and the hardest to see from inside.

## How Watchkeeper guards against it

1. The course is written down first. Your goal, what done looks like and what's out of scope go in `INTAKE.md`. The checks go in `CONTRACT.md`. Your rules go in `STANDING-ORDERS.md`. Only you can change these.
2. Every brief starts with the goal. Each worker sees the course it's working to.
3. A separate agent checks. The drift checker (`watchkeeper-drift-checker`) reads the course and the work, and reports drift with evidence. It is independent of the orchestrator, which can drift too.

## When the drift checker runs

| When | What it compares |
|---|---|
| Before you see the plan | The plan against your goal: anything missing, anything extra |
| End of each milestone | The work done against the goal, contract and rules |
| Every three tasks, when unattended | The same, more often, because nobody is watching |
| Hand back | The whole run |

## What it looks for

| Kind | Example |
|---|---|
| Goal drift | Tasks are being ticked off, but the result no longer serves the goal |
| Scope creep | Work on things you said were out of scope |
| Gold-plating | Extra features or polish nobody asked for |
| Missing work | Something in "what done looks like" that no task covers |
| Contract changed | Checks edited or weakened without your OK |
| Rule broken | A standing order ignored, such as real data used |
| Decision taken | A call that belonged to you was made by an agent |

## The verdicts

| Verdict | What happens |
|---|---|
| `on_course` | Work carries on |
| `minor_drift` | The orchestrator corrects it within the approved plan and logs what it changed |
| `off_course` | Work stops. The question goes under **Waiting on you** |

The reports are saved in `.watchkeeper/reports/` as `drift-plan.md`, `M1-1-drift.md` and so on.

## What you can do

- Say what's out of scope at the start. It's the cheapest drift prevention there is.
- Add standing orders to `STANDING-ORDERS.md` (through the orchestrator) when you notice a pattern, for example "no new dependencies without asking".
- When it stops for drift, decide. Either the work comes back on course, or you consciously change the course. Then the orchestrator updates the intake or contract and logs your decision.
- Read the drift check reports after a run. Repeated findings are good candidates for new rules in the retro.
