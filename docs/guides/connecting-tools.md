# Connecting tools

Agents can work in other apps (a workflow platform, a database, a browser) through MCP servers connected to Claude Code. This makes Watchkeeper useful beyond code, for example building an automation workflow. It also raises the stakes, because those apps hold real data.

## The rules

1. Dummy data only. Add it to `STANDING-ORDERS.md` as a standing order at intake: "dummy data only, no real customers, staff or records".
2. Give each agent only what it needs. Workers may need build tools. The tester needs run and read tools only. The reviewer and drift checker usually need none.
3. Never give agents tools that delete, send to real people, or spend money, unless you've decided that for a specific task and written it in `STANDING-ORDERS.md`.

## Giving the tester access to an app

The tester's `tools` line lists exactly what it may use. Tools from MCP servers are named `mcp__<server>__<tool>`. To let it run and read a workflow, add those tools to the line in `~/.claude/agents/watchkeeper-tester.md`:

```yaml
tools: Read, Grep, Glob, Bash, mcp__myplatform__run_workflow, mcp__myplatform__get_run
```

Use the real tool names your server provides (in Claude Code, `/mcp` lists them). Leave out anything that creates, edits or deletes.

## Building in an app the agents can't reach

If the app can only be changed by clicking in its own interface, agents can still do most of the work: the spec, test data, test scripts, a runbook. You do the clicks. The tester then writes exact manual check steps and marks those checks `needs human check`.

## A practice run

[evals/tasks/03-dummy-workflow.md](../../evals/tasks/03-dummy-workflow.md) is a ready-made practice task for a workflow platform, using made-up data.
