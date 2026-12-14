# BuildCopilot Content Backlog

> 12 pillar articles = ~3 months of weekly publishing.
> Each is chosen from Search Console data: high impressions, poor position (the gap = the opportunity).
> The weekly engine takes the next `status: queued` item, writes it, and publishes it.
> Mark `status: published` once live.

| # | Status | Target keyword cluster | GSC signal | Slug | Internal links |
|---|--------|------------------------|-----------|------|----------------|
| 1 | PUBLISHED | rams / rams template / what is a rams | /templates/rams 439 impr @ pos 73 | what-is-a-rams-construction-guide | /templates/rams, /templates/method-statement, /templates/risk-assessment, /ai-workflows/draft-method-statement, /ai-workflows/generate-coshh-risk-assessment, /newsletter |
| 2 | PUBLISHED | construction daily report template / daily site report | ~348 impr across variations @ pos 55-73 | construction-daily-report-guide | /templates/daily-report, /templates/site-diary, /ai-workflows/write-daily-site-report, /ai-for/site-manager |
| 3 | PUBLISHED | project risk register / construction risk register | 239 impr @ pos 47 + "construction risk register" cluster | how-to-build-a-construction-risk-register | /templates/risk-register, /ai-workflows/generate-project-risk-register, /guides/ai-risk-assessment-construction |
| 4 | PUBLISHED | construction meeting minutes / meeting minutes software | 156 impr @ pos 12 (quickest win) | construction-meeting-minutes-guide | /templates/meeting-minutes, /ai-workflows/generate-meeting-minutes, /ai-workflows/draft-pre-construction-meeting-agenda |
| 5 | PUBLISHED | ai for quantity surveyors / quantity surveyor ai | best-performing role page, strong cluster | ai-for-quantity-surveyors-guide | /ai-for/quantity-surveyor, /ai-workflows/generate-bill-of-quantities, /ai-workflows/analyse-tender-returns, /ai-tools/claude, /newsletter |
| 6 | PUBLISHED | method statement / construction method statement template | "method statement" cluster @ pos 27-47 | construction-method-statement-guide | /templates/method-statement, /ai-workflows/draft-method-statement, /templates/rams |
| 7 | PUBLISHED | snag list / snagging list template | "snag list template" 20 impr + cluster | construction-snagging-list-guide | /ai-workflows/generate-snagging-list-template, /ai-for/snagging-and-defects |
| 8 | PUBLISHED | toolbox talk template / toolbox talks | "toolbox talk template" cluster @ pos 68-86 | construction-toolbox-talks-guide | /templates/toolbox-talk, /ai-workflows/write-toolbox-talk |
| 9 | PUBLISHED | ai tender analysis / tender evaluation | "ai tender analysis" 52 impr @ pos 87 | ai-tender-analysis-guide | /ai-workflows/analyse-tender-returns, /templates/tender-evaluation, /ai-for/tender-analysis |
| 10 | PUBLISHED | cost plan / nrm1 cost plan template | /templates/cost-plan pos 6.57, expand cluster | construction-cost-plan-guide | /templates/cost-plan, /ai-workflows/generate-preliminary-cost-plan, /ai-for/cost-estimation |
| 11 | PUBLISHED | pre qualification questionnaire / pas 91 / pqq | "pre qualification questionnaire" cluster | construction-pqq-pas91-guide | /ai-workflows/draft-pre-qualification-questionnaire |
| 12 | PUBLISHED | cdm construction phase plan template | "cdm construction phase plan" cluster | cdm-construction-phase-plan-guide | /templates/construction-phase-plan, /ai-workflows/create-waste-management-plan |

## Wave 10 — BIM-AI cluster (from GSC 15 Jul 2026: ~1,700 impressions of BIM-AI demand converting at ~0% — the site's biggest unserved audience)

PRIORITY WAVE — the engine should treat these as next after the current in-flight row, ahead of waves 2-9, because live GSC demand beats speculative keywords. Row 69 is a REWRITE: publish-guide.mjs upserts by slug, so writing a new, much deeper article file with the SAME slug updates the existing weak page (currently 1,349 impr @ pos 31, CTR 0.07%).

