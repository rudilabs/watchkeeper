# Task: night runner (add-on, not part of Watchkeeper)

Status: blocked. Waits on an always-on machine to run it.
Added: 14 December 2026

A small program that looks after several projects overnight. It reads a list of projects from a project board, runs Watchkeeper in the folder of each one it picks, and sends one summary in the morning.

It lives beside Watchkeeper, not inside it. Watchkeeper must work the same with or without it.

Your own board, machine and projects go in `local-settings.md` in this folder. Git ignores that file.

## Goal

1. Read the intake list from a project board, such as a Notion database.
2. Pick approved items, up to a nightly run cap that fits your Claude usage limits.
3. Start Watchkeeper in each picked project's folder, overnight.
4. Send a morning summary.

Nothing is merged or pushed without your approval.

## Where it runs

An always-on computer or virtual machine that runs Claude Code, with at least 4 GB of memory.

## The contract

The only link between the runner and Watchkeeper is:

```
board item  ->  project folder  ->  .watchkeeper/STATUS.md
```

| Step | What the runner relies on |
|---|---|
| Board item | An item ID, a project name, an approval and a project folder. |
| Project folder | A Git repository with `.watchkeeper/PLAN.md`. The runner starts Watchkeeper there with the existing `extras/scripts/run-unattended.sh`. |
| Report back | `.watchkeeper/STATUS.md`: **Updated**, **Phase**, **Waiting on you** and **Progress**. |

- A board can be redesigned, so board column names live in one settings file. Only the board reader knows them.
- The runner reads project files. It never edits anything in `.watchkeeper/`.
- If `STATUS.md` wasn't updated during the run, the summary says the run failed, whatever the file says.
- The headings come from `.claude/skills/watchkeeper/templates/STATUS.md`. A change to them must update the runner too.

## Two approvals, not one

Approving an item on the board only puts it in the queue. Watchkeeper still needs an approved plan: `run-unattended.sh` refuses to start unless `PLAN.md` says `Status: approved`, and you give that approval in Claude Code.

So the runner never writes a plan or approves one. An approved item with no approved plan is skipped, and listed in the morning summary as "needs a plan".

## Run cap

- A settings file holds the most projects per night, the most spend per run and the hours it may run.
- Projects run one at a time.
- A usage limit error ends the night. Projects not reached stay in the queue.
- `--max-budget-usd` caps one run's estimated cost. It is not the same as a plan's usage limit, so both caps are needed.

## No merging or pushing

- The machine holds no credentials that can push or merge.
- Each project also uses the deny rules in `extras/settings/project-settings.json`. These are guard rails, not a security boundary.
- The board's access key and other secrets stay outside every project folder.

## Done means

| Check | How to prove it |
|---|---|
| Only approved items are picked | A test board with approved and unapproved items |
| No run starts without an approved plan | A project with a draft plan is skipped and reported |
| The cap holds | More approved items than the cap: the extra ones wait |
| A failed or silent run is reported | Stop a run part way and read the summary |
| Nothing can be pushed | Try a push from the machine and see it refused |
| Renaming a board column needs one settings change | Rename a column on the test board |
| Watchkeeper is unchanged | No runner code or rules under `.claude/` |

## To decide before building

1. **Board columns.** The board needs an approval and a project folder for each item. Are they columns on the board, or a mapping in the runner's settings file?
2. **Where the project folders live.** The machine needs its own copy of each. How do you approve plans there, and how do finished branches get back for review?
3. **Usage limits.** Check how unattended runs count against your Claude plan, and whether the remaining usage can be read before a run. Choose the nightly cap from that.
4. **Morning summary.** How it reaches you, and what time.
5. **Writing back to the board.** Should the runner update items, or only read them?
6. **Where the code lives.** This folder, or a separate repository.
