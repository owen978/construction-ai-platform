---
title: "Adjudication referral summary (not legal advice)"
slug: "adjudication-referral-summary"
summary: "Turn your chronology and key documents into a short, neutral summary of the dispute for your adviser to build a referral from. It is not legal advice."
roles: [contracts-manager]
task: "adjudication"
contractForms: []
tool: "claude"
timeByHandMins: 240
timeWithAiMins: 90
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
When you have decided, or are close to deciding, to refer a dispute to adjudication and you need to brief a solicitor or claims consultant. The first thing they will ask for is a clear account of what the dispute is, what you want decided and which documents support it. Writing that from scratch takes hours, and a muddled brief costs you adviser time you pay for. This prompt organises what you already have into a short summary they can work from. It does not write the referral notice, and it can't tell you whether your case is good, whether the dispute has crystallised or whether your notices were valid. This is a high risk document, so advice is strongly recommended before you serve anything. It works best once you have a checked chronology.

## Prompt
You are an experienced UK construction contracts manager helping me prepare an internal summary of a dispute, so that my solicitor or claims consultant can draft an adjudication referral. This is a briefing document, not legal advice and not the referral itself.

The contract is a [CONTRACT FORM AND YEAR, WITH ANY AMENDMENTS YOU KNOW OF]. Our role is [MAIN CONTRACTOR / SUBCONTRACTOR AND TRADE] on a [SIZE AND TYPE OF PROJECT, NO NAMES]. The other party is [THEIR ROLE, NO NAMES].

The dispute is about: [TWO OR THREE SENTENCES, e.g. the value of the final account, an extension of time, a pay less notice].
What we want the adjudicator to decide: [e.g. a sum to be paid, an extension of time, that a notice was invalid].

Below is our chronology and the key documents, each with its reference:
[PASTE THE CHECKED CHRONOLOGY AND THE KEY DOCUMENTS, EACH LABELLED e.g. DOC 01, DOC 02]

Write a summary with these headed sections:
1. The parties and the contract: who is who, the form of contract and the dates shown in the documents.
2. The dispute in one paragraph: neutral, factual, no argument.
3. What we are asking for: each item as a separate line, with the amount or period only where the documents state it.
4. Key facts in date order: one line each, with the document reference.
5. Our position and their position: a two-column table, issue by issue, using only what each side has written.
6. Documents relied on: a list with reference, date and one line on what each shows.
7. Gaps and weak points: anything missing, any fact that rests on one document, and anywhere the documents do not support what I have said above.
8. Questions for our adviser.

Rules:
- Use only what is in the documents and what I have told you. Do not invent a fact, date, figure or document.
- Do not quote clause numbers, time limits or case law unless they appear in the documents.
- Do not give a view on who is right or on our chances.
- Mark anything uncertain as "TO CONFIRM" instead of guessing.
- Use UK spelling and dates as DD Month YYYY. Keep it under 1,200 words.
- Add a final line: "Check the contract terms and take advice before relying on this."

## What it produced
A summary of a few pages in eight headed sections: the parties and contract, a one-paragraph statement of the dispute, the list of what is being asked for, the key facts in date order with document references, a two-column table of each side's position, the list of documents relied on, a list of gaps and weak points, and questions for the adviser. Uncertain points are marked "TO CONFIRM". It ends with the reminder to check the contract and take advice.

## What you still check
- Every fact, date and figure against the source document. Your adviser will build on this, so an error here carries through.
- The "gaps and weak points" list. Find the missing documents or tell your adviser they don't exist. Don't cut the awkward points out.
- That what you are asking for matches what has actually been disputed between the parties. Whether the dispute is ready to refer, and how it is framed, is a legal question for your adviser.
- The contract's own adjudication provisions, including who nominates the adjudicator and how notices must be served. The tool has not read these unless you pasted them.
- Check the contract terms and take advice before relying on this. Nothing goes to the other party or an adjudicator until your solicitor or claims consultant has reviewed it.

## Steps
1. Gather the checked chronology and the key documents, give each a reference, and take out anything privileged. Use a work AI account your company has approved.
2. Run the prompt, then check each section against the documents and fill or flag every "TO CONFIRM".
3. Send the summary and the document bundle to your adviser and agree the next step with them before any notice is served.
