# Projects with private data

Use this guide when the project touches anything you wouldn't post publicly: bank exports, customer records, health information, staff details.

The rule is simple. Agents never see the real data. They build and check against made-up data in the same format, and you run the checks that need the real thing.

## Before the plan

1. Make it a standing order. During intake, say "dummy data only for agents", and it goes into `STANDING-ORDERS.md`.
2. Keep the real data out of git. Put it in folders listed in `.gitignore`, for example `data/` or `exports/`.
3. Stop agents reading it. Add a deny rule for each of those folders to `.claude/settings.json`, beside the ones from the [safe settings](../../extras/settings/project-settings.json):

   ```json
   "deny": [
     "Read(./data/**)",
     "Read(./exports/**)"
   ]
   ```

## Make test data the first task

Ask for a test data task (often called fixtures) to run before anything else. It makes:

- Made-up files in the real format: the same columns, date format, header or no header, and quirks. Look at a real file yourself and describe its format in the task. Don't hand the file over.
- Values that are obviously fake. For example, every description starts with `TEST`, and there are no real names or account numbers.
- The awkward cases later checks will need: duplicates, refunds, a date that could be read two ways.
- A check script that fails if a real file is saved there by mistake.

Every later task builds and tests against these files.

## Checks that need the real data

Some checks only mean something on real data, such as "the totals match the statement". Keep them in the contract. In "How it is checked", write that agents use the test data and you run the real check. When you've run it, tell the orchestrator the result so it's recorded with the date.

## Keep private details out of the repo

The plan, log and status files get committed, so:

- Your own tasks and open questions go in by task number and a short title. Keep names, amounts and dates in your own notes.
- Add a check that every task claims: a scan of the repo for real data, such as names you list and digit runs that look like account or card numbers.
- Look before your first push. Once something private is pushed, taking it out means rewriting the branch's history and force pushing. That's fiddly, and it can't recall copies other people have already pulled.

## Moving an existing plan in

If the project already has a plan somewhere else (notes, a chat project, a document):

1. Start Watchkeeper and give it the plan, the decisions made so far and any definition of done. Keep the existing task numbers.
2. Before you retire the old copy, compare the two and list anything that didn't come across: tasks, decisions, rules, checks. Add them.
3. Watch for old task numbers that clash with new ones. Give the old one a new number and note what it used to be.
4. Then replace the old plan with a pointer to the repo. Anything private stays where it was.
