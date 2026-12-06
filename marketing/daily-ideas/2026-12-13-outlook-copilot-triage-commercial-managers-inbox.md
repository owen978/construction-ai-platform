---
title: "Outlook and Copilot: triage a commercial manager's inbox into actions"
slug: "outlook-copilot-triage-commercial-managers-inbox"
metaTitle: "Outlook and Copilot: triage a commercial inbox into actions"
summary: "Use Copilot in Outlook to sort a busy commercial inbox into one action list: what needs a reply, what has a contract deadline and what can safely wait."
roles: [commercial-manager]
task: "agents"
contractForms: []
tool: "copilot"
timeByHandMins: 45
timeWithAiMins: 20
difficulty: "intermediate"
riskIfWrong: "low"
relatedWorkflow: ""
relatedPage: "/ai-tools/microsoft-copilot"
sourceKind: "owen"
sourceUrl: ""
sourceLabel: ""
status: "approved"
---

## When to use it
First thing on a Monday, or after a few days off site, when the inbox has filled up with applications, notices, variation queries and chasers. The risk with a commercial inbox is not the volume. It is the one email with a notice date in it that gets buried under fifty that could wait. Use this with the Microsoft 365 Copilot licence your company provides, so your mail stays inside your company's own Microsoft account. Copilot only sees what your licence lets it see, and it never sends or files anything for you. If your version can't read the mailbox directly, copy the emails into Copilot Chat at work instead.

## Prompt
You are helping a UK construction commercial manager triage their inbox. Look at the emails [I RECEIVED SINCE DATE / IN THE FOLDER NAMED FOLDER / PASTED BELOW].

Sort every email into one table with these columns: From (company and role), Subject, Project, Category, What they want, Deadline, Suggested next step.

Use these categories:
1. Contract notice or time-limited: payment applications, payment or pay less notices, early warnings, compensation events, relevant event notices, instructions, anything that mentions a contract clause or a period for reply.
2. Needs my reply this week: queries, quotes to review, requests for information.
3. For information only: copies, newsletters, updates with no question in them.
4. Can wait or delegate: say who on the team it could go to, by role.

Rules:
- Put category 1 first, sorted by deadline, soonest at the top.
- Only use deadlines that are written in the email. If an email looks time-limited but gives no date, write "Date not stated, check the contract" rather than working one out.
- Do not summarise attachments you can't open. Say "Attachment not read" instead.
- Do not draft any replies yet. Under the table, list anything you were unsure how to categorise.
- Plain UK English.

[PASTE EMAILS HERE IF NOT USING THE MAILBOX DIRECTLY]

## What it produced
A single table with one row per email, grouped into the four categories, with the contract and time-limited items at the top in date order. Each row gives the sender by company and role, what they are asking for, any deadline quoted in the email and a suggested next step. Under the table, a short list of emails it could not place and any attachments it did not read.

## What you still check
- Every item in category 1 against the contract itself. The tool only sees the email, not the clauses or the dates that run from them.
- Nothing has been missed: scan the inbox by sender for your key clients and subcontractors, in case Copilot skipped a thread.
- Attachments marked "not read", especially applications and notices sent as PDFs.
- You are using your company's approved Copilot licence, not a personal AI account, before any commercial email goes near it.

## Steps
1. Open Copilot in Outlook or Copilot Chat at work, and point it at the date range or folder you want triaged.
2. Run the prompt, then go straight to the category 1 rows and diary every deadline.
3. Work through category 2, delegate category 4, and keep the table as your list for the week.
