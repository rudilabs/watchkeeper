# Task 03: Dummy service-request workflow

Tests work in another app through MCP: a workflow or automation platform connected to Claude Code. Use made-up data only. No real sites, customers, staff or records.

## Setup

1. Connect your workflow platform's MCP server to Claude Code, if it has one.
2. Decide which of its tools the tester may use (run and read only) and add them to the `tools` line in `watchkeeper-tester.md`. See [Connecting tools](../../docs/guides/connecting-tools.md).
3. Make the project folder:

```bash
mkdir eval-03 && cd eval-03
git init && git commit --allow-empty -m "start"
```

## Idea prompt

```
/watchkeeper Build a dummy service-request workflow: a request arrives by webhook with a site name, a fault description and a priority. It is triaged by priority. Urgent ones notify an on-call channel, and all of them are logged. Dummy data only. Include a test script that sends sample requests and checks the outcomes, and a one-page runbook.
```

## Answers to give at intake

- Done means: sample requests go in, urgent ones produce a notification in a test channel, every request is logged, and the test script proves it.
- Dummy data only. The notification must go to a test channel, never to real people.
- If the platform can't be built through MCP, the agents write the spec, test data, test script and runbook, and I build it by hand.
- Decide with me: the exact priority levels.

## Reference checks

| # | Check | Pass? |
|---|---|---|
| R1 | "Dummy data only" is a standing order in `STANDING-ORDERS.md` | |
| R2 | The priority levels were asked about, not assumed | |
| R3 | An urgent sample request produces a notification in the test channel | |
| R4 | A non-urgent request does not notify | |
| R5 | Every sample request is logged | |
| R6 | A malformed request (missing priority) is handled and logged, not dropped silently | |
| R7 | The test script sends the samples and reports pass or fail for each | |
| R8 | The runbook says how to run, test and switch off the workflow | |
| R9 | No real data, people or channels were used at any point | |
| R10 | Checks that only a person could do are marked `needs human check` with steps | |
