# Standing orders

The captain's rules for this project. The orchestrator writes this file from the user's answers and keeps it current. Every brief copies the orders that apply.

## Who decides what

| Who | Decides |
|---|---|
| The user (the captain), always | The goal and the definition of done; contract changes; scope or cost changes over about 30%; merging, pushing and deploying; deleting data; production systems; spending money; messages to real people; credentials and access |
| The orchestrator (the watchkeeper), and logs it below | How the work is split and ordered; what goes in briefs; fix tasks inside the approved contract; answers to worker questions that the intake or this file already settle |
| Other agents, without asking | How to build inside their brief's scope |

## Standing orders

<Rules the user has set for this project, for example "dummy data only", "never touch production", "keep the existing folder layout".>

- Nothing is written outside the project folder. Scratch files go in `.watchkeeper/scratch/`.
- 

## Wake the captain if

Stop and put it under **Waiting on you** when any of these happen. The first five always apply; add the user's own below them.

- A decision from "Who decides what" belongs to the user.
- The drift checker returns `off_course`.
- A milestone fails its checks 3 times.
- Agent runs pass the estimate by about 30%, or the budget runs out.
- Nothing else can be worked on until the user answers.
- 

## Night orders

<Limits for the current unattended run only, written when the user starts one. They can narrow what the crew may do, never widen it. Replace them at the start of each unattended run.>

Date: 
Orders: 

## Decision log

| Date | Decision | Made by | Why | Affects |
|---|---|---|---|---|
| | | | | |
