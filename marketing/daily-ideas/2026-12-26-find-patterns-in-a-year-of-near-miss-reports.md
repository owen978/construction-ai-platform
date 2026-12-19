---
title: "Find patterns in a year of near-miss reports"
slug: "find-patterns-in-a-year-of-near-miss-reports"
summary: "Give AI a year of near-miss reports and get the recurring themes by activity, location, trade and time, so you can see where to focus next year."
roles: [health-and-safety-manager]
task: "incidents"
contractForms: []
tool: "claude"
timeByHandMins: 240
timeWithAiMins: 90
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
At the end of the year, or before an annual safety review, when you have a log full of near-miss reports that were each closed out one at a time but never read as a set. One report tells you what happened that day. A year of them can show you the same thing happening on different sites, in different words. Take names and personal details out of the export first, and use the AI tool your company has approved for this kind of record.

## Prompt
You are an experienced UK construction health and safety manager helping me review a year of near-miss reports for a [TYPE AND SIZE OF CONTRACTOR]. The reports cover [NUMBER] sites from [START DATE] to [END DATE]. Names and personal details have been removed.

Read every report below and give me:
1. A table of recurring themes with columns: Theme, Number of reports, Report references, Typical activity, Typical location or work area, Trades involved, and Time pattern (day of week, time of day, month or stage of the job, where the reports say).
2. For each of the top five themes, a short plain-English description of what keeps happening, using only what the reports say.
3. A list of reports that could have led to serious harm, with the reference and one line on why. Note where a report might relate to work at height, lifting operations, plant and people, excavations, temporary works or live services.
4. Themes where the close-out action recorded was the same each time and the near miss still came back.
5. Gaps in the data: reports with no location, no activity, no trade or no close-out, and any site or month with unusually few reports.
6. Five questions I should take to the site teams to test whether these patterns are real.

Rules: count only what is in the reports. Give report references for every theme so I can check them. Do not guess at causes, do not invent figures and do not rank sites or trades as safe or unsafe. Where a report is too vague to classify, put it in a separate "Unclear" list. Say plainly if there are too few reports to call something a pattern. Use UK spelling.

Near-miss reports:
[PASTE REPORTS OR EXPORT, ONE PER ROW WITH REFERENCE, DATE, SITE, AND DESCRIPTION]

## What it produced
A themes table with a count and the report references against each theme, short descriptions of the five most common ones, a list of the reports with the potential for serious harm, a note of repeat close-out actions that did not stop the near miss coming back, a list of data gaps and unclear reports, and five questions to put to the site teams.

## What you still check
- The counts. Open a sample of the report references under each theme and confirm they belong there and nothing has been counted twice.
- Low numbers do not mean low risk. A quiet site or trade may simply not be reporting, so compare the pattern with what you know of each site.
- The serious potential list against your own judgement and your reporting duties. Deciding what needs investigating or reporting is yours, not the tool's.
- That no names or personal details went in, and that nothing in the output could identify a person.
- The themes with the site teams before anything goes in a board report or changes a procedure.

## Steps
1. Export the year's near-miss log, strip out names and personal details, and keep the reference, date, site and description.
2. Run the prompt, then check a sample of references under each theme against the original reports.
3. Take the top themes and the five questions to the site teams, then set next year's focus areas from what they confirm.
