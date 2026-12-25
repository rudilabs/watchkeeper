# Changelog

## 0.6.0 (25 December 2026)

- New: `telemetry.mjs` turns the hook log into a report by stage: agent runs, how long each took, and tokens read from Claude Code's transcripts. It writes `.watchkeeper/telemetry/TELEMETRY.md` for you and `summary.json` for dashboards. Anything it can't measure says "not measured".
- The orchestrator now marks each stage, and can record work the hooks can't see. Recorded work is listed apart and labelled as not checked.
- Needs Node. Without it, everything else works as before.
- Tested with made-up hook events (`tools/tests/telemetry.test.mjs`). Not yet tried in a live run or against an eval task.
- Added a task note for a separate add-on, a night runner that looks after several projects (`addons/night-runner/TASK.md`). Nothing is built yet, and Watchkeeper itself is unchanged.

## 0.5.3 (13 December 2026)

- Own idea first. The README and the Start here page now lead with "Bring your idea to life without writing a line of code" and treat your own idea as the main way in. Spinning for a starter idea is the option for people without one, and the 30 to 60 minutes now refers to starter ideas only.
- The project folder can be one you make yourself or one Claude makes for you. The Start here page calls it a project folder, not a practice folder.
- The repo description on GitHub matches the new opening line.

## 0.5.2 (12 December 2026)

- Start here page: a "what you'll need" list before setup. It covers a paid Claude plan (Pro or higher, or a Console account in the terminal), a Windows or Mac computer, about an hour, a web browser, and what to do if you hit a usage limit.
- Setup offers two equal ways, the Claude app or the terminal. Both end with the same message for Claude to paste, so Claude does the install either way. Installing by hand is still there underneath.

## 0.5.1 (12 December 2026)

- The Start here page now leads with the Claude desktop app instead of the terminal, after a first tester didn't know how to begin. You install the app and Git, open a practice folder in the **Code** tab, and paste one message: Claude downloads Watchkeeper, installs it, and gets the folder ready. The terminal steps are still there under "Prefer the terminal?".
- The README's Quick start and the tutorial point to that route.
- An explainer image at the top of the Start here page and in the README: too much on your plate, the crew keeping watch while you sleep, and checking the results in the morning.
- The setup message hasn't been tried end to end on a new computer yet.

## 0.5.0 (12 December 2026)

- New: one-yes feedback. At the end of a run, Watchkeeper offers to send a short note about how Watchkeeper itself went: the version, how far it got, what was confusing, and any proposed changes to Watchkeeper. It shows the note first, leaves the project's details out, and files it as a public issue only when the user says yes. With the GitHub CLI signed in it files the issue directly; otherwise it gives a link that opens the issue already filled in. Unattended runs never send anything.
- New command: `/watchkeeper feedback`, for sending feedback at any point, including when a run is stuck.
- Safe settings allow `gh auth status`, so Watchkeeper can check whether the GitHub CLI is signed in.
- CONTRIBUTING: easier ways in, including pull requests made by Claude Code. Doc fixes no longer need eval scorecards.
- These changes haven't been run against an eval task yet.

## 0.4.2 (12 December 2026)

- Branding: a brass lantern on navy is now the Watchkeeper logo and page icon, in place of the starter idea wheel. The header image and the Start here page show the crew as simple paper figures: you, the orchestrator, workers and checkers. The wheel now appears only in the "spin for an idea" step.

## 0.4.1 (12 December 2026)

- New: a Start here page (`docs/index.html`) for people who haven't done this before. It walks through setting up Claude Code, Git and Watchkeeper, has the starter idea wheel, shows the commands to start a first project with copy buttons, and links to the **Tried it** form. It's published with GitHub Pages.
- The page is built from `tools/pages/index.template.html` and `IDEAS.md` by `node tools/pages/build.mjs`, so the ideas can't drift out of step. `docs/wheel.html` now redirects to it.
- README: a header image, a clip of the wheel spinning, and the status file from the first practice run.
- The setup steps cover a fresh Git install, which needs your name and email before the first commit.

## 0.4.0 (12 December 2026)

Fixes from the second real run: an existing personal project with private data, moved in from planning notes kept elsewhere. Its first task built test data and passed 7 of 7 checks. The run and the move found the gaps below. These changes haven't been run against an eval task yet.

- Agents in the foreground, for real this time. 0.3 said so, but the tool starts agents in the background unless told otherwise, and the orchestrator didn't tell it. The rule now names the setting (`run_in_background: false` in Claude Code).
- The command rules apply to the orchestrator too. It chained `cd ... && sed` to edit its own files. Interactive auto mode let that through; an unattended run would have stopped there. Files are now changed with the edit tool, not `sed` or `echo`.
- Pushing is the user's. The safe settings deny `git push`, so when the user says to push, the orchestrator gives the exact command to type with `!` in front. It worked this out on its own in the run; now it's written down.
- Your own tasks get numbers. Buying a machine, answering a question or changing a setting in another app goes under "Your tasks and open questions" in `PLAN.md`, and `STATUS.md` has a "Your tasks" section. Build tasks can depend on them.
- Promises go on the board. Anything the orchestrator tells the user it will do is written down in the same session.
- Fresh counts. A wrong check total was carried forward twice. Every number in `STATUS.md` and the cost estimate is now counted again from `PLAN.md`, `CONTRACT.md` and `LOG.md` each time.
- Readiness lists the runtimes and test tools the checks need, with versions.
- New guide: [Projects with private data](docs/guides/private-data.md), including how to move an existing plan in without losing tasks or decisions.
- README: how to update from an earlier version, and a **Tried it** issue form for people testing Watchkeeper.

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
