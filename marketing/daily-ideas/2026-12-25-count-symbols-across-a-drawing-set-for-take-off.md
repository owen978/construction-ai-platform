---
title: "Count symbols across a drawing set for take-off"
slug: "count-symbols-across-a-drawing-set-for-take-off"
summary: "Count repeated symbols across a drawing set in Bluebeam Revu, then use AI to check the export for double counts and gaps against the schedule."
roles: [estimator]
task: "takeoff"
contractForms: []
tool: "bluebeam"
timeByHandMins: 120
timeWithAiMins: 60
difficulty: "intermediate"
riskIfWrong: "medium"
relatedWorkflow: ""
relatedPage: "/ai-tools/bluebeam-revu"
sourceKind: "owen"
sourceUrl: ""
sourceLabel: ""
status: "approved"
---

## When to use it
When a take-off is mostly counting: light fittings, sockets, sprinkler heads, doors, sanitaryware, access panels. Bluebeam Revu can search a drawing set for a symbol and turn each match into a count markup, which is far quicker than clicking every one. The risk moves from missing a symbol to trusting a total you haven't checked. Symbols get counted twice where sheets overlap, legends and detail sheets get picked up, and rotated or scaled symbols get missed. This idea uses Revu for the counting and an AI assistant to check the exported counts against the drawing register and the schedule before the numbers go into your estimate.

## Prompt
You are an experienced UK construction estimator checking a symbol count take-off before it goes into an estimate. Items are enumerated (nr) in line with NRM2 unless I say otherwise.

I will give you three things:
1. The count export from my drawing software: one row per count markup or per group, with the symbol or item name, the sheet number and the quantity.
2. The drawing register for the set I counted: sheet number, title, revision and scale.
3. The design schedule for these items where one exists (for example a luminaire, door or sanitaryware schedule), with item references and any quantities it states.

Return:
- A summary table with columns: Item or symbol, Count by sheet, Total, Schedule quantity (if given), Difference, Notes.
- A list headed "Sheets not counted": sheets in the register with no counts against them, so I can confirm each one really has none.
- A list headed "Possible double counts": items counted on sheets that look like they cover the same area, such as overall plans and part plans, enlarged layouts, or the same level at two scales. Go by the sheet titles and say why you flagged each one.
- A list headed "Counts on non-plan sheets": any counts on legends, key sheets, schematics, details or elevations.
- A list headed "Schedule mismatches": items in the schedule with no count, and counted items that aren't in the schedule.

Rules:
- Only use the figures and sheet details I give you. Do not estimate or fill in a quantity.
- Do not decide which figure is right. Flag the difference and say what I should look at on the drawings.
- If a sheet in the export isn't in the register, or a revision doesn't match, list it under "Gaps to fill".
- Show the arithmetic for each total so I can check it. Use UK spelling.

Count export:
[PASTE COUNT EXPORT]

Drawing register:
[PASTE DRAWING REGISTER]

Schedule:
[PASTE SCHEDULE, OR WRITE "NONE"]

## What it produced
A summary table with one row per symbol showing the count on each sheet, the total and the difference against the schedule where one was given. Under it, four short lists: sheets with no counts, possible double counts with the reason each was flagged, counts sitting on legends or detail sheets, and mismatches against the schedule. Anything it couldn't tie back to the register sits in a "Gaps to fill" list.

## What you still check
- A full manual count of one or two sheets against the software's count, including a busy one. If they don't agree, find out why before you trust the rest.
- Every flagged double count on the drawings themselves. The AI only sees sheet titles, not the plans.
- Rotated, mirrored, scaled or overlapping symbols, and anything drawn differently on one consultant's sheets. Search tools miss these.
- You counted the current revisions, and the set is complete against the register.
- Differences against the schedule are raised as a tender query, not quietly adjusted.

## Steps
1. In Bluebeam Revu, search the set for each symbol, apply count markups to the matches, and export the Markups List as a CSV.
2. Run the prompt with the export, the drawing register and the schedule in your company's approved AI tool.
3. Work through each list on the drawings, correct the counts in Revu, then carry the checked totals into your take-off.
