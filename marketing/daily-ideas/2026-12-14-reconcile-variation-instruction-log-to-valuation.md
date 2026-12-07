---
title: "Reconcile the variation instruction log to the valuation"
slug: "reconcile-variation-instruction-log-to-valuation"
summary: "Match every instruction in your variation log to this month's valuation, so nothing is missed, valued twice or paid before it's instructed."
roles: [quantity-surveyor]
task: "variations"
contractForms: [jct-db-2024, nec4-ecc]
tool: "claude"
timeByHandMins: 90
timeWithAiMins: 35
difficulty: "intermediate"
riskIfWrong: "medium"
relatedWorkflow: "write-variation-assessment"
relatedPage: ""
sourceKind: "owen"
sourceUrl: ""
sourceLabel: ""
status: "approved"
---

## When to use it
Each month before the valuation goes out, or before you sign off a subcontractor's account. On a busy job the instruction log and the valuation drift apart. An instruction gets issued but never valued, a variation gets valued twice under two references, or something gets paid that was only ever a request for a quote. This does the matching so you can spend your time on the ones that don't line up.

## Prompt
You are an experienced UK quantity surveyor checking variations on a [SIZE AND TYPE OF PROJECT] under [CONTRACT FORM, e.g. JCT Design and Build 2024 or NEC4 ECC Option A].

Below are two lists:
1. The variation instruction log: reference, date, description, who issued it, and status (instructed, quotation requested, agreed, disputed, withdrawn).
2. The variations section of this month's valuation: reference, description, amount this period and amount to date.

Reconcile them and give me:
- A table with columns: Log ref, Valuation ref, Description, Log status, Valued to date, Match (Matched, In log not valued, Valued not in log, Possible duplicate, Valued but not yet instructed).
- A short list of instructions in the log that have no value in the valuation, oldest first.
- A short list of valued items with no matching instruction, or with a status that says they shouldn't be valued yet.
- Any pairs that look like the same change under two references, with the reason you think so.
- Totals: variations valued to date, and the amount sitting against items that aren't matched.

Rules: only use the references, descriptions and amounts I give you. Do not estimate a value for anything unvalued. Where descriptions are too vague to match with confidence, say so instead of guessing. Use UK spelling.

Instruction log:
[PASTE LOG]

Valuation variations:
[PASTE VARIATIONS SECTION]

## What it produced
A single reconciliation table with one row per instruction or valued item and a match status against each. Under it, three short lists: instructions not yet valued, valued items with no instruction behind them, and possible duplicates with the reason given. It finishes with the totals for what's matched and what isn't, using only the figures pasted in.

## What you still check
- Every "possible duplicate" against the actual instructions and drawings. Two similar descriptions can be two genuine changes.
- That items marked as instructed really were instructed by someone with authority under the contract, not just discussed on site.
- How the contract treats quotations and unagreed variations before you value or remove anything.
- The arithmetic and totals against your valuation spreadsheet, not just the table.

## Steps
1. Export the instruction log and the valuation variations section, keeping the references as they are.
2. Run the prompt and work through the unmatched lists first, oldest instruction to newest.
3. Fix the log or the valuation, then note any open queries for the next commercial meeting.
