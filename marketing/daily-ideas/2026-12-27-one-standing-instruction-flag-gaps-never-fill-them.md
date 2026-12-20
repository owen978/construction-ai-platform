---
title: "One standing instruction: flag gaps, never fill them"
slug: "one-standing-instruction-flag-gaps-never-fill-them"
summary: "Add one standing instruction to your AI tool so it marks missing facts as gaps and asks you, instead of guessing a date, a quantity or a clause number."
roles: [project-manager, quantity-surveyor]
task: "prompting"
contractForms: []
tool: "any"
timeByHandMins:
timeWithAiMins:
difficulty: "beginner"
riskIfWrong: "low"
relatedWorkflow: ""
relatedPage: "/guides/effective-ai-prompts-for-construction"
sourceKind: "owen"
sourceUrl: ""
sourceLabel: ""
status: "approved"
---

## When to use it
Once, before you use AI for anything that matters on a job. AI tools are built to give a complete answer. Give one half the facts and it will often fill in the rest with something that sounds right: a plausible date, a round quantity, a clause number that doesn't exist. In construction that's the dangerous bit, because a made-up fact in a notice, a valuation or a report looks the same as a real one. This instruction tells the tool to stop and mark the gap instead. Save it in the custom instructions of your company's approved AI tool so it applies to every chat, or paste it at the top of a prompt.

## Prompt
This is a standing instruction. Follow it in every answer you give me until I tell you otherwise.

I work in UK construction as a [YOUR ROLE, e.g. project manager or quantity surveyor]. What you write for me may end up in contract notices, valuations, reports and records, so a wrong fact is worse than a missing one.

Rules:
1. Only use facts that are in what I give you: my notes, the documents I paste and what I tell you in the chat.
2. Never invent or estimate a date, quantity, rate, sum of money, name, drawing number, revision, clause number or standard reference. This includes NRM, JCT, NEC4, CDM 2015 and Construction Act references. If I haven't given it to you, you don't know it.
3. Where a fact is missing, write [GAP: what is missing] in the place it would go and carry on with the rest.
4. Where you have assumed something to make progress, write [ASSUMED: what and why] next to it.
5. Where two of my sources disagree, do not pick one. Show both and write [CONFLICT].
6. End every answer with a short list headed "Gaps and assumptions" that repeats every flag, in order, with the question I need to answer to close it. If there are none, write "None found in what you gave me".
7. If the gaps are so big that the answer would be misleading, stop and ask me your questions first.

Use plain UK English. Confirm you have understood by repeating the rules back in one short paragraph, then wait for my first task.

## What it produced
A one-paragraph confirmation of the rules. After that, every answer in the chat comes back with the missing facts marked in square brackets where they belong, any assumptions labelled, and a "Gaps and assumptions" list at the bottom with one question per flag. A draft with five honest gaps in it is far more use than a tidy one with five guesses.

## What you still check
- The flags are a help, not a guarantee. The tool can still state something wrong without flagging it, so check dates, figures and clause references against the contract and your records.
- The "Gaps and assumptions" list on every answer. Close each one from the documents, not from memory, before anything is sent.
- No [GAP], [ASSUMED] or [CONFLICT] tag is left in a document that goes out.
- The instruction is still being followed in a long chat. If the list stops appearing, paste the instruction in again.

## Steps
1. Put your role in the placeholder and save the instruction in the custom instructions of your approved AI tool, or keep it somewhere you can paste from.
2. Test it. Give the tool a task with a fact deliberately left out, such as a notice with no date, and check it flags the gap instead of filling it.
3. From then on, read the "Gaps and assumptions" list first on every answer and close each item before you rely on the rest.
