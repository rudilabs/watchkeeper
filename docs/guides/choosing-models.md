# Choosing models

Each agent's model is one line at the top of its file in `~/.claude/agents/`, for example `model: sonnet`. The orchestrator uses whatever model your main Claude Code session is on.

## Where quality matters most

| Role | Needs | Suggestion |
|---|---|---|
| Orchestrator (the watchkeeper) | Judgement: splitting work, writing the contract and briefs | Your strongest model. Mistakes here multiply. |
| Worker | Solid coding, speed | `sonnet` by default; `haiku` for simple, well-specified tasks |
| Reviewer | Careful instruction-following | `sonnet` |
| Tester | Careful instruction-following | `sonnet`; `haiku` for simple command-line checks |
| Drift checker | Careful reading and comparison | `sonnet` |
| Researcher | Reading and summarising | `haiku` |

A common pattern is a strong model for planning and cheaper ones for the work. It usually costs much less than using the strongest model everywhere, with little loss in quality, but test it on your own work: the retro scorecard will show you.

## Changing a model

Open the agent file, change the `model:` line, save, and restart Claude Code. Accepted values include `sonnet`, `opus`, `haiku` and `inherit` (use the main session's model). See Claude Code's [subagent documentation](https://code.claude.com/docs/en/sub-agents) for the full list.

## Keeping cost down

- Don't use Watchkeeper for small jobs. A normal session is cheaper.
- Keep tasks small and briefs tight, so workers don't wander.
- Check the cost estimate in the plan before approving.
- Use a budget cap for unattended runs.
- Watch the "agent runs" line in `STATUS.md`. If fix rounds keep coming, stop and look at the checks or the brief rather than paying for more rounds.

## Other models and tools

The agent files are written for Claude Code, which runs Claude models. The method, templates and contract format aren't tied to Claude Code, and adapters for other agent tools that can use other models are on the roadmap.
