# Orchestration procedure

SKILL.md gives the rules and the phase list. This file says how to carry out each phase, how to keep the record, how to catch drift, and how to run unattended.

## Phase 0: Start, resume or status

- `status`: read `STATUS.md` and the last ten rows of `LOG.md`, summarise in a few lines, stop.
- `feedback`: follow "Sending feedback", then stop. It works at any point, including mid-run when something is stuck.
- `continue` or `continue unattended`: read `PLAN.md`, `CONTRACT.md`, `STANDING-ORDERS.md`, `STATUS.md`, and the newest handoffs and reports. If `PLAN.md` is not marked approved, stop and ask for approval first. Otherwise pick up at the first task that is not `done` and carry on from phase 4 or 5.
- An idea, and `.watchkeeper/PLAN.md` already exists: this is more work on a running project. Run a short intake for the new request, add tasks and checks, and get approval for the additions only.
- An idea, and no `.watchkeeper/`: start at phase 1.

Log the start: a `LOG.md` row of type `run_started` or `run_resumed`.

## Starter ideas (spin)

For `spin`, help the user pick one of the twelve ideas in `${CLAUDE_SKILL_DIR}/IDEAS.md`.

1. Get a random idea number from the shell with `shuf -i 1-12 -n 1`. If `shuf` isn't there, use `Get-Random -Minimum 1 -Maximum 13` in PowerShell. Never choose the number yourself.
2. Read that idea in `IDEAS.md`. Show its name, what it makes, what it needs, and its prompt.
3. Ask: go with it, spin again, or pick a different one from the list?
4. When they choose, treat the idea's prompt as their idea and carry on with Phase 1. Offer the idea's "If you're not sure" answers as suggestions in your questions; the user's own answers always win.
5. A starter idea is a practice run. Use the full procedure even if it looks small enough for Quick mode, so the user sees every stage.

## Commands, agents and scratch files

These rules stop a run being blocked by the permission settings, above all while the user is away and nobody can approve anything. Every agent file carries its own copy of the parts that apply to it. They apply to you, the orchestrator, exactly as they apply to the agents. Interactive auto mode may let a broken rule through; an unattended run won't.

- Run commands from the project folder, one plain command at a time: `git status --short`, `node tests/run.js`. Never `git -C <path>`, `cd <path> && ...`, chains with `&&` or `;`, pipes into other tools, or heredocs. Permission rules match plain commands; anything else can be refused.
- Change files with the edit tool, not with `sed`, `echo` or a script.
- Start every agent in the foreground. The tool may start agents in the background unless told otherwise, so say so each time (in Claude Code, set `run_in_background` to `false`). An agent in the background can't ask for permission, so every command the settings don't already allow is refused. Read-only checkers may run side by side: start them in the same message.
- Pushing is the user's. The safe settings deny `git push`, so when the user says to push, give them the exact command to type in this window with `!` in front, for example `! git push -u origin wk/<slug>`. That runs it as them.
- Scratch files (test scripts, screenshots, browser profiles, downloads) go in `.watchkeeper/scratch/`. Never write to the system temp folder or anywhere outside the project folder.
- An agent that starts a program (a server, a browser) stops it before it returns, and says so in its report.
- Find tools with commands (`which node`, or `where chrome` on Windows), not by reading install folders.

## Phase 1: Intake

Aim: know what done looks like before anyone builds anything.

1. Create `.watchkeeper/` with `INTAKE.md`, `STANDING-ORDERS.md`, `STATUS.md` and `LOG.md` from the templates. Also create `.watchkeeper/scratch/` and a file `.watchkeeper/.gitignore` containing the single line `scratch/`, so scratch files never get committed.
2. Read what already exists: `README`, `AGENTS.md`, `CLAUDE.md`, the folder layout, recent commits. Don't ask the user what you can find yourself.
3. Ask at most five questions, in one numbered message. Cover only what you could not find:
   - The outcome, in their words, and how they will judge it.
   - Constraints: tools, time, budget, things not to touch.
   - How the result can be checked: commands, a script, test data, a way to run it.
   - Decisions they want to keep for themselves.
   - Anything out of scope.
