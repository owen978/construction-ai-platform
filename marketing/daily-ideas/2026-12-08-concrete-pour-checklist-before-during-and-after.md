---
title: "Concrete pour checklist: before, during and after"
slug: "concrete-pour-checklist-before-during-and-after"
summary: "Turn the pour details, spec and method statement into one checklist for before, during and after a concrete pour, with gaps flagged before lorries arrive."
roles: [site-manager]
task: "quality"
contractForms: []
tool: "any"
timeByHandMins: 60
timeWithAiMins: 25
difficulty: "intermediate"
riskIfWrong: "medium"
relatedWorkflow: ""
relatedPage: ""
sourceKind: "owen"
sourceUrl: ""
sourceLabel: ""
status: "approved"
---

## When to use it
The day or two before any structural pour: a slab, a raft, a set of pad foundations or a run of walls. Most pour problems come from something nobody checked before the first lorry turned up, like a missing cast-in, a late cube tester or no frost protection on a cold night. This builds one checklist from the details you already have, so the morning of the pour is about doing, not remembering. The temporary works coordinator still owns the permit to load the formwork and falsework, and the engineer still signs off the reinforcement. AI only organises the checklist.

## Prompt
You are an assistant to a UK site manager planning a concrete pour on a [SIZE AND TYPE OF PROJECT, e.g. four-storey residential frame].

Below are the pour details, the relevant parts of the concrete specification and the method statement. Build a pour checklist in three parts: Before the pour, During the pour, After the pour.

For each item give: Check, Who does it (role, not name), When, Evidence to keep (e.g. signed permit, photo, delivery ticket, cube register), and Status (Done, To do, Not applicable).

Cover at least:
- Before: permit to load or pour from the temporary works coordinator, reinforcement inspection and cover, cast-ins, ducts and sleeves, concrete order (mix, volume, delivery rate, slump or consistence class), pump or skip position and access, exclusion zones, testing arrangements, weather forecast, cold weather or hot weather measures, labour, lighting and standby plant.
- During: checking each delivery ticket against the order, consistence and cube or test sampling, placing and compaction, construction joints, records of times and volumes, and what stops the pour.
- After: finishing, curing method and period, frost protection, striking times, cube results follow-up, and the pour record.

Then give me:
- A "Missing from my information" list of anything the checklist needs that I haven't given you.
- A short list of hold points where the pour must not go ahead until someone named by role signs off.

Rules:
- Only use the mix, volumes, times, curing periods and striking times in my information. Do not invent figures. Where a figure is missing, write "TBC from spec or engineer".
- Do not make temporary works or structural decisions. Mark them as decisions for the temporary works coordinator or the engineer.
- Use UK spelling and plain English.

Pour details (location, volume, date, start time):
[PASTE DETAILS]

Concrete specification extracts:
[PASTE SPEC]

Method statement or pour plan:
[PASTE METHOD STATEMENT]

Forecast for the pour day and the nights after:
[PASTE FORECAST]

## What it produced
A three-part checklist table (before, during and after), one row per check, each with the role responsible, timing, the evidence to keep and a status column. Under it, a list of missing information such as figures left as "TBC from spec or engineer", and a short list of hold points that must be signed off before the pour starts.

## What you still check
- The temporary works coordinator has issued the permit to load, and the engineer has signed off the reinforcement. The checklist records these, it doesn't replace them.
- Every mix, curing period and striking time matches the specification, not a figure the tool filled in.
- The cold weather measures suit the actual forecast for the nights after the pour, not just the pour day.
- The cube testing is booked and someone is named on the day to take samples and keep the register.

## Steps
1. Gather the pour details, spec extracts, method statement and forecast a day or two before the pour.
2. Run the prompt, then close every "TBC" and hold point with the right person.
3. Print the checklist for the pour, tick it off on the day and file it with the pour record.
