---
title: "Write a scaffold inspection record"
slug: "write-a-scaffold-inspection-record"
summary: "Turn the competent person's inspection notes into a scaffold inspection record with every required detail in place and any gaps flagged, not guessed."
roles: [site-manager]
task: "inspections"
contractForms: []
tool: "any"
timeByHandMins: 20
timeWithAiMins: 10
difficulty: "beginner"
riskIfWrong: "high"
relatedWorkflow: ""
relatedPage: ""
sourceKind: "owen"
sourceUrl: ""
sourceLabel: ""
status: "approved"
---

## When to use it
Straight after a scaffold inspection, when the notes are a few lines in a notebook or a voice note and the record still needs writing up. Under the Work at Height Regulations 2005 a scaffold is inspected before first use, at least every seven days, and after anything that could have affected it, such as high winds or an alteration. The inspection must be done by a competent person, and that person owns every finding and the decision on whether the scaffold is safe to use. AI does not inspect anything and does not decide anything. It only formats what the competent person found into a clear record, and points out what is missing from the notes.

## Prompt
You are an assistant to a UK site manager. A competent person has just inspected a scaffold on a [SIZE AND TYPE OF PROJECT]. Below are their notes. Format them into a scaffold inspection record. Do not add, remove or soften any finding.

Set the record out with these headings:
- Inspection carried out for (company name and address)
- Location of the scaffold
- Description of the scaffold (type, lifts, any loading bays, towers or special features)
- Date and time of the inspection
- Reason for the inspection (before first use, seven-day inspection, after bad weather, after alteration or other)
- Matters found that could give rise to a risk to health or safety
- Action taken at the time
- Further action needed, by whom (role) and by when
- Status of the scaffold as stated by the inspector (safe to use, restricted or not to be used)
- Name and position of the person who made the inspection

Rules:
- Only use what is in the notes. Do not invent defects, actions, dates, times, names or a status.
- Where a heading has nothing in the notes, write "NOT IN NOTES" and add it to a list headed "Ask the inspector" under the record.
- If the inspector found no defects, record that in their words. Do not write "no defects" unless the notes say so.
- Keep the inspector's meaning exactly. Tidy spelling and grammar only.
- Use UK spelling and plain English.

Inspector's notes:
[PASTE NOTES OR VOICE NOTE TRANSCRIPT]

Scaffold details (location, reference or tag number, handover certificate reference if any):
[PASTE DETAILS]

## What it produced
A one-page record under the ten headings, in the inspector's own findings with the spelling tidied. Each defect sits on its own line with the action taken and any further action against a role and a date. Under the record, an "Ask the inspector" list of every heading the notes did not cover, such as a missing time or a status that was never stated.

## What you still check
- The competent person who did the inspection reads the record, confirms it says what they found and signs it. It is their record, not the tool's.
- Every "NOT IN NOTES" gap is closed by the inspector, not filled in from memory by someone else.
- The status matches the scaffold tag on site, and any scaffold marked not to be used is physically closed off.
- The record is finished the same shift, a copy goes to the person the inspection was for within 24 hours, and it is kept on site until the work is complete.
- Your company's own inspection form or register is still filled in if your procedures require it.

## Steps
1. The competent person inspects the scaffold and makes notes or a voice note as they go.
2. Run the prompt with the notes and close every "Ask the inspector" gap with them.
3. Have the inspector check and sign the record, then file it in the scaffold register and act on any defects.
