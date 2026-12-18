# Brief: describe every visual on a design system case study page

You are cataloguing how published design system case studies show things visually. For each page id you are given:

- Page text: /tmp/claude-0/s/898371123191/scratchpad/vl/cap/<id>/page.txt (first line is the URL)
- Visual list: /tmp/claude-0/s/898371123191/scratchpad/vl/cap/<id>/items.json (one object per visual: file, src = public image URL, alt, head = nearest heading above it, cap = caption or next text, y = position on page in px)
- Screenshots: /tmp/claude-0/s/898371123191/scratchpad/vl/cap/<id>/NN.jpg. Open EVERY one with the Read tool and look at it. Never describe an image you did not open.

Write /tmp/claude-0/s/898371123191/scratchpad/vl/desc/<id>.json with this shape:

{
 "id": "<id>",
 "url": "<from page.txt line 1>",
 "title": "<page title as on the page>",
 "author": "<name(s) as printed on the page, or 'not stated'>",
 "kind": "portfolio" | "company" | "agency",
 "story": "<one sentence: what system this page is about and how it tells it, from page.txt>",
 "visual_strength": "<one sentence: what this page does well or badly visually, from what you saw>",
 "visuals": [
  {
   "file": "NN.jpg",
   "src": "<src from items.json, or empty>",
   "shows": "<one plain line: what the image actually shows, concrete (e.g. 'nine LCH and HSL colour ramps, 10 to 90, side by side')>",
   "composition": "<one of: spread, swatch grid, ramp, specimen, before and after pair, side by side variants, annotated screen, screen, screen wall, diagram, flow, table, code or text excerpt, close up, chart, motion, cover, illustration, photo>",
   "section": "<heading it sits under, from items.json head, cleaned>",
   "story_position": "<one of: opening, problem, starting point, foundations, components, structure and tokens, tooling and AI, checks, rollout, results, close>",
   "category": "<one from the list below>",
   "also": "<optional second category or empty>",
   "worth": 0 | 1 | 2 | 3,
   "note": "<optional: what is good about it as a way to explain a system, or why it is weak; say 'inferred' if you are guessing intent>"
  }
 ]
}

Categories (use these exact slugs):
starting-point (brand kit, what existed before, origin material), colour-ranges (full ramps, palettes, colour scales), neutrals-tints (grey or tinted neutral scales, surface or dark theme steps), type-specimen, grid-layout (grid, spacing, layout, sizing), iconography-illustration (icon sets, illustration systems), components-sheet (components isolated, state matrices, variants), components-in-context (real product screens built from the system), one-screen-many-contexts (same screen in several themes, brands, modes, densities), before-after, token-structure (token names, layers, variable panels, token tables), system-diagram (architecture, how libraries or layers relate), ai-tooling (prompts, agents, pipelines, rule files, code excerpts read by AI), checks-tests (tests, linters, audits, comparison tables of runs), results-metrics (charts, numbers, outcomes), process-timeline (phases, rollout, timelines), audit-inventory (screen walls, counts of what existed, inconsistency collections), docs-site (documentation pages), cover (hero image of the page), decorative (brand art, photos or logos that explain nothing about the system).

worth: 3 = a strong, reusable way to show a design system; 2 = solid; 1 = weak or generic; 0 = decorative, broken, blank, a portrait, a logo, or a duplicate. Be honest: most images are 1 or 2.

Rules: describe what you see, never guess what is not visible. If a screenshot is blank or broken, say so and set worth 0. Do not invent a URL. No em dashes, en dashes or double hyphens anywhere in what you write; no Oxford commas; sentence case. Return only a short line per page when done (id, number of visuals, how many rated 3).
