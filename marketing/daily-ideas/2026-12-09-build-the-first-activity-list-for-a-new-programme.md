---
title: "Build the first activity list for a new programme"
slug: "build-the-first-activity-list-for-a-new-programme"
summary: "Turn the scope, drawings list and key dates into a first activity list for a new programme, grouped by stage, with gaps and assumptions flagged for you."
roles: [planning-engineer]
task: "programme"
contractForms: []
tool: "claude"
timeByHandMins: 180
timeWithAiMins: 75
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
At the start of a new job or a tender programme, before you open the planning software. The blank page is the slow part. You know the job, but listing every activity in a sensible order from the scope, the drawings and the trade packages takes hours. This gives you a structured first list to argue with. Durations, logic and the critical path are still your call. AI only drafts the list and points out what it couldn't work out.

## Prompt
You are an experienced UK planning engineer working for a main contractor. I'm building the first programme for a [SIZE AND TYPE OF PROJECT, e.g. three-storey steel frame office with external works].

Below are the scope of works, the drawing and package list, the key dates and any constraints I know about. Build a first-pass activity list I can take into my planning software.

Group the activities using this structure: Pre-construction (design, approvals, procurement and lead-in items), Enabling and groundworks, Substructure, Frame, Envelope, Fit-out and services by floor or zone, External works, Testing, commissioning and handover.

For each activity give: Ref, Activity (verb first, e.g. "Install first floor partitions"), Zone or level, Trade or package, Likely predecessor (by Ref), and Notes.

Then give me:
- A "Long lead items" list of anything in my information that needs ordering early, with the activity it holds up.
- A "Missing from my information" list of anything the programme needs that I haven't given you, such as a package with no scope or a zone with no drawings.
- A list of the assumptions you made about sequence or zoning, so I can check each one.

Rules:
- Do not give durations or dates unless they are in my information. Leave the duration column out.
- Only include activities that follow from the scope, drawings and packages I've given you. Where you think something is missing, put it in the missing list, not the activity list.
- Keep CDM 2015 duties, temporary works and design responsibility as notes for me to confirm, not decisions.
- Use UK spelling and plain English.

Scope of works:
[PASTE SCOPE]

Drawing and package list:
[PASTE LIST]

Key dates (start, sectional completion, completion, any access dates):
[PASTE DATES]

Known constraints (site access, neighbours, working hours, phasing, utilities):
[PASTE CONSTRAINTS]

## What it produced
A grouped activity table, one row per activity, with a reference, zone or level, trade, a suggested predecessor and notes, ready to paste into a spreadsheet or import into the planning software. Under it, three short lists: long lead items and what they hold up, information missing from the pack, and the sequencing assumptions it made.

## What you still check
- Every activity has come from the scope and drawings, and nothing obvious is missing for the trades on this job.
- The suggested logic is a starting point. Check every link against how the job will actually be built, including cranage, access and phasing.
- Long lead items match real lead times from suppliers and subcontractors, not a guess.
- Temporary works, design responsibility and CDM 2015 duties are picked up by the right people, not left in a notes column.

## Steps
1. Gather the scope, drawing and package list, key dates and constraints in one place.
2. Run the prompt, then work through the missing list and assumptions before anything goes into the software.
3. Import the list, add your own durations and logic, and review it with the project team.
