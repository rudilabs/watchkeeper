# Tutorial: your first run

In this tutorial you'll pick a small starter project and watch Watchkeeper build it from a one-sentence idea. It takes about 30 to 60 minutes, most of which is the agents working. You'll see every stage: questions, a plan, building, checking, drift checks and hand back.

You don't need to know how to code. The point is to watch how Watchkeeper runs.

## Before you start

You need:

- Claude Code installed and signed in. Check by typing `claude --version` in a terminal.
- Git installed. Check with `git --version`.
- Watchkeeper installed (see the Quick start in the [README](../README.md)).

## 1. Make a practice project

In a terminal:

```bash
mkdir watchkeeper-practice
cd watchkeeper-practice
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

## 2. Pick a starter idea

Start Claude Code:

```bash
claude
```

Then let the wheel choose:

```
/watchkeeper spin
```

Or use a number that means something to you, like the year you were born or your house number:

```
/watchkeeper spin 1987
```

It counts how many twelves fit into your number and uses what's left over: 165 twelves make 1980, so 1987 leaves 7 and lands on idea 7. (A calculator shows 165.58 for 1987 ÷ 12. The leftover 7 is the part after the point.) It shows you the idea and its prompt, then asks whether to go with it, spin again or pick another. You can also browse [all twelve ideas](../.claude/skills/watchkeeper/IDEAS.md), or open the [wheel page](wheel.html) in your browser and copy a prompt from there.

This tutorial follows idea 1, quiz night, as its example. Every idea runs the same way.

## 3. Answer the questions

The orchestrator (Watchkeeper itself, playing the officer on watch) reads the folder, then asks up to five questions in one message. Typical ones: how you'll judge it's done, what to leave out, whether it must work without the internet. Answer in plain words. "Your call" is a fine answer for things you don't mind about. Each starter idea comes with suggested answers if you're not sure.

It then creates `.watchkeeper/` and writes your answers into `INTAKE.md`. Open it to see your goal written down. That's the course everything is measured against. It also starts `STANDING-ORDERS.md`: your rules for this project, and the list of things that always come back to you.

## 4. Read and approve the plan

Next it checks readiness (can it build, check and open this?), then writes:

- `CONTRACT.md`: the definition of done, as a list of checks such as "clicking Reveal on any question shows its answer" or "the scoreboard keeps each team's total after a page reload". Expect around 15 to 25 checks.
- `PLAN.md`: a handful of tasks in one milestone, and an estimate of how many agent runs it will take.

It also runs the drift checker once to make sure the plan matches what you asked for.

Read the summary in chat. Ask for changes if something's missing or unwanted. When you're happy, say "approved".

## 5. Watch it build (or walk away)

After approval it creates a branch called `wk/<something>` and starts the first worker. You'll see one status line per step.

Open `.watchkeeper/STATUS.md` at any time to see the dashboard. Open `LOG.md` to see every event.

Want to leave it? Type `/watchkeeper continue unattended` and it will stop posting updates and keep going until it needs you or it's done. You can add night orders after a comma, for example `/watchkeeper continue unattended, stop after milestone 1`. See [Running unattended](guides/running-unattended.md).

## 6. See the checks

When all tasks in the milestone are built, three agents run:

- The reviewer reads the code and runs any tests.
- The tester checks the result the way you would, as far as it can, and records the evidence. For a web page it reads the page and runs what checks it can. If you've connected a browser tool to Claude Code, it clicks through the page too.
- The drift checker confirms the work still matches your goal and nothing extra crept in.

Their reports land in `.watchkeeper/reports/`. If a check fails, the orchestrator creates a fix task, a worker fixes it, and the checks run again.

## 7. Review the result

At the end you get a summary: what was built, which checks passed, links to the evidence, and anything that needs a manual check. Try it yourself:

```bash
git switch wk/<the branch name>
```

Then open the HTML file it made in your browser (double-click it in your file manager). The README the workers wrote says which file. If you're happy, merge the branch yourself. Watchkeeper never merges for you.

## 8. Do the retro

Watchkeeper fills in `RETRO.md` with a scorecard and suggestions such as "briefs should always say which file to open". Say which ones to keep. This is how it gets better at your kind of work.

## What next

- Add to the same project: `/watchkeeper Add a 60-second timer to each round`. It adds to the existing plan.
- Spin again in a fresh folder and try a different kind of idea.
- Try it on something real of your own, with made-up data first.
- Read [How Watchkeeper works](how-it-works.md) to understand why it's built this way.
