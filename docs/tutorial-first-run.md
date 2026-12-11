# Tutorial: your first run

In this tutorial you'll use Watchkeeper to build a small command-line to-do app from a one-sentence idea. It takes about 30 to 60 minutes, most of which is the agents working. You'll see every stage: questions, a plan, building, checking, drift checks and hand back.

You don't need to know Python. The point is to watch how Watchkeeper runs, not to write code.

## Before you start

You need:

- Claude Code installed and signed in. Check by typing `claude --version` in a terminal.
- Git installed. Check with `git --version`.
- Watchkeeper installed (see the Quick start in the [README](../README.md)).

## 1. Make a practice project

In a terminal:

```bash
mkdir todo-practice
cd todo-practice
git init
git commit --allow-empty -m "start"
```

The empty commit gives Watchkeeper something to branch from.

Optional but recommended: copy the safe permission defaults into the project.

```bash
mkdir .claude
cp /path/to/watchkeeper/extras/settings/project-settings.json .claude/settings.json
```

On Windows, use `Copy-Item` with the same paths.

## 2. Start Claude Code and give it the idea

```bash
claude
```

Then type:

```
/watchkeeper Build a small Python command-line to-do list: add, list, complete and delete items, saved to a JSON file. It needs tests and a README.
```

## 3. Answer the questions

The orchestrator (Watchkeeper itself, playing the officer on watch) reads the folder, then asks up to five questions in one message. Typical ones: how you'll judge it's done, whether to use only the standard library, where the data file should live. Answer in plain words. "Your call" is a fine answer for things you don't mind about.

It then creates `.watchkeeper/` and writes your answers into `INTAKE.md`. Open it to see your goal written down. That's the course everything is measured against. It also starts `STANDING-ORDERS.md`: your rules for this project, and the list of things that always come back to you.

## 4. Read and approve the plan

Next it checks readiness (can it build, test and run this?), then writes:

- `CONTRACT.md`: the definition of done, as a list of checks such as "running `todo add "buy milk"` then `todo list` shows the item". Expect around 15 to 25 checks.
- `PLAN.md`: about four tasks in one milestone, and an estimate of how many agent runs it will take.

It also runs the drift checker once to make sure the plan matches what you asked for.

Read the summary in chat. Ask for changes if something's missing or unwanted. When you're happy, say "approved".

## 5. Watch it build (or walk away)

After approval it creates a branch called `wk/<something>` and starts the first worker. You'll see one status line per step.

Open `.watchkeeper/STATUS.md` at any time to see the dashboard. Open `LOG.md` to see every event.

Want to leave it? Type `/watchkeeper continue unattended` and it will stop posting updates and keep going until it needs you or it's done. You can add night orders after a comma, for example `/watchkeeper continue unattended, stop after milestone 1`. See [Running unattended](guides/running-unattended.md).

## 6. See the checks

When all tasks in the milestone are built, three agents run:

- The reviewer reads the code and runs the tests.
- The tester actually runs the app, the way you would, and pastes the output as evidence.
- The drift checker confirms the work still matches your goal and nothing extra crept in.

Their reports land in `.watchkeeper/reports/`. If a check fails, the orchestrator creates a fix task, a worker fixes it, and the checks run again.

## 7. Review the result

At the end you get a summary: what was built, which checks passed, links to the evidence, and anything that needs a manual check. Try the app yourself:

```bash
git switch wk/<the branch name>
python todo.py add "buy milk"
python todo.py list
```

The exact commands will be in the README the workers wrote. If you're happy, merge the branch yourself. Watchkeeper never merges for you.

## 8. Do the retro

Watchkeeper fills in `RETRO.md` with a scorecard and suggestions such as "briefs should always include the test command". Say which ones to keep. This is how it gets better at your kind of work.

## What next

- Try a second idea in the same project: `/watchkeeper Add due dates and an overdue filter`. It adds to the existing plan.
- Read [How Watchkeeper works](how-it-works.md) to understand why it's built this way.
- Try a practice task from [evals](../evals/README.md) and fill in the scorecard.
