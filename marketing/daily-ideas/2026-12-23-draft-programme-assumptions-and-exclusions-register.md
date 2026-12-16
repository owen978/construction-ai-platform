---
title: "Draft the programme assumptions and exclusions register"
slug: "draft-programme-assumptions-and-exclusions-register"
summary: "Turn your planning notes and the programme into a clear register of what it assumes and what it leaves out, with the gaps listed for you to confirm."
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
When a tender programme, a first contract programme or a major revision is about to go out. Every programme rests on things the bar chart doesn't show: when access is given, working hours, how long approvals take, lead times, what the client and other parties do and when. Most of it sits in the planner's head or in scattered notes. If it isn't written down and issued with the programme, nobody can tell later what the dates were based on. This turns your notes into a tidy register you can review and attach. It organises what you give it. It doesn't decide what the programme should assume. That stays with the planner and the project team.

## Prompt
You are an experienced UK planning engineer helping me write the assumptions and exclusions register that goes out with a construction programme for a [SIZE AND TYPE OF PROJECT, e.g. two-storey steel frame school extension]. The programme is a [TENDER / CONTRACT / REVISED] programme, reference [PROGRAMME REF AND REVISION].

Below are my planning notes, the activity list or summary programme, and any relevant extracts from the tender or contract documents.

Do these four things:

1. Build an assumptions register as a table with columns: Ref, Category, Assumption, Source (my notes, the programme, or the document it came from), Activities affected, Who needs to confirm it, Status (Confirmed, To be confirmed). Use these categories and add others only if my notes need them:
- Start, access and possession dates
- Working hours, calendars and holidays
- Design information, approvals and review periods
- Procurement and lead times
- Client, third-party and statutory undertaker activities
- Sequence, phasing and logistics
- Productivity, resources and gang sizes
- Weather and seasonal allowances
- Testing, commissioning and handover
- Float and risk allowances

2. Build an exclusions register as a separate table with columns: Ref, What is not included in the programme, Source, Why it matters.

3. List the gaps. For each category above where my notes say nothing, write a question for me to answer. Do not fill the gap yourself.

4. List anything where my notes and the programme or documents appear to disagree, quoting both.

Rules:
- Only use assumptions, dates, durations and lead times that are in what I've given you. Do not invent any, and do not suggest typical figures.
- Write each assumption as one plain sentence that someone outside the planning team could check, with the date, period or quantity where I've given one.
- Do not comment on contract entitlement or who carries the risk.
- If anything I've pasted is cut off or unclear, say so before anything else.
- Use UK spelling and plain English.

My planning notes:
[PASTE NOTES]

Activity list or summary programme:
[PASTE EXPORT]

Tender or contract extracts (optional):
[PASTE EXTRACTS]

## What it produced
Two tables. The first lists each assumption by category, written as one checkable sentence, with where it came from, the activities it affects, who needs to confirm it and a status. The second lists what the programme leaves out and why that matters. Under them, a list of questions for the categories the notes didn't cover, and a short list of places where the notes and the programme or documents didn't match.

## What you still check
- Every assumption is one you actually made. Read each line against the programme and take out anything the tool has worded more firmly than your notes did.
- Dates, periods and lead times match the programme and the latest supplier and design team information, not an earlier version.
- The gap questions are answered by the right people before the register goes out. An empty category is a question, not an assumption.
- The register doesn't cut across the contract. Check review periods, access dates and working hours against the contract documents, and take advice if they differ.
- The register carries the same reference and revision as the programme it goes with.

## Steps
1. Gather your planning notes, the activity list and the relevant document extracts. Take out names and anything commercially sensitive first.
2. Run the prompt, answer the gap questions, and correct the tables with the programme open.
3. Review the register with the project team, then issue it with the programme under the same revision and update both together.
