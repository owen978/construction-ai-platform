---
title: "Hours saved per week, role by role: estimate your own"
slug: "hours-saved-per-week-role-by-role"
summary: "Work out, role by role, which recurring tasks AI could help with and a cautious range of hours it might save, using only your own team's figures."
roles: [construction-director]
task: "business-case"
contractForms: []
tool: "any"
timeByHandMins: 120
timeWithAiMins: 45
difficulty: "beginner"
riskIfWrong: "low"
relatedWorkflow: ""
relatedPage: ""
sourceKind: "owen"
sourceUrl: ""
sourceLabel: ""
status: "approved"
---

## When to use it
When you're deciding whether AI is worth the time and money, and all you've got is other people's headline numbers. Those numbers aren't your business. This prompt helps you build your own estimate, role by role, from the recurring tasks your people actually do each week and the time they say those tasks take. It gives you a cautious starting point to test, not a promise. The best next step is to pick one task from the list and trial it properly.

## Prompt
You are helping a UK construction director estimate where AI could save time in their business. The business is a [SIZE AND TYPE OF BUSINESS, e.g. regional main contractor with around 60 staff].

For each role below I have listed the recurring tasks that person does, how often, and roughly how long each one takes now. These figures come from our own people.

[ROLE 1, e.g. Quantity surveyor (3 people)]
- [TASK, HOW OFTEN, TIME IT TAKES NOW, e.g. checking subcontractor applications, 6 a month, about 2 hours each]
[ROLE 2]
- [TASKS]
[ADD MORE ROLES AS NEEDED]

Give me:
1. A table per role with columns: Task, How often, Time now (per week), Could AI help (yes, partly, no), What AI would do, What a person still does, Cautious time with AI (per week), Confidence (low, medium, high).
2. A summary table: Role, Number of people, Time now per week, Cautious time with AI per week, Possible hours saved per week (as a low to high range).
3. The three tasks that look like the best place to start, with a short reason for each (how often it happens, how much checking it needs, how bad a mistake would be).
4. A list of the tasks where AI is a poor fit, and why.
5. A list of the gaps in my figures that I should measure before relying on this.

Rules:
- Only use the times and frequencies I have given you. Do not invent figures, benchmarks or percentages from other sources.
- The "time with AI" must include gathering the inputs and checking the output, not just the AI's part.
- Where you are unsure, give a wider range and lower confidence rather than a tidy number.
- Assume we use our company's approved AI account. Flag any task where confidential information would be involved.
- Use UK spelling and plain English.

## What it produced
A table for each role listing its recurring tasks, whether AI could help, what the person still does and a cautious with-AI time, then a summary table with a low to high range of possible hours saved per week by role. Under that, the three best tasks to trial first, the tasks that are a poor fit, and a list of the figures that need measuring before anyone relies on them.

## What you still check
- The starting figures are honest. Ask the people who do the work, not just their managers.
- The with-AI times include the checking. If they look too good, they probably are.
- Nothing here gets presented to the board or the bank as a saving until you've trialled at least one task and measured it.
- Tasks with high risk if wrong, like payment notices or contract notices, still need the same experienced review as before.

## Steps
1. Ask two or three people in each role to list their recurring weekly tasks and the time each one takes.
2. Run the prompt with those figures and read the confidence column before the totals.
3. Pick one of the top three tasks and run a fair two-week trial before you decide anything bigger.
