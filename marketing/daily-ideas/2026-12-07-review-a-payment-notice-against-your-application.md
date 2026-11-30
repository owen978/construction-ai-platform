---
title: "Review a payment notice you've received against your application"
slug: "review-a-payment-notice-against-your-application"
metaTitle: "Review a payment notice against your application"
summary: "Line up a payment notice you've received against your own application and get a clear list of what was cut, the reason given and the queries to raise."
roles: [subcontractor, quantity-surveyor]
task: "payment-notices"
contractForms: [construction-act]
tool: "claude"
timeByHandMins: 90
timeWithAiMins: 35
difficulty: "intermediate"
riskIfWrong: "high"
relatedWorkflow: ""
relatedPage: ""
sourceKind: "owen"
sourceUrl: ""
sourceLabel: ""
status: "approved"
---

## When to use it
When a payment notice comes back from the main contractor or client and the figure is lower than you applied for. Under the Construction Act a payment notice has to state the sum the payer considers due and the basis on which it is calculated. This lines up their notice against your application line by line, so you can see what was cut, whether a reason was given and what to query. It also flags where the notice looks late or doesn't show its working, which can matter a great deal. It doesn't decide who is right or what you are owed. Money and notice dates are at stake, so advice is strongly recommended before you rely on any conclusion, especially where the gap is large.

## Prompt
You are an experienced UK commercial manager working for a specialist subcontractor. We have received a payment notice under a [SUBCONTRACT FORM, e.g. JCT DB Sub-Contract 2024] for a [SIZE AND TYPE OF PACKAGE]. The Construction Act (the Housing Grants, Construction and Regeneration Act 1996, as amended) applies.

Facts:
- Application number and date we submitted it: [NUMBER AND DATE]
- Due date for this payment: [DUE DATE]
- Date the payment notice was received, and how: [DATE AND METHOD]
- Final date for payment: [FINAL DATE]

Our application, line by line, with quantities, rates and amounts:
[PASTE APPLICATION]

Their payment notice, including any valuation or breakdown attached:
[PASTE PAYMENT NOTICE]

Compare them and give me:
- A table with columns: Item, Applied, Notified, Difference, Reason given in their notice (quote it, or write "None given"), and Type (quantity, rate, variation, materials on site, retention, contra charge, or other).
- A list of items in our application that are missing from their notice, and any items in their notice that are not in our application.
- An arithmetic check of both totals, including retention and any previous payments.
- A short note on whether the notice states a sum considered due and the basis of calculation, and whether it appears to have arrived within the dates I have given. Do not decide whether it is valid.
- A list of polite, specific queries to send back, one per disputed item.

Rules: use only the figures and dates I have given you. Do not calculate dates or figures from the contract yourself, and do not quote clause numbers you are not sure of. If something can't be reconciled from what I have given you, list it under "Gaps to check" instead of guessing. Use UK spelling. Add a final line: "Check the contract terms and take advice before relying on this."

## What it produced
A side-by-side table of every line with the applied and notified amounts, the difference, the reason quoted from the notice or marked as none given, and the type of cut. Under it sit the one-sided items, an arithmetic check of both totals, a short note on whether the notice shows a sum and its basis and on the dates, a set of specific queries ready to adapt, and a "Gaps to check" list. It ends with the reminder to check the contract.

## What you still check
- Every figure in the table matches your application and their notice, not just the tool's reading of the two.
- The due date, final date for payment and pay less deadline from your subcontract, and whether a pay less notice may still follow.
- Any cut marked "None given": raise it in writing straight away rather than waiting for the next application.
- Contra charges and retention against what the subcontract actually allows, and whether any notice they needed was given.
- Check the contract terms and take advice before relying on this, particularly before treating a notice as late or invalid.

## Steps
1. Put your application and their notice side by side, in the same order where you can, with the key dates written down.
2. Run the prompt in your company's approved AI tool, then work through the table and the "Gaps to check" list against your own records.
3. Send the queries in writing, note any dates that matter for a pay less notice, and take advice before you escalate.
