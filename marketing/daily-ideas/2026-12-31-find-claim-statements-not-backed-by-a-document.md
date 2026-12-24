---
title: "Find every claim statement that isn't backed by a document"
slug: "find-claim-statements-not-backed-by-a-document"
summary: "Check a draft claim line by line against your document list and see which statements have evidence, which are only partly backed and which have none."
roles: [contracts-manager]
task: "claims"
contractForms: []
tool: "claude"
timeByHandMins: 240
timeWithAiMins: 90
difficulty: "intermediate"
riskIfWrong: "high"
relatedWorkflow: ""
sourceKind: "owen"
sourceUrl: ""
sourceLabel: ""
status: "approved"
---

## When to use it
When a delay, loss and expense or compensation event claim is in draft and before it goes to the other side. The people who wrote it know the job, so they often state things as fact without saying where the proof is. The other side will look for those gaps first. Claims are sensitive, so use a business AI account your company has approved, never a personal one.

## Prompt
You are an experienced UK construction claims reviewer. You are checking a draft claim for [TYPE OF CLAIM, e.g. extension of time, loss and expense, NEC4 compensation event] under [CONTRACT FORM AND ANY AMENDMENTS]. Your job is to test the evidence, not to improve the argument.

Below are:
1. The draft claim, with paragraph numbers.
2. The document list, with a reference, date, author and title for each document.
3. The text of the key documents.

Go through the claim one paragraph at a time. Pull out every statement of fact, including dates, causes, instructions, effects, resources and sums of money. If a sentence contains two facts, split it into two rows.

Return a table with these columns: Para, Statement, Type (date, event, cause, effect, cost or notice), Document reference, What the document says, Status, What is missing.

Use only these statuses:
- Backed: the text I pasted directly supports the statement.
- Partly backed: it supports some of it, or the date, sum or wording differs.
- Listed, not read: a listed document looks relevant but I haven't pasted its text.
- Not backed: nothing I have given you supports it.

Under the table, give me:
- Every statement that a document contradicts, with both versions side by side.
- Statements of opinion or argument written as if they were fact.
- A list of records to find, most important first, with the type of record that would normally prove each point.

Rules: quote the exact words you rely on, and keep quotes short. Do not invent documents, references or dates. Do not treat the claim itself as evidence. Do not decide whether the claim is valid or will succeed. If something is unclear, say so. Use UK spelling. Add a final line: "Check the contract terms and take advice before relying on this."

Draft claim:
[PASTE CLAIM WITH PARAGRAPH NUMBERS]

Document list:
[PASTE LIST]

Key documents:
[PASTE TEXT, WITH THE REFERENCE ABOVE EACH ONE]

## What it produced
A table with one row per statement, showing the document that supports it, the words relied on and a status. Below it sit three short lists: statements the documents contradict, opinions written as fact, and the records still to find in order of importance.

## What you still check
- Open the source document for every "Backed" row and confirm the quote, date and reference are really there.
- Read the claim yourself for statements the tool missed, especially facts tucked inside longer sentences.
- Look for a "Not backed" record in site diaries, emails and photos before you cut the statement. It may exist but not be on your list.
- Check that a document proves cause and effect, not just that an event happened.
- Check the contract terms, notice requirements and time limits, and take advice before relying on this or sending the claim.

## Steps
1. Number the claim paragraphs and give every document a reference.
2. Run the prompt one section at a time, so nothing gets skipped in a long claim.
3. Find the missing records, then reword or remove anything you still can't prove.
