---
title: "Prepare a lift plan briefing with the appointed person"
slug: "prepare-a-lift-plan-briefing"
summary: "Turn an approved lift plan into a short, clear briefing for the lifting team, with gaps listed for the appointed person to settle before the lift starts."
roles: [site-manager]
task: "lifting"
contractForms: []
tool: "claude"
timeByHandMins: 60
timeWithAiMins: 30
difficulty: "advanced"
riskIfWrong: "high"
relatedWorkflow: ""
relatedPage: ""
sourceKind: "owen"
sourceUrl: ""
sourceLabel: ""
status: "approved"
---

## When to use it
Once the appointed person has finished and approved the lift plan, and you need to brief the people doing the lift. The appointed person owns the lift plan and every decision in it. AI only drafts the briefing from what the plan already says. Don't use it to plan a lift, choose a crane, work out a load or radius, or change a lifting method.

## Prompt
You are helping a UK site manager draft a briefing from a lift plan that the appointed person has already approved. The appointed person owns the plan and will check this briefing before anyone uses it. You are organising their information, not planning the lift.

Lift: [WHAT IS BEING LIFTED, FROM WHERE TO WHERE]
Date and time: [DATE AND TIME]
Lift plan reference and revision: [REFERENCE AND REVISION]
People being briefed: [ROLES, e.g. crane supervisor, crane operator, slinger/signaller]

Using only the lift plan and method statement below, write:
1. A briefing of no more than one page, in short sentences that can be read aloud. Cover the lift and its sequence, who does what, the crane and its set-up position, the load and lifting accessories, the exclusion zone, how signals will be given, the weather limits, and what to do if something changes.
2. A "Stop the lift if" list, using only the limits and conditions stated in the plan.
3. Five questions to ask the team to check they have understood.
4. A table headed "For the appointed person" with columns: Gap or conflict, Where it appears, Question to answer.

Rules:
- Copy every weight, radius, capacity, wind limit and distance exactly as written, with its unit and the page or section it came from.
- Do not calculate, round, convert or estimate any figure.
- If something is missing, unclear or different in two places, write "NOT CONFIRMED" in the briefing and add it to the table. Never fill the gap.
- Do not say the lift is safe, compliant or ready to go ahead.
- Use plain UK English.
- End with: "Draft only. Not to be used until checked and approved by the appointed person."

Lift plan and method statement:
[PASTE THE APPROVED TEXT, WITH PERSONAL DETAILS REMOVED]

## What it produced
A one-page briefing in the order the lift happens, a separate list of the plan's own stop conditions, and five questions for the team. Every figure shows where it came from in the plan. Below that is a table of gaps and conflicts for the appointed person to answer, and the line saying the briefing is a draft until they approve it.

## What you still check
- The appointed person has read the briefing against the current revision of the lift plan, answered every gap and approved it for use.
- Every weight, radius, capacity, wind limit and distance matches the plan exactly. Check these against the original document, including any drawings or tables the AI may have misread.
- The crane, accessories, ground conditions, access and surroundings on the day match the plan. If anything has changed, stop and go back to the appointed person.
- The people named for each role are the ones on site, and they are trained, competent and clear about who is supervising the lift.
- Everyone involved has been briefed in person, has understood it and knows they can stop the lift.

## Steps
1. Get the approved lift plan from the appointed person and confirm you have the latest revision.
2. Run the prompt in an AI account your company has approved, then take the draft and the gap table to the appointed person.
3. Once they have approved it, have the briefing delivered at the lift location, ask the five questions and record who attended.
