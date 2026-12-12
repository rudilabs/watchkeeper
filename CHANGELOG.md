# Changelog

## 0.3.0 (12 December 2026)

Fixes from the first real end-to-end run: starter idea 7 (recipe book), run unattended in Claude Code on Windows. It finished in about 20 minutes with 15 of 15 checks passing, and found the problems below.

- Agents start in the foreground. Checkers started in the background lost shell access, because nobody could approve their commands, which cost a round of checks.
- Plain commands only. `git -C <path>`, `cd ... &&` and chained commands don't match permission rules, so they were refused. Every agent now runs one plain command at a time from the project folder.
- A scratch folder inside the project. Workers and the tester wrote scratch files to the system temp folder, partly because the tester's own rules said "a temporary folder". Scratch now goes in `.watchkeeper/scratch/`, which `.watchkeeper/.gitignore` keeps out of git, and agents stop any program they start.
- The branch is created with `git switch -c` the moment the plan is approved. `git checkout -b` isn't allowed by the safe settings, and it paused the run.
- Readiness finds tools with commands (`which`, `where`) and asks the user about anything it can't confirm, such as a browser. It also lists commands the run will need that the settings don't allow, and the approval message shows them.
- Real timestamps. The log had made-up times; every log row now uses the output of `date` taken just before writing it.
- Safe settings allow `node`, `which`, `where`, `git rev-parse` and `git ls-files`.
- A `VERSION` file in the skill folder, so retros can record which version ran.

## 0.2.2 (11 December 2026)

- Simpler picking: the number option (`/watchkeeper spin <number>`) is gone. You spin the wheel, or pick from the list.
- The wheel page spins with a ticking pointer and highlights the idea it lands on.
- Safe settings no longer allow `expr`, which only the number option used.

## 0.2.1 (11 December 2026)

- Clearer number picks: the wheel and `/watchkeeper spin <number>` show the working as "1987 ÷ 12 = 165 remainder 7 (165 × 12 = 1980)" instead of "leaves 7".

## 0.2.0 (11 December 2026)

- New: twelve starter ideas for first runs (`IDEAS.md`), from a quiz night page to a procedure pack. Most need nothing but a web browser, and each comes with suggested answers to the intake questions.
- New: `/watchkeeper spin` picks a starter idea with a random number from the shell. `/watchkeeper spin <number>` uses a number that means something to you, such as your birth year or house number.
- New: a wheel page (`docs/wheel.html`) to spin for an idea in the browser and copy its prompt.
- Starter ideas always get the full procedure, even when they are small enough for Quick mode, so you see every stage.
- The first-run tutorial and Quick start now use the starter ideas instead of a command-line to-do app.
- Safe settings now allow `shuf` and `expr`, which the spin uses.

## 0.1.1 (11 December 2026)

- New: [The method on one page](docs/the-method.md), for using the method without Watchkeeper or with any tool, team or business.
- README: who it's for, and a link to the one-page method.
- Windows: the telemetry hook now reads its input as UTF-8 and ignores a byte-order mark, so log lines stay valid. Input that isn't JSON is stored as text.
- Windows: the unattended run script saves results as UTF-8 without a byte-order mark, keeps non-English characters intact, and prints its refusal messages plainly with exit code 1.
- macOS and Linux: the telemetry hook also ignores a byte-order mark.
- Tested the installer, the hook and the unattended script on Windows with Windows PowerShell.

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
