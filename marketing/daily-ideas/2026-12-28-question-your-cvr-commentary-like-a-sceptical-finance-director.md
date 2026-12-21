---
title: "Question your CVR commentary like a sceptical finance director"
slug: "question-your-cvr-commentary-like-a-sceptical-finance-director"
metaTitle: "Test your CVR commentary like a sceptical finance director"
summary: "Have AI read your draft CVR commentary as a sceptical finance director would and list the hard questions, soft wording and unsupported figures."
roles: [commercial-manager]
task: "cvr"
contractForms: []
tool: "claude"
timeByHandMins: 60
timeWithAiMins: 25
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
The day before the commercial review, once the CVR commentary is written and you think it's finished. By then you know the job too well to see where the wording goes soft. A finance director doesn't know the job. They read the words, compare them with last month, and ask about cash, unagreed value and anything that sounds hopeful. This gets those questions asked in private first. A CVR is commercially sensitive, so only use an AI tool your company has approved for it.

## Prompt
You are an experienced finance director at a UK contractor. You are not a quantity surveyor, but you have sat through years of commercial reviews and you are hard to reassure. You care about margin that will hold, cash, and whether this month's story matches last month's.

Below is my draft cost value reconciliation (CVR) commentary for a [SIZE AND TYPE OF PROJECT] at [STAGE, e.g. month 9 of 16], the summary figures it refers to, and last month's commentary.

Read it as you would before a review meeting and give me:
1. The ten questions you would ask, in order of how much each one worries you, with a line on why.
2. Soft wording: any phrase that sounds reassuring but has no figure, date or evidence behind it (for example "expected to recover", "under discussion" or "broadly in line"). Quote it and say what you would need to see.
3. Unagreed value: every place the commentary relies on variations, claims or other value the client has not confirmed. Say whether the commentary makes that clear or hides it.
4. Changes in story: anything that reads differently from last month with no explanation, including risks or recoveries that have gone quiet.
5. Cash: where the commentary talks about value but says nothing about when it will be certified or paid.
6. Figures that don't match between the commentary and the summary figures I pasted.

Rules:
- Work only from what I have pasted. Do not invent figures, reasons or events, and do not calculate a new forecast.
- If you can't judge a point without more information, say what is missing instead of guessing.
- Do not rewrite the commentary. Ask the questions and leave the answers to me.
- Be direct and professional. Use UK spelling and plain English.

Summary figures:
[PASTE FIGURES]

Last month's commentary:
[PASTE LAST MONTH'S COMMENTARY]

Draft commentary:
[PASTE DRAFT COMMENTARY]

## What it produced
A ranked list of the questions a finance director is likely to ask, each with a short reason. A table of quoted soft phrases next to the evidence that would back them up. A list of the places the margin leans on unagreed value, marked as clear or unclear in the wording. Short notes on where the story has shifted since last month, where cash timing is missing, and where a figure in the text doesn't match the summary. Points it couldn't judge are listed as missing information, not filled in.

## What you still check
- Every figure it queries against the CVR itself. The tool can misread a pasted table, especially negatives and brackets.
- Which questions matter. It doesn't know your director or your company's rules on recognising value, so pick the ones that fit.
- Your answers are the real position. Don't soften a weak answer to get through the meeting.
- Accruals, cost to complete and the value taken on unagreed items are your judgement, not the tool's.

## Steps
1. In your company's approved AI tool, paste the summary figures, last month's commentary and this month's draft.
2. Work down the questions. Answer each one in the commentary or have the answer ready, with the evidence.
3. Replace the soft wording with figures and dates, check the numbers back to the CVR, then issue it.
