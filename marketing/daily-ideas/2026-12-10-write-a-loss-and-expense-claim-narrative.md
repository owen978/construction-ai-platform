---
title: "Write a loss and expense claim narrative from your records"
slug: "write-a-loss-and-expense-claim-narrative"
summary: "Turn your notices, site records and cost records into a structured JCT loss and expense narrative that ties each head of claim to its cause and evidence."
roles: [quantity-surveyor, contracts-manager]
task: "loss-and-expense"
contractForms: [jct-db-2024]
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
When the regular progress of the works has been affected by something the Employer is responsible for, you have given your notices, and you now need to set out the claim in writing. The numbers usually exist already. What takes the time is the story: what happened, why it is a Relevant Matter, what it did to the job and where the proof is. AI is good at putting your records in order and showing you the holes. It can't tell you whether you are entitled. This is a high risk document, so advice is strongly recommended before it goes anywhere.

## Prompt
You are an experienced UK quantity surveyor helping a contractor prepare a loss and expense claim narrative under a [CONTRACT FORM, e.g. JCT Design and Build Contract 2024], with these amendments I know of: [LIST ANY AMENDMENTS TO THE LOSS AND EXPENSE CLAUSES, OR "NONE KNOWN"].

Project: [SIZE AND TYPE OF PROJECT, NO NAMES]. Our role: [MAIN CONTRACTOR / SUBCONTRACTOR AND TRADE].

Below are my records:
1. The event or events, with dates: [DESCRIBE EACH EVENT]
2. Notices and letters sent and received, with dates: [PASTE OR LIST]
3. Site records for the period (diary entries, labour and plant returns, progress records): [PASTE]
4. Programme information (planned against actual for the affected activities): [PASTE]
5. Cost records for each head of claim: [PASTE FIGURES AND WHERE EACH COMES FROM]

Write a claim narrative with these sections:
- Introduction and summary of the claim.
- Contract particulars and the clauses relied on. Leave clause numbers as [CLAUSE] placeholders unless they appear in my records.
- A dated chronology of events.
- For each event: what happened, why we say it is a Relevant Matter, and the effect it had on the regular progress of the works.
- Heads of claim as a table: Head, Period, Amount, How it was calculated, Evidence reference.
- A list of appendices in the order they are referred to.

Rules:
- Use only the dates, facts and figures in my records. Do not estimate, round or fill in any figure.
- Where the link from cause to effect to cost is not supported by a record, write "EVIDENCE GAP" and say what record would close it.
- Keep delay (time) and loss and expense (money) separate. Do not assume an extension of time gives a right to money.
- Flag any cost that might be claimed twice or already paid through a Change.
- Use plain, factual UK English with no blame and no adjectives.
- Add a final line: "Check the contract terms and take advice before relying on this."

## What it produced
A draft narrative in the six sections asked for: a short summary, a contract section with clause placeholders, a dated chronology, a cause and effect section for each event, and a heads of claim table showing the period, the amount from your records, how it was worked out and which document supports it. Under that sits a list of every "EVIDENCE GAP", with the record needed to close each one, and a note of any costs that look as if they overlap. It ends with the reminder to check the contract and take advice.

## What you still check
- Entitlement and notices: that each event really is a Relevant Matter under your contract as amended, and that your notices and information went in when and how the contract requires.
- Every date and figure against the source record. Nothing in the narrative should be there unless you can put a document behind it.
- Cause and effect for each head. A global "everything took longer" claim is weak, so close the evidence gaps or drop the item.
- No double counting with Changes already valued, with other heads of claim, or with anything recovered elsewhere.
- Check the contract terms and take advice before relying on this. Have a senior commercial or legal reviewer read it before it is issued.

## Steps
1. Gather the notices, diary entries, programme records and cost records for the affected period, and remove anything that doesn't need to be shared. Use a work AI account your company has approved.
2. Run the prompt, then work through the evidence gap list before you touch the wording.
3. Check every clause, date and figure against the contract and your records, get it reviewed, and issue it through the contract's notice route.
