---
title: "Build an adjudication chronology from emails and minutes"
slug: "build-an-adjudication-chronology"
summary: "Turn a pile of emails, minutes and notices into a dated, source-referenced chronology for an adjudication, with the gaps and conflicts flagged."
roles: [contracts-manager, quantity-surveyor]
task: "adjudication"
contractForms: []
tool: "claude"
timeByHandMins: 480
timeWithAiMins: 180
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
When a dispute is heading towards adjudication, or a notice of adjudication has already landed, and you need to know exactly what was said, by whom and when. Adjudication timescales are short, and the side with the clearer chronology usually has the easier job. Most of the time goes on reading hundreds of emails and sets of minutes and putting them in date order. AI is good at that sorting. It can't tell you what the documents mean in law, which ones help you, or which ones are privileged. This is a high risk document, so advice is strongly recommended. If you have a claims consultant or solicitor, agree with them what goes in before you start.

## Prompt
You are an experienced UK construction contracts manager helping to prepare a chronology for a possible adjudication under the Construction Act. The contract is a [CONTRACT FORM AND YEAR], and our role is [MAIN CONTRACTOR / SUBCONTRACTOR AND TRADE] on a [SIZE AND TYPE OF PROJECT, NO NAMES].

The dispute is about: [ONE OR TWO SENTENCES, e.g. the value of the final account, an extension of time, a pay less notice].

Below are the documents, each with a reference I have given it:
[PASTE EMAILS, MEETING MINUTES, NOTICES, LETTERS AND INSTRUCTIONS, EACH LABELLED e.g. DOC 01, DOC 02]

Build a chronology as a table with these columns: Date, Time (if shown), Event (one neutral sentence), From, To, Document reference, Exact quote (the key words, copied exactly), Relevance to the dispute.

Then give me, under the table:
- "Gaps": periods where I would expect a document and there isn't one, and any reply or attachment that is mentioned but not in what I pasted.
- "Conflicts": places where two documents disagree about a date, a fact or what was agreed.
- "Undated or unclear": anything you could not place with confidence, and why.
- "Notices": every document that looks like a contractual or payment notice, with its date and how it was sent, if shown.

Rules:
- Use only what is in the documents. Do not infer a date, a sender or an event that is not written down.
- Quote exactly. Do not tidy up or paraphrase inside the quote column.
- Stay neutral. No argument, no blame and no view on who is right.
- Do not quote clause numbers or time limits unless they appear in the documents.
- Where one email chain repeats earlier emails, list each email once, at its own date.
- Use UK spelling and dates as DD Month YYYY.
- Add a final line: "Check the contract terms and take advice before relying on this."

## What it produced
A single table in date order, one row per email, minute, notice or instruction, with who sent it to whom, the document reference and the key words quoted exactly. Under the table sit four short lists: the gaps where a document seems to be missing, the places where two records disagree, the items it could not date, and every document that looks like a notice. It ends with the reminder to check the contract and take advice.

## What you still check
- Every row against the source document: the date, the sender, the recipient and the quote. One wrong date in a chronology damages the rest of it.
- That it is complete. Search your inbox, the document system and the site files for anything the "Gaps" list points to, including the documents that don't help you.
- The notices: whether each one was valid, on time and sent the way the contract requires is a contract question, not something the tool can settle.
- Privilege and confidentiality. Keep legal advice and "without prejudice" correspondence out unless your adviser says otherwise.
- Check the contract terms and take advice before relying on this. Have your solicitor or claims consultant review it before it goes into a referral or a response.

## Steps
1. Gather the emails, minutes, notices and letters for the period in dispute, give each a reference, and take out anything privileged. Use a work AI account your company has approved.
2. Run the prompt in batches if there is a lot, then chase down the gaps and conflicts before you rely on any of it.
3. Check every row against the source, then hand the chronology and the document bundle to your adviser.