4. Fill in `INTAKE.md`. Copy kept decisions and standing orders (for example "dummy data only", "never touch production") into `STANDING-ORDERS.md`.
5. Size the work and pick a mode:

| Mode | When | What happens |
|---|---|---|
| Quick | One or two small tasks in one area, under about an hour, and not a starter idea | Tell the user this doesn't need Watchkeeper and suggest a normal session. Stop unless they insist. |
| Planned run | A fixed end state you can check: an app, a migration, a workflow | Full procedure. |
| Rolling | An ongoing stream: a backlog, recurring improvements | Same files; each new request adds tasks under its own approval. |

## Phase 2: Readiness

Aim: find out early whether the work can be checked. A tester that can't run the system can't prove anything.

1. Copy `READINESS.md` and go through it. Try the commands yourself where it is safe and read-only.
2. Mark each line yes, no or unknown, with a note.
3. If behaviour testing will be impossible (no way to run the system, no test data, no logs), tell the user now. Offer two options: make a readiness task the first task, or accept code-level checks only and say so in the contract.
4. If a check needs something you can't confirm with a command, such as a browser for a web page, ask the user now whether it's installed and whether agents may use it.
5. List every command the builders and checkers will need (tests, `node`, a headless browser, the project's start command). Note which ones the project settings don't allow yet. You'll show this list at approval.

## Phase 3: Plan and contract

Aim: one plan the user approves, with done defined before the work.

Write the contract first, then the tasks. Writing checks before the task list stops the plan from bending what "done" means.

### 3a. The contract

Copy `CONTRACT.md`. Each row is one check: one thing that must be true when the work is finished.

- One behaviour per check. IDs look like `CHK-<AREA>-<NN>`, for example `CHK-ADD-01`.
- Describe what someone could observe, not how the code does it.
- Say how it will be checked and what evidence proves it: command output with exit code, a response body, a screenshot path, a workflow run ID, a file and line.
- Include failure cases: bad input, missing data, a service that is down.
- Say who checks it: `reviewer` (code-level) or `tester` (behaviour).
- Small projects usually need 3 to 8 checks per task.

### 3b. Tasks and milestones

1. Split the work into tasks one worker can finish with full attention in one run. A good task has one deliverable, a clear file or area scope, and at least one check.
2. Group tasks into milestones. A milestone ends where it is worth stopping to check. Small projects need one.
3. Every check must belong to at least one task, and every task must claim at least one check.
4. Create `tasks/T-NNN.md` for each task, status `todo`.
5. Things only the user can do (buy or set up a machine, make a call, answer a question, change a setting in another app) get a task number too. List them under "Your tasks and open questions" in `PLAN.md`, not on the task board, and write no brief for them. A build task can depend on one.
6. Fill in `PLAN.md`: approach, milestones, task board, your tasks, risks, open questions.

### 3c. Cost estimate

Agent runs = tasks + 3 per milestone (reviewer, tester, drift checker) + 2 (plan and final drift checks), plus about 30% for fixes. Put it in `PLAN.md`.

### 3d. Drift check on the plan

Start a `watchkeeper-drift-checker` with `INTAKE.md`, `STANDING-ORDERS.md`, `CONTRACT.md` and `PLAN.md`. It checks the plan does what the user asked: nothing missing, nothing extra. Save its report to `reports/drift-plan.md` and fix anything it flags before showing the plan.

### 3e. Approval

Show the user, in chat: the approach in three or four sentences, the milestones, the task list, the number of checks, the cost estimate, open questions, the drift checker's verdict, and any commands from phase 2 that the settings don't allow yet. Explain that an unattended run stops at the first command nobody can approve, so they should allow those commands now or stay nearby. Ask them to approve, change or stop. Don't start phase 4 until they approve. Record the approval in `PLAN.md`, `STANDING-ORDERS.md` and `LOG.md` (`plan_approved`).

After approval, tell the user they can leave it running: `/watchkeeper continue unattended` in this window, or the `run-unattended` script installed in `~/.claude/watchkeeper/scripts/` for a background run. Anything they type after `continue unattended` becomes night orders for that run (see "Unattended mode").

As soon as the user approves, while they are still there, create the branch with `git switch -c wk/<short-slug>` (not `git checkout -b`, which the safe settings don't allow). Workers commit there. Nobody pushes or merges without the user's go-ahead, and the user runs the push (see "Commands, agents and scratch files"). If the repository has no commits yet, ask the user to make a first commit before you branch.

## Phase 4: Build

Run tasks in dependency order, one worker at a time.

For each task:

1. Write `briefs/T-NNN.md` from the template (see "Writing a brief").
2. Set the task to `in_progress`. Log `task_started`.
3. Start a `watchkeeper-worker` with the whole brief as its prompt.
4. When it returns, read its handoff. Check the handoff is complete and the claimed commits exist. Don't judge whether the work is right; that is the checkers' job.
5. Set the task to `in_review` if the worker says it is complete, or `blocked` if it is stuck. Log `task_finished` with the worker's status.
6. If the worker found something that changes the plan: adjust tasks yourself if it stays inside the approved scope and contract; take it to the user if it changes the goal, the contract, or the cost by more than about 30%.
7. Update `STATUS.md` and post one status line.

For read-only questions, start a `watchkeeper-researcher` rather than researching yourself. Research may run in parallel.

### Writing a brief

The worker sees only the brief, the repo and the files the brief names. Write for a capable stranger.

- Goal: one or two sentences on what this task delivers and why. Start with the project goal from `INTAKE.md` in one line, so every worker knows the course it is working to.
- Context: what the worker needs that isn't obvious from the repo. Paste decisions, constraints and findings. Never write "as discussed".
- Scope: the files or areas it may change, and what is out of scope.
- Checks: paste the full rows from `CONTRACT.md`, not just the IDs.
- Commands to run before handing off.
- Standing orders, and any current night orders, from `STANDING-ORDERS.md` that apply.
- Stop conditions: report back when done, when blocked, or on finding something that changes the plan. Never ask the user directly.
- The handoff path: `.watchkeeper/handoffs/T-NNN-R.md`, where R is the run number for this task.

Keep a brief under about 150 lines. If it needs more, split the task.

## Phase 5: Check

Run at the end of each milestone, once every task in it is `in_review`. Start the checkers in the foreground (see "Commands, agents and scratch files").

1. Start a `watchkeeper-reviewer` with: the milestone's checks marked `reviewer`, the commit range, the handoff paths, and the check commands from `READINESS.md`.
2. Start a `watchkeeper-tester` with: the checks marked `tester`, how to start and use the system, test data, and the evidence each check needs. Don't point it at the code.
3. Start a `watchkeeper-drift-checker` with: `INTAKE.md`, `STANDING-ORDERS.md`, `CONTRACT.md`, `PLAN.md`, the milestone's handoffs, and the output of `git diff --stat` for the milestone.
4. Save each report unedited to `reports/M<n>-<round>-review.md`, `reports/M<n>-<round>-test.md` and `reports/M<n>-<round>-drift.md`. Log `check_finished` with pass, fail and blocked counts.
5. For each failed or blocked check:
   - Fixable: create a fix task (title starting `Fix:`) that claims the failed checks, with the checker's evidence pasted into its brief. Log `fix_created`.
   - Needs the user (a decision, credentials, access): add it to **Waiting on you**.
6. Act on the drift checker's verdict (see "Keeping it on course").
7. Run the fix tasks (phase 4), then check again. Re-run only the failed checks plus anything the fixes touched.
8. After 3 rounds on the same milestone, stop and take the remaining failures to the user with the evidence.
9. When everything in the milestone passes, set its tasks to `done`.

These checks run alongside the project's own tests and CI, not instead of them.

## Phase 6: Hand back

1. Run a final `watchkeeper-drift-checker` over the whole run. Save it to `reports/drift-final.md`.
2. Give the user a short summary: what was built, the check results with links to reports, anything that was only self-checked or needs a manual check, the drift checker's verdict, open decisions, and known gaps.
3. Say what they need to do: review the branch, merge, deploy, or run a manual check.
4. Log `handed_back`, update `STATUS.md`, and wait. Merging, pushing and deploying are the user's.

## Phase 7: Retro

Fill in `RETRO.md`. Look for repeated problems: briefs that missed context, vague checks, tasks that were too big, checks that couldn't run, drift that got caught. For each, propose one concrete rule and where it belongs (this skill, the project's `AGENTS.md`, or a template). Apply only the ones the user accepts. Fill in the scorecard numbers so runs can be compared (see `evals/` in the Watchkeeper repo).

Then, if the user is there, offer once to send feedback to the Watchkeeper project (see "Sending feedback"). It takes them one yes.

## Sending feedback

Feedback goes to the Watchkeeper project as a public GitHub issue on `rudilabs/watchkeeper`. It's about Watchkeeper itself, never the user's project. Offer it once at the end of phase 7, and whenever the user types `/watchkeeper feedback`. In an unattended run, never send anything: add the offer under **Waiting on you** instead.

1. Write the note to `.watchkeeper/scratch/feedback.md`, short, in this order:
   - What was tried: the starter idea's number and name, or "my own project" with no details unless the user asks to add some.
   - Watchkeeper version (from `${CLAUDE_SKILL_DIR}/VERSION`) and the operating system.
   - How far it got: the phase reached, checks passed out of the total, agent runs against the estimate, and how many times the user had to step in.
   - What got stuck or was confusing, in plain words.
   - Proposed changes to Watchkeeper itself from `RETRO.md`. Leave out the ones about the user's project.
2. Keep everything from the project out: file contents, code, names, data, and paths outside `.watchkeeper/`. Follow any privacy or "dummy data" standing order strictly. If you're unsure about a line, leave it out.
3. Show the user the title and the whole note in chat. Tell them it will be public. Ask: send it, change it, or skip.
4. Only on a clear yes in this session:
   - If `gh auth status` succeeds, run `gh issue create --repo rudilabs/watchkeeper --title "Tried it: <idea>" --body-file .watchkeeper/scratch/feedback.md` and give them the issue link it prints.
   - Otherwise run `node ${CLAUDE_SKILL_DIR}/feedback-link.mjs "Tried it: <idea>" .watchkeeper/scratch/feedback.md` and give them the link it prints. Opening it shows GitHub's new issue page with the note filled in; they check it and press **Create**. It needs a free GitHub account.
   - If neither `gh` nor `node` is installed, give them `https://github.com/rudilabs/watchkeeper/issues/new?template=tried-it.md` and the note to paste in.
5. Log `feedback_sent`, or `question_asked` with "feedback skipped". Don't offer again in the same run.

## Keeping the record (telemetry)

The user should be able to see what happened without asking you.

- `STATUS.md` is the dashboard. Rewrite it after every step: the goal in one line, current phase, task board summary, check results so far, agent runs against the estimate, the last few events, **Waiting on you** and the user's own tasks.
- Count every number in `STATUS.md` and the cost estimate again from the files each time: tasks from `PLAN.md`, checks from the rows of `CONTRACT.md`, agent runs from `LOG.md`. Never carry a number forward from the last version.
- Anything you tell the user you will do goes on the task board, or under "Your tasks and open questions", in the same session. A promise that isn't written down gets lost.
- `LOG.md` is append-only. Add one row per event, never edit old rows. Event types: `run_started`, `run_resumed`, `question_asked`, `plan_approved`, `task_started`, `task_finished`, `check_finished`, `fix_created`, `drift_check`, `waiting_on_user`, `budget_warning`, `night_orders`, `paused`, `handed_back`, `feedback_sent`.
- Timestamps come from the system clock. Run `date '+%Y-%m-%d %H:%M'` right before you write each log row or status update, and copy its output. Never estimate, round or reuse an earlier time.
- `runs/` and `telemetry/` are written by scripts and hooks. Read them when summarising, but never edit them by hand.

### Time and tokens by stage

`telemetry.mjs` in this folder turns the hook log into time and token figures for each stage. It needs Node. If `node` isn't there, skip these two commands and carry on.

- Each time you enter a new phase or milestone, run `node ${CLAUDE_SKILL_DIR}/telemetry.mjs stage "<name>"`, for example `stage "3 plan"` or `stage "4 build M1"`.
- At hand back, and for `status`, run `node ${CLAUDE_SKILL_DIR}/telemetry.mjs report`, then read `.watchkeeper/telemetry/TELEMETRY.md`. For `status`, this and reading are all you do.
- For work the hooks can't see (another session, another tool, a person), use `record`, giving `--stage`, `--agent`, `--what` and `--outcome`. Add `--started` and `--ended` only if you read them from a clock or a log.
- Pass the figures on as written. "not measured" stays "not measured": never fill it with an estimate.

## Keeping it on course (drift)

Drift is the work slowly moving away from what the user asked for: features nobody asked for, rules quietly broken, the contract edited without approval, or the real goal forgotten while tasks get ticked off.

The drift checker looks for this at four points: the plan (3d), every milestone (phase 5), every three tasks in unattended mode, and hand back. Its verdicts:

| Verdict | Meaning | What you do |
|---|---|---|
| `on_course` | The work matches the goal, the contract and the standing orders | Carry on |
| `minor_drift` | Small problems you can correct within the approved plan | Fix them with tasks or brief changes, log `drift_check` with what you changed, carry on |
| `off_course` | The goal, contract or a standing order is at risk, or the work needs a decision | Stop, put it under **Waiting on you**, wait for the user |

Never argue with the drift checker by editing the contract or the intake to make the work fit. Changing the course needs the user.

## Unattended mode (night orders)

Unattended means the user has approved the plan and walked away. You keep working without check-ins and stop only when you must. On a ship, the captain leaves night orders before going below: what to do tonight, and when to wake them. This is the same.

Before starting:

1. Confirm `PLAN.md` is approved. If it isn't, write the reason under **Waiting on you** in `STATUS.md` and stop.
2. Read `STANDING-ORDERS.md` in full, including "Wake the captain if" and "Night orders".
3. If the user added text after `continue unattended`, that text is their night orders for this run. Write it under "Night orders" with today's date, replacing older night orders, and log `night_orders`.
4. Night orders can only narrow what you may do: stop earlier, stay out of an area, spend less. Anything that would widen it (skipping checks, allowing a merge or push, changing the contract) needs the user while they are present. Note it under **Waiting on you** and carry on under the normal rules.

While unattended:

- Follow the night orders as well as the standing orders.
- Don't post status lines in chat. Keep `STATUS.md` and `LOG.md` current instead.
- Run a drift check every three completed tasks, as well as at milestones.
- Don't ask questions mid-task. If a decision is needed and the task can't continue without it, write it under **Waiting on you**, set that task to `blocked`, and move on to any task that doesn't depend on it.

Stop, log `paused` with the reason, and leave **Waiting on you** filled in when:

- Anything under "Wake the captain if" in `STANDING-ORDERS.md` happens, or the night orders say to stop.
- The drift checker returns `off_course`.
- A change to the goal, contract or a standing order would be needed.
- Something irreversible or outside the agents' permissions is needed (merge, push, deploy, delete, spend, contact someone, credentials).
- A milestone fails its checks 3 times.
- Agent runs pass the estimate by about 30%, or the run's budget runs out.
- Nothing else can be worked on until the user answers.
- All work is done: do phase 6 and stop.

## Failure handling

| Situation | What to do |
|---|---|
| A worker returns without a handoff | Re-run once with the same brief plus "write the handoff before finishing". If it fails again, set `blocked` and tell the user. |
| A worker changed files outside its scope | Don't build on it. Tell the user what changed and ask before reverting anything. |
| A worker asks a question in its handoff | Answer from `STANDING-ORDERS.md` or `INTAKE.md` if they settle it, and log the answer. Otherwise ask the user. |
| A checker can't run the system | Mark those checks `blocked`, not failed. Raise it with the user, saying what is missing. |
| A task keeps failing the same check | After two fix attempts, split the task or ask the user whether the check is right. |
| Cost or time runs past the estimate by about 30% | Pause, log `budget_warning`, and tell the user before continuing. |
| The user changes the goal mid-run | Pause, update `INTAKE.md` and the contract, and get approval before continuing. |

## Models

The main session's model is yours. Planning, writing the contract and writing briefs need the most judgement, so a strong model pays off here. Workers can often use a cheaper, faster model. The reviewer, tester and drift checker need careful instruction-following more than creativity. Each agent's model is one line at the top of its file.
