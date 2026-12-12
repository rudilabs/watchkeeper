# Contributing

Thanks for helping. Watchkeeper is young, and real-world reports are the most useful thing you can give it.

## Reporting a problem

Open an issue and pick the **Tried it** form, or write your own with:

- What you asked for (the idea prompt).
- What went wrong, and at which phase.
- The relevant files from `.watchkeeper/`: usually `STATUS.md`, `LOG.md`, and the brief, handoff or report involved. Remove anything private first.
- Your Claude Code version (`claude --version`) and operating system.

## Suggesting a change

1. Read [AGENTS.md](AGENTS.md) for the repo's rules.
2. Run an eval task before and after your change (see [evals/](evals/README.md)).
3. Open a pull request with the scorecards and a line in `CHANGELOG.md`.

Small, focused changes are easier to test and review than big ones.

## Good first contributions

- New eval tasks.
- Clearer wording in the docs, especially for beginners.
- Agent definitions for other AI coding tools.
- Testing the PowerShell scripts on more Windows setups, including PowerShell 7.
