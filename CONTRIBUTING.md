# Contributing

Thanks for helping. Watchkeeper is young, and real-world reports are the most useful thing you can give it.

## Telling us how it went

The easiest way: when a run ends, Watchkeeper offers to send feedback for you. Say yes. You can also type `/watchkeeper feedback` at any point, for example when something is stuck. It drafts a short note about Watchkeeper itself (version, how far it got, what was confusing), shows it to you first, and leaves your project's details out. It then files it as an issue here, or gives you a link that opens the issue already filled in for you to submit. Either way it's public, and it needs a free GitHub account.

Or open an issue yourself and pick the **Tried it** form. Remove anything private before you paste files from `.watchkeeper/`.

## Changing something yourself

You don't need write access. You work on your own copy (a fork) and send a pull request, and nothing changes here until it's reviewed and merged.

- Small text fixes: open the file on GitHub, click the pencil icon, and edit. GitHub makes the fork and the pull request for you.
- Anything bigger, with Claude Code: clone your fork, then ask Claude Code to make the change and open a pull request to `rudilabs/watchkeeper`. It needs the [GitHub CLI](https://cli.github.com/) (`gh`) installed and signed in.
- By hand: fork, clone your fork, `git switch -c <a-branch-name>`, commit, push, then open the pull request from your fork's page.

Before you send it:

1. Read [AGENTS.md](AGENTS.md) for the repo's rules.
2. If you changed the skill, an agent or a template, run an eval task before and after (see [evals/](evals/README.md)) and put the scorecards in the pull request. Doc and wording fixes don't need this.
3. Add a line to `CHANGELOG.md`.

Small, focused changes are easier to test and review than big ones.

## Good first contributions

- New eval tasks.
- Clearer wording in the docs, especially for beginners.
- Agent definitions for other AI coding tools.
- Testing the PowerShell scripts on more Windows setups, including PowerShell 7.
