---
title: "Convert take-off quantities into pack sizes for ordering"
slug: "convert-take-off-quantities-into-pack-sizes"
summary: "Turn net take-off quantities into whole packs, pallets or lengths for ordering, with the waste allowance and rounding shown so you can check every line."
roles: [estimator, procurement-manager]
task: "takeoff"
contractForms: []
tool: "any"
timeByHandMins: 60
timeWithAiMins: 20
difficulty: "beginner"
riskIfWrong: "low"
relatedWorkflow: ""
relatedPage: ""
sourceKind: "owen"
sourceUrl: ""
sourceLabel: ""
status: "approved"
---

## When to use it
When you have a measured take-off in net quantities (m2, m, m3, number) and need an order list in the units suppliers actually sell: packs, pallets, bags, rolls, lengths or sheets. It suits materials orders for a package or a phase, where the sums are simple but there are a lot of lines and it's easy to round one the wrong way or forget the waste allowance.

## Prompt
You are an experienced UK construction estimator helping a buyer turn a take-off into a materials order list. The take-off is measured net, in line with NRM2 unless I say otherwise.

I will give you three things:
1. The take-off: item, description, net quantity and unit.
2. The supplier's pack details for each item: what one pack, pallet, bag, roll, length or sheet contains, and its coverage where that applies. These come from my supplier's current data sheet or quote.
3. The waste allowance I want to use for each item, as a percentage.

For each item, work out the order quantity and return a table with these columns: Item, Net quantity, Unit, Waste allowance (%), Quantity including waste, Pack size or coverage, Packs needed before rounding (to two decimal places), Packs to order (rounded up to a whole pack), Surplus after rounding, Notes.

Rules:
- Only use the pack sizes, coverage rates and waste allowances I give you. Do not use typical or remembered figures for any product.
- Where a pack size, coverage rate or waste allowance is missing, leave the order quantity blank, write "Need from supplier" or "Need from you" in Notes, and list the item under a heading "Gaps to fill" below the table.
- Where the take-off unit and the supplier's unit don't match (for example m2 measured but sold by the linear metre or by weight), show the conversion you used and the figure it relies on. If I haven't given that figure, treat it as a gap.
- For items sold in fixed lengths or sheets, do not assume offcuts can be reused. Flag these in Notes so I can check the cutting.
- Always round up, never down. Show the working so I can check each line.
- Flag any line where the rounding leaves a surplus of more than half a pack, so I can decide whether to order differently.
- Do not add prices, lead times or delivery charges. Use UK spelling.

Take-off:
[PASTE TAKE-OFF]

Supplier pack details:
[PASTE PACK SIZES AND COVERAGE]

Waste allowances:
[PASTE WASTE ALLOWANCE FOR EACH ITEM]

## What it produced
A table with one row per take-off item showing the net quantity, the quantity with waste added, the packs needed before rounding and the whole number of packs to order, with the surplus alongside. Under it, a "Gaps to fill" list of the items where a pack size, coverage rate or waste allowance was missing, and notes against the lines sold in fixed lengths or sheets and the lines where rounding left a large surplus.

## What you still check
- Pack sizes and coverage rates against the supplier's current data sheet or quote. They change between manufacturers and product ranges.
- The waste allowance for each item suits the job: the layout, the cuts, and who is fixing it.
- The arithmetic on a few lines by hand, including at least one unit conversion.
- Fixed lengths and sheets against the drawings, because the right number depends on the cutting, not just the total.
- Minimum order quantities, full pallet rules and what can be returned, before you place the order.

## Steps
1. Export the take-off and gather the pack details from the supplier's quote or data sheets.
2. Run the prompt, then fill the "Gaps to fill" list and run it again for those lines.
3. Check a sample of lines by hand, then use the table to build your purchase order.
