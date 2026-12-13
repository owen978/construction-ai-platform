---
title: "Brief your AI assistant once per project"
slug: "brief-your-ai-assistant-once-per-project"
summary: "Write one project brief your AI assistant reuses in every chat, so you stop retyping the contract, the dates and the people each time you ask for help."
roles: [project-manager, quantity-surveyor]
task: "setup"
contractForms: []
tool: "claude"
timeByHandMins: 60
timeWithAiMins: 25
difficulty: "beginner"
riskIfWrong: "low"
relatedWorkflow: ""
relatedPage: "/guides/how-to-use-ai-in-construction"
sourceKind: "owen"
sourceUrl: ""
sourceLabel: ""
status: "approved"
---

## When to use it
At the start of a job, or the first time you use AI on a job that's already running. Most weak answers come from the AI not knowing the basics: which contract, who the parties are, what the key dates are, how you like things written. Tell it once in a project brief, save that in the project instructions of your company's approved AI tool, and every later chat starts from the same facts.

## Prompt
You are helping a UK [YOUR ROLE, e.g. project manager or quantity surveyor] set up a standing project brief. I will save your output as the project instructions for my AI assistant, so it must be accurate, short and easy to update.

Here are my notes on the project:
[PASTE YOUR NOTES: type and size of project, your company's role, form of contract and main amendments, key dates, payment cycle, main trades and packages, the roles of the people you deal with, where records are kept, how you like documents written]

Turn them into a brief of no more than 500 words under these headings:
1. The project: type, size, location type and stage. No client or scheme names unless I have given them.
2. Our role and who we deal with: by company type and job role.
3. The contract: form, edition, main Option or key amendments, and who administers it.
4. Key dates: start, sectional and completion dates, and the payment cycle.
5. Packages and trades: the main ones and their status.
6. How I want you to work: plain UK English, short sentences, no invented facts, and ask me when something is missing.
7. Standing rules: never guess clause numbers, dates or figures. Flag anything that needs a check against the contract or the records.

Rules:
- Only use what is in my notes. Do not fill gaps with assumptions.
- Where a heading has nothing under it, write "Not provided" and list it under "Gaps to fill" at the end.
- Finish with a line that says "Last updated: [DATE]".

## What it produced
A one-page brief under seven headings, written as instructions the assistant can follow. Dates and contract details sit in short lists so they're easy to correct. At the bottom there's a "Gaps to fill" list of everything the notes didn't cover, and a "Last updated" line.

## What you still check
- Every date, contract detail and payment term against the contract documents, not your memory. An error here gets repeated in every later chat.
- Nothing in the brief goes beyond what your company's AI policy and the contract's confidentiality terms allow. Use the business account your company has approved.
- The "Gaps to fill" list. Fill what matters and delete the rest so the assistant doesn't guess.
- The brief is still right after a change: a revised completion date, a new package, a change of contract administrator.

## Steps
1. Jot down the project basics from the contract and the programme. Ten minutes of rough notes is enough.
2. Run the prompt, check the brief against the documents, and save it as the project instructions in your approved AI tool.
3. Put a monthly reminder in the diary to update it, and change the "Last updated" line each time.