| # | Status | Target keyword | GSC evidence | Slug | Internal links |
|---|--------|----------------|--------------|------|----------------|
| 69 | PUBLISHED | ai bim workflow / ai for bim | REWRITE existing guide: 1,349 impr @ pos 31; "ai bim workflow" 260 impr | ai-for-bim-workflows (SAME slug — upsert) | /ai-for/bim-manager, /guides/chatgpt-prompts-for-bim-managers, /ai-tools/autodesk-construction-cloud, /newsletter |
| 70 | PUBLISHED | bim ai copilot / bim copilot | 259 + 11 impr, pos 16-42 | bim-ai-copilot-guide | /guides/ai-for-bim-workflows, /ai-for/bim-manager, /ai-tools/claude |
| 71 | PUBLISHED | ai for bim model checking / ai assisted bim quality assurance | 231 + 229 impr, pos 22-43 | ai-bim-model-checking-and-qa | /guides/ai-for-bim-workflows, /ai-for/quality-control, /ai-tools/autodesk-construction-cloud |
| 72 | PUBLISHED | ai assistant for bim / bim ai assistant | 133 + 101 impr, pos 36-40 | ai-assistant-for-bim | /guides/bim-ai-copilot-guide, /ai-for/bim-manager, /newsletter |

## Wave 2 — new pages from Ahrefs keyword research (marketing/keyword-research.md)

These target the bigger US AI market and blue-ocean (zero-competition) terms. They are all `/guides/` pages, so the existing weekly engine publishes them with no code changes. The weekly engine works through Wave 1 first, then Wave 2.

| # | Status | Target keyword | Volume / KD | Slug | Internal links |
|---|--------|----------------|-------------|------|----------------|
| 13 | PUBLISHED | ai in construction | US 2,000 / KD 31 (hub page) | ai-in-construction | /ai-tools/claude, /ai-workflows, /guides/ai-for-cost-estimation, /ai-for/quantity-surveyor, /newsletter |
| 14 | PUBLISHED | generative ai in construction | US 150 / KD 0 (easy win) | generative-ai-in-construction | /guides/ai-in-construction, /ai-tools/claude, /ai-workflows, /newsletter |
| 15 | PUBLISHED | ai in construction safety | US 200 / KD 3 (easy win) | ai-in-construction-safety | /ai-workflows/generate-coshh-risk-assessment, /templates/rams, /ai-for/health-and-safety-manager, /newsletter |
| 16 | PUBLISHED | will ai replace construction workers | US 80 / KD 0 (engagement) | will-ai-replace-construction-workers | /guides/ai-in-construction, /ai-for/quantity-surveyor, /ai-workflows |
| 17 | PUBLISHED | how to use ai in construction | US 200 / KD 37 | how-to-use-ai-in-construction | /ai-workflows, /newsletter, /ai-tools/claude, /guides/ai-in-construction |
| 18 | PUBLISHED | ai construction estimating | US 300 / $7 CPC (high value) | ai-construction-estimating | /guides/ai-for-cost-estimation, /ai-workflows/generate-bill-of-quantities, /templates/cost-plan, /newsletter |
| 19 | PUBLISHED | ai for construction project management | US 200 / KD 56 | ai-for-construction-project-management | /ai-workflows/generate-project-risk-register, /ai-workflows/draft-monthly-progress-report, /guides/ai-in-construction |
| 20 | PUBLISHED | ai use cases in construction | US 150 | ai-use-cases-in-construction | /ai-workflows, /guides/ai-in-construction, /newsletter |
| 21 | PUBLISHED | chatgpt prompts for construction | blue ocean / first-mover | chatgpt-prompts-for-construction | /newsletter, /ai-workflows, /ai-tools/chatgpt |
| 22 | PUBLISHED | golden thread construction | UK 250 / KD 9 (UK moat) | golden-thread-construction-explained | /guides/ai-for-health-and-safety-documentation, /templates/rams, /ai-workflows |

## Wave 3 — ChatGPT prompt hub pages (as guides, blue ocean / zero competition)

First-mover advantage. Each is a hub of ready-to-use prompts for that role, linking to the role page and relevant workflows.

