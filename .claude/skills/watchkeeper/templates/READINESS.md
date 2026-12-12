# Readiness check

Date: <YYYY-MM-DD>

Can agents build, check and run this project without a person stepping in? Mark each line yes, no or unknown. "Needed by" says who is stuck if the answer is no.

| Area | Question | Answer | Command or note | Needed by |
|---|---|---|---|---|
| Build | Does one command install everything and build it? | | | Workers |
| Runtimes and tools | Is every language and tool the checks will use installed (for example `node`, `python`, `pwsh`, a test runner)? Check each with `which` or `where`, and note the version. | | | Workers, reviewer, tester |
| Tests | Does one command run the tests? | | | Reviewer |
| Lint and types | Can a linter or type checker run from the command line? | | | Reviewer |
| Running it | Does one command start it locally, or is there a safe way to trigger it (for a hosted workflow: a test trigger or webhook)? | | | Tester |
| Test data | Is there dummy data, or a safe way to make some, without touching real records? | | | Tester |
| Logs | Do logs go somewhere an agent can read? | | | Tester, debugging |
| Browser | For web pages: is a browser installed that agents may run headless? Find it with a command, or ask the user. | | | Tester |
| Docs | Does a `README`, `AGENTS.md` or `CLAUDE.md` explain the layout and conventions? | | | Workers |
| Secrets | Do credentials come from the environment or a secrets store, never from files agents edit? | | | Everyone |
| Version control | Is it a git repo with at least one commit and a clean working tree? | | | Workers, hand back |
| Permissions | Are safe defaults in place (no push, no merge, no reading `.env` files)? | | | Everyone |
| CI | Do checks run automatically on a branch or pull request? | | | Optional |

## What this means for the plan

- Checks the reviewer can run: <list>
- Checks the tester can run: <list>
- Blockers to raise with the user: <list, or "none">
- Commands the run will need that the settings don't allow yet: <list, or "none">
- Readiness tasks to do first: <list, or "none">
