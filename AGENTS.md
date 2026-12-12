# Working on Watchkeeper

Rules for AI agents (and people) editing this repository. These are not rules for projects that use Watchkeeper.

## Layout

- `.claude/skills/watchkeeper/SKILL.md`: rules and phase list only. Keep it under 150 lines.
- `.claude/skills/watchkeeper/ORCHESTRATION.md`: the procedure.
- `.claude/skills/watchkeeper/templates/`: the file formats used in `.watchkeeper/`.
- `.claude/agents/`: one file per agent.
- `docs/`: tutorial, explanation, guides and reference (Diátaxis).
- `evals/`: practice tasks and the scorecard.
- `extras/`: optional hooks, settings and scripts.
- `tools/pages/`: the template and build script for the Start here page.

## Rules

- A rule lives in one place. If you change a rule, search the repo for every mention and update them all, including the docs. The one exception is the command and scratch-file rules: agents can't read the skill's files, so each agent file carries its own copy. Keep those copies in step with `ORCHESTRATION.md`, "Commands, agents and scratch files".
- `VERSION` in the skill folder matches the newest entry in `CHANGELOG.md`. Update both together.
- Feedback goes to `rudilabs/watchkeeper`. That name is in `ORCHESTRATION.md` ("Sending feedback") and `feedback-link.mjs`; change both together.
- Agent names say what the agent does, in plain words (worker, reviewer, tester). Don't give agents nicknames that a beginner would have to look up.
- Template headings and field names are a format. Rename one only together with every file that refers to it.
- Check statuses, task statuses, verdicts and event names are listed in `docs/reference.md`. Keep that table and the skill in step.
- Test any change to the skill or an agent with at least one eval task before and after, and put the scorecards in the pull request.
- Scripts must work on macOS, Linux and Windows, or come in a bash and a PowerShell version.
- Hooks must never block Claude and must exit 0 on any error.
- Writing style: plain words, short sentences, Australian English, no em dashes. Write for a beginner.
- The Start here page (`docs/index.html`, published with GitHub Pages) carries a copy of the starter ideas. It's built from `tools/pages/index.template.html`: after changing `IDEAS.md` or the template, run `node tools/pages/build.mjs` and commit the result. Never edit `docs/index.html` by hand. Keep the ideas at twelve, or change the page and the build script together. `docs/wheel.html` only redirects there, so old links keep working.
- Record every change in `CHANGELOG.md`.
