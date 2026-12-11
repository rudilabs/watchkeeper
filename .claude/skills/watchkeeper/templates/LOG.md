# Log

Append-only. One row per event, newest at the bottom. Never edit old rows.

Event types: `run_started`, `run_resumed`, `question_asked`, `plan_approved`, `task_started`, `task_finished`, `check_finished`, `fix_created`, `drift_check`, `waiting_on_user`, `budget_warning`, `night_orders`, `paused`, `handed_back`.

| Time | Event | Task | Agent | Result | Note |
|---|---|---|---|---|---|
