# Writing a good idea

The orchestrator asks questions anyway, but a good first message gets you a better plan with fewer rounds.

Stuck for something to try? `/watchkeeper spin` picks one of the [starter ideas](../../.claude/skills/watchkeeper/IDEAS.md), each written the way this guide describes.

## Include these if you know them

| Include | Example |
|---|---|
| What you want, in one sentence | "A command-line to-do list app." |
| Who it's for, or how it'll be used | "Just me, on my laptop." |
| What done looks like | "I can add, list, complete and delete items, and they're still there after I close it." |
| Hard limits | "Python standard library only. Don't touch the `docs/` folder." |
| How it can be checked | "`pytest` should pass. I'll try it by hand too." |
| What you want to decide yourself | "Ask me before choosing a database." |

## Examples

Too vague:

```
/watchkeeper make me an app
```

Good:

```
/watchkeeper Build a small Python command-line to-do list: add, list, complete and delete items, saved to a JSON file. Standard library only. It needs tests and a README.
```

Good for an existing project:

```
/watchkeeper Add CSV export to the reports page. Same columns as the on-screen table. Don't change the database schema. Existing tests must keep passing.
```

## Tips

- Describe the outcome, not the steps. Let the orchestrator plan.
- Say what's out of scope. It's the cheapest way to prevent drift.
- If it's a ten-minute job, just ask Claude Code directly. Watchkeeper will tell you the same.
- If you're unsure about something, say so. "Not sure whether to use SQLite or JSON, recommend one" becomes a decision it brings back to you.