| # | Status | Target keyword | Slug | Internal links |
|---|--------|----------------|------|----------------|
| 23 | PUBLISHED | chatgpt prompts for quantity surveyors | chatgpt-prompts-for-quantity-surveyors | /ai-for/quantity-surveyor, /ai-workflows/generate-bill-of-quantities, /newsletter |
| 24 | PUBLISHED | chatgpt prompts for project managers | chatgpt-prompts-for-project-managers | /ai-for/project-manager, /ai-workflows/generate-project-risk-register, /newsletter |
| 25 | PUBLISHED | chatgpt prompts for site managers | chatgpt-prompts-for-site-managers | /ai-for/site-manager, /ai-workflows/write-daily-site-report, /newsletter |
| 26 | PUBLISHED | chatgpt prompts for estimators | chatgpt-prompts-for-estimators | /ai-for/estimator, /ai-workflows/generate-preliminary-cost-plan, /newsletter |
| 27 | PUBLISHED | chatgpt prompts for contract managers | chatgpt-prompts-for-contract-managers | /ai-for/contracts-manager, /ai-workflows/write-variation-assessment, /newsletter |
| 28 | PUBLISHED | chatgpt prompts for health and safety managers | chatgpt-prompts-for-health-and-safety-managers | /ai-for/health-and-safety-manager, /ai-workflows/generate-coshh-risk-assessment, /newsletter |
| 29 | PUBLISHED | chatgpt prompts for construction directors | chatgpt-prompts-for-construction-directors | /ai-for/construction-director, /ai-workflows, /newsletter |

> Add the remaining roles (planning engineer, BIM manager, procurement, design, commercial, document control) as further rows when these are published.

## Wave 4 — Tool comparison pages (as guides, high commercial intent)

| # | Status | Target keyword | Volume / KD | Slug | Internal links |
|---|--------|----------------|-------------|------|----------------|
| 30 | PUBLISHED | best ai tools for construction | US/UK / KD 50 | best-ai-tools-for-construction | /ai-tools, /ai-tools/claude, /ai-tools/chatgpt, /newsletter |
| 31 | PUBLISHED | free ai for construction estimating | US 250 / KD 7 / $4.50 | free-ai-for-construction-estimating | /guides/ai-construction-estimating, /ai-tools/claude, /ai-workflows/generate-bill-of-quantities |
| 32 | PUBLISHED | ai construction software | US 350 / KD 52 | best-ai-construction-software | /ai-tools, /ai-tools/autodesk-construction-cloud, /ai-tools/procore |
| 33 | PUBLISHED | best ai tools for estimating | US 450 | best-ai-tools-for-estimating | /ai-tools/claude, /guides/ai-construction-estimating, /templates/cost-plan |
| 34 | PUBLISHED | chatgpt vs claude for construction | comparison intent | chatgpt-vs-claude-for-construction | /ai-tools/chatgpt, /ai-tools/claude, /newsletter |
| 35 | PUBLISHED | best ai tools for project management construction | US 200 | best-ai-tools-for-construction-project-management | /ai-tools, /ai-workflows/generate-project-risk-register |
| 36 | PUBLISHED | ai construction scheduling software | US 150 / KD 30 | best-ai-tools-for-construction-scheduling | /ai-workflows/generate-lookahead-schedule-summary, /ai-tools |

## Wave 5 — UK compliance guides (UK moat, zero US competition)

| # | Status | Target keyword | Volume / KD | Slug | Internal links |
|---|--------|----------------|-------------|------|----------------|
| 37 | PUBLISHED | building safety act compliance | UK 70 | building-safety-act-construction-guide | /templates/rams, /guides/ai-for-health-and-safety-documentation |
| 38 | PUBLISHED | cdm regulations | UK / blue ocean | cdm-2015-regulations-explained | /templates/construction-phase-plan, /templates/rams, /ai-workflows/draft-method-statement |
| 39 | PUBLISHED | jct vs nec contracts | UK contract intent | jct-vs-nec-contracts-explained | /ai-workflows/summarise-contract-clauses, /ai-for/contracts-manager |

## Wave 6 — New template pages (`/templates/`, published via scripts/publish-template.mjs)

These are template pages, not guides. The engine writes a template Markdown file to `marketing/templates/` (frontmatter + `## section` blocks matching marketing/templates/fire-risk-assessment.md) and runs `node scripts/publish-template.mjs <file>.md`.

