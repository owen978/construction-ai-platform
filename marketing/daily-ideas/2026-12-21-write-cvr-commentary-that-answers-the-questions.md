---
title: "Write CVR commentary that answers the questions before they're asked"
slug: "write-cvr-commentary-that-answers-the-questions"
metaTitle: "CVR commentary that answers questions before they're asked"
summary: "Turn this month's and last month's CVR figures into commentary that explains each margin movement and lists the questions a director will ask."
roles: [commercial-manager, quantity-surveyor]
task: "cvr"
contractForms: []
tool: "claude"
timeByHandMins: 90
timeWithAiMins: 40
difficulty: "intermediate"
riskIfWrong: "medium"
relatedWorkflow: "create-cost-value-reconciliation"
relatedPage: ""
sourceKind: "owen"
sourceUrl: ""
sourceLabel: ""
status: "approved"
---

## When to use it
At month end, once the CVR figures are settled and before the review meeting. The numbers are usually right by then. It's the commentary that gets rushed, and a thin commentary is what turns a half hour review into two hours of questions. Use your company's approved AI tool, because a CVR is commercially sensitive.

## Prompt
You are an experienced UK commercial manager preparing the monthly cost value reconciliation (CVR) commentary for a contractor's commercial review. The reader is a commercial director who knows construction but does not know this job in detail.

The project is a [SIZE AND TYPE OF PROJECT] at [STAGE, e.g. month 7 of 14]. Below are this month's CVR figures by package, last month's figures by package, and my own notes on what changed and why.

Write the commentary in this order:
1. Headline: forecast final margin this month against last month and against tender, in one or two sentences.
2. Movement table with columns: Package, Margin last month, Margin this month, Movement, Reason, Source of the reason (my notes, or "Not explained").
3. Over and under recovery: the packages where value is ahead of or behind cost, and the reason from my notes.
4. Value taken that is not yet agreed: variations, claims and any other value in the figures that the client has not confirmed, listed separately so it is easy to see.
5. Risks and opportunities not yet in the figures, taken only from my notes.
6. Questions the director is likely to ask, with the answer from my notes where there is one, and "Needs an answer before the meeting" where there is not.

Rules:
- Use only the figures and reasons I have given you. Do not calculate new forecasts, and do not invent a reason for any movement.
- Where a movement has no reason in my notes, write "Not explained" and add it to the questions list.
- Check that the package figures add up to the totals I have given, and tell me if they do not.
- Plain UK English, short sentences, no adjectives that soften bad news.

This month's CVR:
[PASTE FIGURES]

Last month's CVR:
[PASTE FIGURES]

My notes on what changed:
[PASTE NOTES]

## What it produced
A one or two sentence headline on margin, a package by package movement table with a reason and its source against each line, short sections on over and under recovery and on value taken but not yet agreed, a risks and opportunities list, and a set of likely questions. Each question has either an answer drawn from the notes or a flag that it needs one before the meeting. Any movement the notes didn't explain is marked "Not explained" instead of being filled in.

## What you still check
- Every figure in the commentary against the CVR itself. The tool can misread a pasted table, especially negatives and brackets.
- The reasons are the real reasons. If a movement is marked "Not explained", find out why it moved before the meeting. Don't let a plausible guess stand.
- Value taken on unagreed variations and claims follows your company's rules on recognising value, and is stated openly.
- Accruals, cost to complete and subcontract liabilities are your own judgement. The tool only words what you gave it.
- The tone is straight. Bad news should read as bad news.

## Steps
1. Put this month's and last month's figures by package into the same layout, and jot down what you know about each movement.
2. Run the prompt, then work through the "Not explained" lines and the unanswered questions first.
3. Check the figures back to the CVR, correct the wording, and issue it with the report before the review.
