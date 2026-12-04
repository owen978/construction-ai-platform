---
title: "Cross-check a take-off against the specification"
slug: "cross-check-a-take-off-against-the-specification"
summary: "Check your take-off against the spec before pricing: items specified but not measured, measured but not specified, and descriptions that don't match."
roles: [quantity-surveyor, estimator]
task: "takeoff"
contractForms: []
tool: "claude"
timeByHandMins: 120
timeWithAiMins: 45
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
When a take-off is done and before it goes into the pricing. The quantities can be spot on and still be wrong, because the item was measured as a standard block when the spec asks for a dense one, or a fire-rated board was missed. This is a second pair of eyes on descriptions and coverage, not on the measure itself.

## Prompt
You are an experienced UK quantity surveyor checking a take-off before it is priced. The project is a [SIZE AND TYPE OF PROJECT] and this take-off covers the [PACKAGE OR ELEMENT, e.g. internal partitions and ceilings]. It is measured broadly in line with [NRM 2 / OWN FORMAT].

Below are:
1. My take-off, line by line, with item descriptions, units and quantities.
2. The relevant specification clauses for this package.

Cross-check them and give me:
- A table with columns: Take-off item, Matching spec clause, Does the description match (Yes, Partly, No), What differs (material, grade, thickness, finish, fixing, performance such as fire or acoustic rating), and Question to resolve.
- A list headed "Specified but not measured": anything the spec requires that I can't find in the take-off, including accessories, fixings, sealants, trims, testing and protection.
- A list headed "Measured but not specified": take-off items with no spec clause behind them.
- A short list of spec clauses that are vague or contradictory and need a question to the design team.

Rules:
- Do not change or recalculate my quantities. This check is about descriptions and coverage only.
- Only refer to clauses that appear in what I've pasted. If you can't find a match, say so rather than guessing.
- Flag gaps instead of filling them. Use UK spelling and plain English.

My take-off:
[PASTE TAKE-OFF]

Specification clauses:
[PASTE SPEC CLAUSES]

## What it produced
A line-by-line table pairing each take-off item with the spec clause it relates to, a yes, partly or no on whether the descriptions match, and the specific difference where they don't. Under it, two gap lists (specified but not measured, and measured but not specified) and a short set of questions for the design team where the spec is unclear.

## What you still check
- Every "Specified but not measured" item against the drawings, because some will be covered by another package or by the preliminaries.
- That the spec you pasted is the current revision, and that drawings don't say something different from the spec.
- Performance requirements (fire, acoustic, thermal) with the design team, not just the tool's reading of the clause.
- Your quantities separately. This check doesn't test the measure.

## Steps
1. Export the take-off and copy out the spec clauses for that one package only. Use a work AI account, not a personal one, for project documents.
2. Run the prompt and work through anything marked Partly or No.
3. Update the take-off descriptions and send the open questions as a tender query or RFI before pricing.