| # | Status | Target keyword | Volume / KD | Slug |
|---|--------|----------------|-------------|------|
| T1 | PUBLISHED | fire risk assessment template uk | UK 200 / KD 4 | fire-risk-assessment |
| T2 | queued-template | legionella risk assessment template | UK 150 / KD 0 | legionella-risk-assessment |
| T3 | queued-template | safe work method statement template | 90 / KD 0 | safe-work-method-statement |
| T4 | queued-template | jct contract template | UK 150 / KD 0 | jct-contract-template |
| T5 | queued-template | nec contract template | UK 10 | nec-contract-template |

## Wave 7 — Software comparison & alternatives guides (high commercial intent, salvaged from the Jan 2026 pSEO topic matrix)

Reframed from the old aiconstructioncopilot.com comparison pages: these target buyers actively choosing software, the highest-intent readers on the site. UK angle wherever possible.

| # | Status | Target keyword | Slug | Internal links |
|---|--------|----------------|------|----------------|
| 40 | queued | procore alternatives / procore for small contractors | procore-alternatives-for-small-contractors | /ai-tools/procore, /ai-tools, /guides/best-ai-construction-software, /newsletter |
| 41 | queued | construction project management in excel / excel vs software | excel-vs-construction-software | /templates/cost-plan, /ai-workflows, /ai-tools/claude, /newsletter |
| 42 | queued | asta powerproject vs microsoft project | asta-powerproject-vs-microsoft-project | /ai-workflows/generate-lookahead-schedule-summary, /ai-for/project-scheduling, /ai-tools |
| 43 | queued | best construction software for small builders uk | best-construction-software-for-small-builders-uk | /ai-tools, /guides/best-ai-tools-for-construction, /templates, /newsletter |
| 44 | queued | best software for quantity surveyors uk | best-software-for-quantity-surveyors-uk | /ai-for/quantity-surveyor, /guides/ai-for-quantity-surveyors-guide, /ai-workflows/generate-bill-of-quantities, /ai-tools/claude |
| 45 | queued | monday.com for construction | monday-com-for-construction | /ai-tools, /ai-workflows/generate-project-risk-register, /guides/ai-for-construction-project-management |
| 46 | queued | notion for construction teams | notion-for-construction-teams | /ai-tools/notion-ai, /ai-workflows, /newsletter |
| 47 | queued | bluebeam alternatives | bluebeam-revu-alternatives | /ai-tools/bluebeam-revu, /ai-tools, /ai-for/material-takeoff |
| 48 | queued | primavera p6 vs asta powerproject | primavera-p6-vs-asta-powerproject | /guides/asta-powerproject-vs-microsoft-project, /ai-for/project-scheduling, /ai-workflows |
| 49 | queued | procore vs autodesk construction cloud | procore-vs-autodesk-construction-cloud | /ai-tools/procore, /ai-tools/autodesk-construction-cloud, /guides/best-ai-construction-software |

## Wave 8 — Pain-point guides (salvaged from the Jan 2026 pSEO topic matrix; problem-first searches)

| # | Status | Target keyword | Slug | Internal links |
|---|--------|----------------|------|----------------|
| 50 | queued | reduce admin time construction / construction paperwork | how-to-reduce-admin-time-in-construction | /ai-workflows, /newsletter, /guides/how-to-use-ai-in-construction, /templates |
| 51 | queued | improve estimating accuracy construction | how-to-improve-estimating-accuracy | /guides/ai-construction-estimating, /templates/cost-plan, /ai-workflows/generate-bill-of-quantities |
| 52 | queued | reduce construction project delays | how-to-reduce-construction-project-delays | /ai-workflows/generate-project-risk-register, /guides/ai-for-construction-project-management, /ai-for/programme-narrative-writing |
| 53 | queued | manage subcontractors / subcontractor management | how-to-manage-subcontractors-effectively | /ai-for/subcontractor-management, /templates, /ai-workflows/analyse-tender-returns |
| 54 | queued | reduce rework in construction | how-to-reduce-rework-in-construction | /guides/construction-snagging-list-guide, /ai-for/quality-control, /ai-for/snagging-and-defects |
| 55 | queued | win more construction tenders | how-to-win-more-construction-tenders | /guides/ai-tender-analysis-guide, /ai-workflows/analyse-tender-returns, /guides/construction-pqq-pas91-guide, /ai-for/tender-analysis |
| 56 | queued | construction document control | construction-document-control-best-practices | /ai-for/document-control, /templates, /ai-workflows |
| 57 | queued | track construction costs / cost tracking | how-to-track-construction-costs-accurately | /guides/construction-cost-plan-guide, /ai-for/budget-forecasting, /ai-workflows/generate-preliminary-cost-plan |

