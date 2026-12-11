# Improving Watchkeeper

Watchkeeper is meant to get better each time you use it. There are two loops: the retro after every run, and evals when you change Watchkeeper itself.

## Loop 1: the retro

At the end of every run, the orchestrator fills in `.watchkeeper/RETRO.md`: a scorecard, what went wrong, and proposed rules. You say which rules to keep. Each kept rule goes in one of three places:

| Where | For rules that apply to |
|---|---|
| The project's `AGENTS.md` or `CLAUDE.md` | This project only, for example "run `npm run lint` before handing off" |
| `STANDING-ORDERS.md` | This project's Watchkeeper runs: what agents may decide, what comes back to you, when to wake you |
| Watchkeeper's skill or templates | Every project, for example "briefs must include the test command" |

Patterns worth turning into rules:

- The same question coming back in handoffs: the brief template is missing something.
- The same check failing across tasks: the check is vague, or the workers need a rule.
- The drift checker flagging the same kind of drift: add a standing order or an out-of-scope line at intake.
- The tester marking checks `blocked`: the project needs readiness work.

## Loop 2: evals

When you change Watchkeeper itself (the skill, an agent, a template), run one or two practice tasks from [evals/](../../evals/README.md) before and after, and compare the scorecards. That tells you whether the change actually helped.

## Sharing improvements

If a rule helps on more than one project, it probably belongs in Watchkeeper. Open an issue or pull request; see [CONTRIBUTING.md](../../CONTRIBUTING.md).
