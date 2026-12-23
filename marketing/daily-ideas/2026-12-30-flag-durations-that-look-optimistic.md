---
title: "Flag durations that look optimistic for the quantities"
slug: "flag-durations-that-look-optimistic"
summary: "Compare programme durations with the quantities, gangs and outputs behind them, and get a list of the activities to question before you commit."
roles: [planning-engineer]
task: "programme"
contractForms: []
tool: "claude"
timeByHandMins: 180
timeWithAiMins: 75
difficulty: "advanced"
riskIfWrong: "medium"
relatedWorkflow: ""
relatedPage: ""
sourceKind: "owen"
sourceUrl: ""
sourceLabel: ""
status: "approved"
---

## When to use it
Before a tender or contract programme goes out, or when a subcontractor sends you durations that feel short. It works out the daily output each duration relies on and compares it with the output you say is realistic. You need quantities, gang sizes and your own output rates for it to be worth doing.

## Prompt
You are an experienced UK construction planner checking a programme for a [SIZE AND TYPE OF PROJECT]. I want to find the activities where the duration looks too short for the quantity of work.

Below are:
1. The activity list, with ID, description, duration in working days, start and finish.
2. The quantity and unit for each activity.
3. The planned gang size and number of gangs, where known.
4. The output rates I want you to test against, with where each came from (past job records, subcontractor or estimator). Each rate is per [GANG PER DAY / PERSON PER DAY].

Working pattern: [DAYS PER WEEK, HOURS PER DAY, HOLIDAYS].

For each activity:
- Work out the output needed per working day: quantity divided by duration.
- Work out the duration my output rate would give, using the planned gangs. Show the sum.
- Give the difference in working days.
- Mark it as Looks short, Looks reasonable, Looks long or Can't check. Use a tolerance of [PERCENTAGE] either way.

Return:
- A table with columns: ID, Activity, Quantity, Gangs, Planned duration, Output needed per day, My output rate, Duration at my rate, Difference, Flag.
- The "Looks short" items, largest difference first, with one question to ask the trade or site team about each.
- A list of everything you couldn't check and what is missing.

Rules:
- Only use the quantities, gangs and output rates I give you. Do not use typical or industry rates. If one is missing, write "Not provided" and mark the activity Can't check.
- If units don't match, for example m2 against m3, flag it and do not convert by guessing.
- Do not change any durations or say an activity is critical. That is for me to decide.
- Use UK spelling.

Activity list:
[PASTE ACTIVITIES]

Quantities and gangs:
[PASTE QUANTITIES AND GANGS]

Output rates and their source:
[PASTE OUTPUT RATES]

## What it produced
A table with one row per activity, showing the output the programme relies on beside the output you gave, with the sum visible. Under it, a ranked list of the durations that look short with a question against each, and a separate list of activities it couldn't check because a quantity, gang size or rate was missing.

## What you still check
- Rework the sums on every flagged activity, and a few that weren't flagged. A mix-up between gang and person rates will throw the answer out.
- The quantities match the current drawings and cover the same work as the activity.
- The output rates suit this job. Access, height, weather, small areas and learning time all slow a gang down.
- Curing, drying, inspections and lead times. These don't get shorter because you add people.
- Whether the extra gangs would fit in the work area, and whether the trade can supply them.

## Steps
1. Export the activity list and add the quantity, unit and gang size to each line.
2. Add output rates from your own records, run the prompt and check the sums on the flagged items.
3. Take the questions to the trades and site team, then change the durations yourself and rerun the programme.