## Wave 9 — Business-type & remaining role guides (salvaged from the Jan 2026 pSEO topic matrix; role salary and cost-benchmark data available in pSEO_Enhanced_Content CSVs in the Cowork root)

| # | Status | Target keyword | Slug | Internal links |
|---|--------|----------------|------|----------------|
| 58 | queued | ai for house builders / residential developers | ai-for-house-builders | /guides/ai-in-construction, /ai-workflows, /ai-for/site-manager, /newsletter |
| 59 | queued | ai for electrical contractors | ai-for-electrical-contractors | /guides/ai-in-construction, /ai-workflows, /templates/rams, /newsletter |
| 60 | queued | ai for groundworks contractors | ai-for-groundworks-contractors | /guides/ai-in-construction, /ai-workflows, /templates/method-statement |
| 61 | queued | ai for roofing contractors | ai-for-roofing-contractors | /guides/ai-in-construction, /ai-workflows, /templates/rams |
| 62 | queued | ai for m&e contractors | ai-for-mechanical-electrical-contractors | /guides/ai-for-electrical-contractors, /ai-workflows, /newsletter |
| 63 | queued | chatgpt prompts for planning engineers | chatgpt-prompts-for-planning-engineers | /ai-for/planning-engineer, /ai-workflows/generate-lookahead-schedule-summary, /newsletter |
| 64 | queued | chatgpt prompts for bim managers | chatgpt-prompts-for-bim-managers | /ai-for/bim-manager, /ai-workflows, /newsletter |
| 65 | queued | chatgpt prompts for procurement managers | chatgpt-prompts-for-procurement-managers | /ai-for/procurement-manager, /ai-workflows/analyse-tender-returns, /newsletter |
| 66 | queued | chatgpt prompts for design managers | chatgpt-prompts-for-design-managers | /ai-for/design-manager, /ai-workflows, /newsletter |
| 67 | queued | chatgpt prompts for commercial managers | chatgpt-prompts-for-commercial-managers | /ai-for/commercial-manager, /ai-workflows/write-variation-assessment, /newsletter |
| 68 | queued | chatgpt prompts for document controllers | chatgpt-prompts-for-document-controllers | /ai-for/document-control, /ai-workflows, /newsletter |

## Article quality rules (every article must follow these for SEO + GEO)

1. **Direct-answer opening.** First paragraph defines the term in bold and answers the core query in 2-3 sentences. This is what Google AI Overviews and ChatGPT quote.
2. **Clear H2/H3 structure.** Use `##` and `###`. No walls of text.
3. **At least one comparison table.** AI engines extract tables readily (e.g. RAMS vs method statement vs risk assessment).
4. **A worked example.** Concrete, UK-specific, realistic, and labelled. The first line under its heading must be `**Example: illustrative figures for a typical project, not a real job.**` Write it as something that could happen ("might", "could", "here is how a contractor might"), never as something that did ("used", "performed", "a test we ran", "real-style"). Never give a made-up firm or person a name, and never present a time saving or result as measured. The publish check refuses a "worked example" heading without the label.
5. **FAQ section.** End with `## Frequently asked questions` and 5-6 `###` questions. This auto-generates FAQPage schema (built into the guide page).
6. **5+ internal links** to the relevant template / workflow / role pages and /newsletter (the free weekly newsletter; the £29 Prompt Pack is retired and /prompt-pack only redirects).
7. **UK construction context.** Reference CDM 2015, RICS, NRM, real cards/tickets where relevant.
8. **No em dashes.** Use commas, colons, or parentheses.
9. **2,000-3,000 words.**

## How to publish (manual or scheduled)

```
node scripts/publish-guide.mjs marketing/articles/<file>.md          # publish live
node scripts/publish-guide.mjs marketing/articles/<file>.md --draft  # publish as draft
```

The script upserts by slug, so re-running updates an existing article rather than duplicating it.
