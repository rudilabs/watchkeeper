<p align="center"><img src="docs/images/banner.png" alt="Watchkeeper. Hand an idea to a crew of AI agents. They keep watch while you're away." width="100%"></p>

**Bring your idea to life without writing a line of code.** Watchkeeper plans the work, hands it out, checks it with evidence and keeps a log, and you stay in charge of the plan and the big decisions. Start with your own idea, or spin for a starter project that takes about 30 to 60 minutes.

A ship's captain can't stay on the bridge all night. So they leave standing orders: what the crew can handle alone, and when to wake the captain. The officer on watch, the watchkeeper, runs the ship by those orders, keeps the log and checks the ship's position against the planned course.

Watchkeeper does the same for AI agent work, and you're the captain. You say where you want to end up and what "done" means. An orchestrator agent plans the route and hands each job to a worker agent. Separate agents check the work with evidence and watch for drift off course. You can leave it running, and it wakes you whenever a decision is yours.

<p align="center"><img src="docs/images/explainer.jpg" alt="Three scenes. Late at night, a tired person sits at a desk buried in paper. Then he sleeps while small paper figures work by a brass lantern, sorting cards and checking them with a magnifying glass. In the morning, he reads a short report over breakfast, next to a board of ticked cards." width="100%"></p>

It's a set of plain Markdown files: one skill, five agents and thirteen templates. There's no server, no database and no new tool to learn. It runs in [Claude Code](https://code.claude.com/docs/en/overview) today.

**New here? [Start here](https://rudilabs.github.io/watchkeeper/)**: set up in three steps, then describe your own idea or spin the wheel for a starter one.

> **Status: early.** It has finished its first real run end to end: a practice recipe book page, built and checked in about 20 minutes with all 15 checks passing. That run found eight things to fix, now fixed in 0.3. A second run, on a real project with private data, found more, now fixed in 0.4. Expect more rough edges, and please report them.

## Who it's for

- You have a project that's bigger than one chat: an app, an automation, a set of documents.
- You'd like AI agents to do the legwork, but you want to stay in charge of what gets built.
- You want to see what happened while you were away, with proof, not just "done".
- You don't need to be a developer. The tutorial assumes no coding.

If the job takes ten minutes, you don't need this. Just ask Claude Code directly.

## Use the method anywhere

The ideas behind Watchkeeper don't depend on any tool. [The method on one page](docs/the-method.md) explains them in plain English, so you can use them with other AI tools, with a contractor, with your own team, or on your own.

## What happens when you use it

```mermaid
flowchart LR
  I["You: an idea"]:::you --> Q["Orchestrator asks<br/>a few questions"]
  Q --> P["Plan + definition of done<br/>+ cost estimate"]
  P --> A{"You approve?"}:::you
  A -- change it --> P
  A -- yes --> B["Workers build<br/>one task each"]
  B --> C["Reviewer + tester check the work<br/>Drift checker watches the course"]
  C -- something failed --> F["Fix tasks"] --> C
  C -- all good --> H["You get results<br/>with evidence"]:::you
  H --> R["Retro: what to<br/>do better next time"]
  classDef you stroke-width:3px
```

The heavy outlines are the points where you decide. Everything between them can run while you're away.

While it works, `.watchkeeper/STATUS.md` shows where things are. This is the one from a real practice run:

<p align="center"><img src="docs/images/status.png" alt="The status file from a practice run: three tasks done, 15 of 15 checks passing, and the last few events." width="560"></p>

## The team

| Who | What it does | Can it edit files? |
|---|---|---|
| You (the captain) | Set the destination, approve the plan, make the big calls, merge the result | Yes |
| Orchestrator (the watchkeeper) | Plans the work, writes briefs, hands out tasks and keeps the log. Never builds anything itself. | Only its own `.watchkeeper/` files |
| Worker | Builds one task from a written brief, starting fresh every time | Yes, inside its brief |
| Reviewer | Checks the code: reads the changes, runs tests and linters | No |
| Tester | Uses the result from the outside, the way a person would, and reports what it sees | No |
| Drift checker | Compares the work with your goal and rules, and reports any drift off course | No |
| Researcher | Answers questions about docs, APIs or existing code | No |

## The ideas in plain English

| Idea | What it means here |
|---|---|
| Definition of done | A list of checks written *before* any work starts, so "finished" can't quietly change. |
| Standing orders | Your rules for the project: what the agents may decide alone, what always comes back to you, and when to wake you. They live in `STANDING-ORDERS.md`. |
| Independent checks | The reviewer and the tester check the work. Neither can edit files, so neither can "fix" things to make them pass. |
| Evidence | Every pass or fail comes with proof: command output, a screenshot path, a run ID. |
| Drift | When work slowly moves away from what you asked for. The drift checker looks for it at every milestone. |
| Human in the loop | You approve the plan and the final result. Anything risky or hard to undo waits for you. |
| The log (telemetry) | A live `STATUS.md` dashboard, an event `LOG.md`, and optional automatic logging with hooks, with a report of time and tokens by stage. |
| Night orders (unattended runs) | Once you approve a plan, you can leave it running with a budget cap and limits of your own. It stops and waits when it needs you. |
| Evals | Practice tasks and a scorecard so you can tell whether a change to Watchkeeper made it better or worse. |

## What you need

- Claude Code, signed in. The easiest way is the **Code** tab in the [Claude desktop app](https://code.claude.com/docs/en/desktop-quickstart), which needs a paid Claude plan. The terminal version works too.
- [Git](https://git-scm.com/downloads). Watchkeeper does its work on a separate branch, so your main code stays safe.
- A project folder. Make a new, empty one yourself, for example on your Desktop, or ask Claude to make one for you.

No coding experience is needed. With the desktop app you don't need a terminal either: the [Start here page](https://rudilabs.github.io/watchkeeper/) gives you one message to paste, and Claude installs Watchkeeper for you.

## Quick start

**Easiest, no terminal:** follow the [Start here page](https://rudilabs.github.io/watchkeeper/). You open a practice folder in the Claude app's Code tab and paste one message, and Claude installs Watchkeeper.

**In the terminal:**

1. Download this repo (green **Code** button, then **Download ZIP**) and unzip it, or `git clone` it.
2. Install it from inside the unzipped folder:

   macOS or Linux:
   ```bash
   bash install.sh
   ```

   Windows (PowerShell):
   ```powershell
   powershell -ExecutionPolicy Bypass -File .\install.ps1
   ```
3. Restart Claude Code, open an empty project folder (or ask Claude to make one), and describe your idea:
   ```
   /watchkeeper <your idea>
   ```
   No idea yet? Type `/watchkeeper spin` and it picks one of twelve [starter ideas](.claude/skills/watchkeeper/IDEAS.md), small projects that take about 30 to 60 minutes.

   Prefer a proper wheel? Spin it on the [Start here page](https://rudilabs.github.io/watchkeeper/#spin) and copy the prompt:

   <img src="docs/images/wheel-spin.gif" alt="The starter idea wheel spinning and landing on an idea, with its prompt ready to copy." width="620">
4. Answer its questions, read the plan, and approve it if it looks right.

The [first-run tutorial](docs/tutorial-first-run.md) walks through all of this step by step, with what to expect at each stage.

### Updating

Already have an earlier version? Download the new one and run the same install command again (with `--project` if you installed it into one project). It replaces Watchkeeper's own files and nothing else. Then restart Claude Code. Your projects' `.watchkeeper/` folders aren't touched. New template sections apply to new projects; an existing project carries on with its files as they are. [CHANGELOG.md](CHANGELOG.md) lists what changed.

## Commands

| Type this | What happens |
|---|---|
| `/watchkeeper <your idea>` | Starts a new project, or adds work to the current one |
| `/watchkeeper spin` | Picks a [starter idea](.claude/skills/watchkeeper/IDEAS.md) at random for a practice run |
| `/watchkeeper continue` | Picks up an approved plan where it stopped |
| `/watchkeeper continue unattended` | Keeps working without check-ins until it needs you or finishes |
| `/watchkeeper continue unattended, <night orders>` | The same, with limits for this run only, for example `stop after milestone 1` or `don't touch the database` |
| `/watchkeeper status` | Tells you where things are, without doing any work |
| `/watchkeeper feedback` | Drafts a note on how Watchkeeper went and, if you say yes, sends it to this project |

## What it creates in your project

```text
.watchkeeper/
  STATUS.md            live dashboard: progress, checks, anything waiting on you
  LOG.md               the log: every event, in order
  INTAKE.md            your goal and what done looks like
  CONTRACT.md          the checks that define done
  PLAN.md              tasks, milestones and cost estimate
  STANDING-ORDERS.md   who decides what, your rules, when to wake you, decisions made
  tasks/  briefs/  handoffs/  reports/  runs/  telemetry/
```

Everything is plain text you can open and read.

## Stay safe

- Use dummy data. Never give agents real customer, patient or personal records, passwords or API keys. If your project has private data, read [Projects with private data](docs/guides/private-data.md) first.
- Use safe permission defaults. Copy [extras/settings/project-settings.json](extras/settings/project-settings.json) into your project as `.claude/settings.json`. It blocks pushing, merging and reading `.env` files.
- Review before you merge. Watchkeeper never merges or pushes. That's your call: when you say to push, it gives you the command to type.
- Watch the cost. Every agent run uses tokens. The plan shows an estimate before you approve, and unattended runs take a budget cap.

## Documentation

| If you want to... | Read |
|---|---|
| Do your first run, step by step | [Tutorial: your first run](docs/tutorial-first-run.md) |
| Find something to try first | The [Start here page](https://rudilabs.github.io/watchkeeper/), or the [starter ideas](.claude/skills/watchkeeper/IDEAS.md) as a list |
| Understand how it works and why | [How Watchkeeper works](docs/how-it-works.md) |
| Use the method without Watchkeeper | [The method on one page](docs/the-method.md) |
| Get something specific done | [Guides](docs/guides/) |
| Look up files, statuses or agents | [Reference](docs/reference.md) |
| Test whether Watchkeeper itself is improving | [Evals](evals/README.md) |

## Influences

Watchkeeper combines long-standing practices from software and quality work: the four-eyes (maker-checker) principle, a definition of done agreed up front, test-first development, small batches with frequent checks, written handoffs, and blameless retrospectives. The standing orders, night orders and watchkeeping come from how ships are run when the captain is off the bridge. Its docs follow the [Diátaxis](https://diataxis.fr/) structure.

## Contributing

Tried it? The easiest way to tell us is to say yes when Watchkeeper offers to send feedback at the end of a run, or type `/watchkeeper feedback` any time. It shows you the note first and leaves your project's details out. You can also open an issue with the **Tried it** form. Pull requests are welcome too. See [CONTRIBUTING.md](CONTRIBUTING.md).

## Licence

[MIT](LICENSE).
