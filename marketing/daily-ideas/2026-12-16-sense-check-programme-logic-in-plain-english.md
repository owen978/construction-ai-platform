---
title: "Sense-check programme logic in plain English"
slug: "sense-check-programme-logic-in-plain-english"
summary: "Paste an activity list with its links and get the build sequence read back in plain English, with open ends and odd logic listed for you to check."
roles: [planning-engineer]
task: "programme"
contractForms: []
tool: "claude"
timeByHandMins: 120
timeWithAiMins: 50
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
Before a programme goes out for review, to the client or to the supply chain. After a few days in the planning software you stop seeing your own logic. A link gets dropped when an activity is split, a lag is left over from an earlier version, or a trade ends up starting before the thing it sits on. Having the sequence read back as plain sentences shows these up faster than staring at the bar chart. It is a second pair of eyes on the logic, not a replacement for the planner. Durations, the critical path and whether the programme can be built are still your call.

## Prompt
You are an experienced UK planning engineer reviewing a colleague's construction programme for a [SIZE AND TYPE OF PROJECT, e.g. four-storey concrete frame apartment block]. I want you to sense-check the logic, not rewrite the programme.

Below is an export from my planning software. Each row has: Activity ID, Activity name, Duration, Predecessors and Successors with link type (FS, SS, FF, SF) and any lag, plus any constraint dates and the calendar where shown.

Do these four things:

1. Read the sequence back to me in plain English, one short paragraph per stage or zone. Write it the way a site manager would say it, for example "The first floor slab is poured, then ten days later the props come out and the second floor columns start." Use only the links in my export.

2. Give me a table of logic queries with columns: Activity ID, Activity name, What looks wrong, Why it matters, Question for the planner. Look for:
- Activities with no predecessor or no successor, other than the start and finish milestones.
- Work that starts before something it physically depends on, based on the activity names.
- Unusual link types, long lags and negative lags, with a note of what the lag seems to be standing in for.
- Constraint dates that override the logic.
- Circular or duplicated links.
- Activities whose name covers more than one trade or zone, where the logic can't be checked.

3. List the things I'd expect on a job like this that have no activity or no link, such as procurement lead-ins, design approvals, inspections, curing or drying time, commissioning and client or third-party dates. Mark each one as "not in the export", not as an error.

4. List anything in the export you could not read or interpret.

Rules:
- Do not change durations, dates or links, and do not tell me the critical path or the completion date. You can't calculate those from this export.
- Do not invent activities, dates or lead times. Where you think something is missing, ask the question.
- If the export is cut off or columns are missing, say so before anything else.
- Use UK spelling and plain English.

Project notes (phasing, access, working hours, key dates):
[PASTE NOTES]

Programme export:
[PASTE EXPORT]

## What it produced
A plain English run through the build sequence, stage by stage, written from the links in the export. Under it, a table of logic queries against activity IDs with the reason each one matters and a question to answer. Then two short lists: items you'd expect on that type of job that aren't in the export, and anything in the export it couldn't read.

## What you still check
- Read the plain English sequence against how the job will actually be built. If a sentence sounds wrong, check that link in the software.
- Go through every query yourself. Some will be deliberate, such as a lag for curing or a constraint for an access date. Record the reason against the activity so the next reviewer can see it.
- Check the export was complete. A filtered view or a truncated paste gives a clean answer on half a programme.
- Run the software's own schedule checks for open ends, constraints and float. AI reads the names and links. It does not calculate the network.
- Any change to the programme goes through your normal review, and the contract route for submitting it if there is one.

## Steps
1. Export the activity list with IDs, durations, predecessors, successors, link types, lags and constraints. Take out names and anything commercially sensitive first.
2. Run the prompt, then read the sequence back and work through the query table with the programme open.
3. Fix or record each query in the planning software, reschedule, and review the result with the project team.
