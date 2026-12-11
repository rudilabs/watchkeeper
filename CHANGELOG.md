# Changelog

## 0.1.0 (11 December 2026)

First public release. Early: ready for trial runs, not yet battle-tested.

- `/watchkeeper` skill for Claude Code: intake, readiness, plan and contract, build, check, hand back, retro.
- Five agents named for their jobs: worker, reviewer, tester, drift checker and researcher. All but the worker are read-only.
- Standing orders: `STANDING-ORDERS.md` holds who decides what, the project's rules, a "wake the captain if" list and a decision log.
- Drift checks at the plan, each milestone, every three tasks when unattended, and hand back.
- Unattended mode (`/watchkeeper continue unattended`) with clear stop conditions and optional night orders for one run, plus background run scripts with a budget cap.
- Telemetry: live `STATUS.md`, append-only `LOG.md`, optional hook logging, and pointers to Claude Code's OpenTelemetry metrics.
- Thirteen templates for the `.watchkeeper/` folder.
- Evals: three practice tasks and a scorecard.
- Beginner docs: tutorial, explanation, eight guides and a reference.
- Install scripts for macOS, Linux and Windows, and safe permission defaults.

## Roadmap

- Hooks that enforce rules: block edits to files an agent doesn't own; block marking work done without a passing report.
- Optional parallel workers on separate parts of a project, using git worktrees.
- Agent definitions for other AI coding tools, including ones that run other models.
- Pull request flow with CI results sent back to the right worker.
- Scheduled reconciliation runs that compare what was built against the contract.
