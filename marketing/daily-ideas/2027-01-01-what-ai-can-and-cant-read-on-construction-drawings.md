---
title: "What AI can and can't read on construction drawings"
slug: "what-ai-can-and-cant-read-on-construction-drawings"
summary: "Give AI one drawing and get back a sorted list of what it read as text, what it worked out from the linework, and what you still have to measure yourself."
roles: [estimator, quantity-surveyor]
task: "takeoff"
contractForms: []
tool: "any"
timeByHandMins:
timeWithAiMins:
difficulty: "beginner"
riskIfWrong: "medium"
relatedWorkflow: ""
relatedPage: "/guides/ai-construction-estimating"
sourceKind: "owen"
sourceUrl: ""
sourceLabel: ""
status: "approved"
---

## When to use it
Before you rely on an AI assistant for any part of a take-off. General AI assistants are usually at their best with the words on a drawing: title blocks, notes, legends, room names and typed schedules. They are much weaker on the drawing itself. Scaling a length, following a wall line, counting symbols on a busy plan or telling two hatches apart can all go wrong, and the answer often sounds just as sure either way. This prompt makes the AI separate what it read from what it guessed. Try it on a drawing you already know well, so you can mark its answers.

## Prompt
You are an assistant to a UK construction estimator. I am testing what you can reliably read on a drawing before I use you to help with a take-off. I have attached one sheet: [DRAWING TYPE, e.g. ground floor general arrangement plan] for a [SIZE AND TYPE OF PROJECT].

Go through the sheet and return four sections.

1. "Read as text": a table with columns Item, What it says (word for word), Where on the sheet. Cover the title block (drawing number, revision, status, scale, date), general notes, legend, room names and numbers, written dimensions, and any schedules.
2. "Worked out from the linework": a table with columns Item, What you think it shows, What you based it on, What could make it wrong. Cover walls, openings, symbols, hatching, levels and grid lines.
3. "Can't read or not sure": anything too small, faint, overlapping, cut off or unclear, and where it is on the sheet.
4. "Referred to but not on this sheet": other drawings, details, schedules or specification clauses this sheet mentions.

Then answer these test questions, and say for each whether the answer came from section 1 or section 2:
[LIST 5 TO 10 QUESTIONS YOU ALREADY KNOW THE ANSWER TO, e.g. the written width of a named room, the wall type on a grid line, the number of doors in one area]

Rules:
- Do not scale any dimension from the image. If a dimension isn't written on the sheet, say "Not dimensioned".
- Do not give a count or quantity as final. Mark every count "To be checked".
- If you can't read something, say so. Do not fill the gap with what is typical.
- If a note and the linework seem to disagree, list both and do not choose between them.
- Use UK spelling.

## What it produced
Four sections for the sheet: a table of the text it read with its location, a table of what it worked out from the linework and why that could be wrong, a list of what it couldn't read, and a list of documents the sheet refers to. The answers to your test questions follow, each marked as read or worked out, so you can see which kind of answer held up.

## What you still check
- Mark every test answer against the drawing. A wrong answer given with confidence tells you more than a gap.
- Drawing number, revision and written dimensions character by character. A misread digit is easy to miss.
- Any length, area or count that goes into the estimate is measured by you, or in take-off software with the scale checked against a written dimension.
- One good result covers that sheet only. A scanned, crowded or badly exported drawing can give a very different one.
- You are allowed to upload the drawing. Check the tender conditions and use your company's approved AI tool, not a personal account.

## Steps
1. Pick one drawing you know well and write down the answers to 5 to 10 questions about it.
2. Upload the sheet as a clear PDF, run the prompt, and mark the answers right, wrong or not sure.
3. Use AI for the kinds of information it got right, keep measuring the rest yourself, and repeat the test when the drawing type or the tool changes.
