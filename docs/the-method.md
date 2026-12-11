# The method on one page

Watchkeeper is one way to run this method with AI agents in Claude Code. The method itself doesn't need Watchkeeper, or any particular tool. You can use it with other AI tools, with a contractor, with your own team, or on your own. It works best when the result is something you can check: a working app, an automation that runs, a document that covers a list of points.

## The steps

1. Write down where you're going. The goal in your own words, what "done" looks like, and what is out of scope. One page is plenty.
2. Write your standing orders. What helpers may decide on their own, what always comes back to you, and when they should stop and call you.
3. Define done before anyone starts. A short list of checks. Each one is something a person could see or measure, with the proof you'll accept, for example "the report has a total for each site" or "running the export makes a file with these columns".
4. Plan in small pieces. Split the work into tasks one helper can finish in one go. Group them into milestones: points where you stop and check.
5. Give every task a written brief. Write it for a capable stranger: the goal, what they need to know, what they may change, the checks that apply, and when to stop and report back.
6. Whoever builds doesn't check. Someone else checks the work against the list, and every pass comes with proof. The checker reports problems and doesn't fix them.
7. Check for drift at every milestone. Is this still the work you asked for? Has anything extra crept in? Were any of your rules broken, or any of your decisions made by someone else?
8. Keep a log and a one-page status. Anyone should be able to see where things are, and what's waiting on you, without asking.
9. Hand back with evidence. You see what was done and the proof for each check. You decide what happens next.
10. Learn one or two rules. After each project, write down what went wrong and the rule that would have prevented it. Use the rules next time.

## Why it works

Projects often go wrong through drift rather than one big mistake: small, reasonable choices add up until the result isn't what anyone wanted. Each step above makes drift visible early, while it's cheap to fix. Writing things down means nothing depends on anyone's memory, human or AI. Separating building from checking means nobody marks their own homework.

## The same steps in different settings

| Setting | Who builds | Who checks | Where the files live |
|---|---|---|---|
| Watchkeeper in Claude Code | Worker agents | Reviewer, tester and drift checker agents | `.watchkeeper/` in your project |
| Another AI tool | One chat or agent per task, each given its brief | A separate chat or agent given only the checks | A shared folder or document |
| A contractor or your team | The person given the brief | Someone who didn't do the work | Wherever your team already keeps documents |
| On your own | You | You, the next day, with the checklist | A notebook or one document |

## Start small

You don't need every step on day one. Writing down what "done" looks like before you start (step 3), and checking against it at the end (step 9), already catches most problems. Add the other steps as projects get bigger or as you hand more work to others.

The templates in [`.claude/skills/watchkeeper/templates/`](../.claude/skills/watchkeeper/templates/) work as fill-in-the-blanks forms for any of these settings.
