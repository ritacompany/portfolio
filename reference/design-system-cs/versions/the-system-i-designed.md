# The system I designed, round 1 (18 Dec)

His go, 18 Dec ("yes" to starting this block). Outline A4 section 3 as changed block by block: his design only,
grown from the starting kit into Mondai's own look (17 Dec note: the starting kit is its own section, "what we
started with, where we are now"). It sits under "Setting it up" in the Master, which ends on the pickers offering only
tokens named for their job. Nothing about AI here: the outline keeps this block to his design as design.

## Points

Images the points need: two. The starting kit laid out on its own, and one ordinary Mondai screen today. He makes both.

- **P1. Where it started.** He was handed a CTA button, a colour palette, four brand images and two typefaces, Heebo
  and IBM Plex Sans; he added IBM Plex Mono later. CONFIRMED: `../ANSWERS.md` item 4 (his words); `realign/CONTEXT.md`
  "2024 to 2025, the start".
- **P2. Colour.** Decided: dark only; green is the one accent, for action and attention; magenta second, for work carried
  into the next week. Weighed: orange (already alerts) and red (already errors) for carried work; magenta won because
  carrying work over is not a mistake and it sits softer with the green and black. CONFIRMED: his words 28 Apr and 6 May
  (`realign/CONTEXT.md`); Mondai DECISIONS.md 2 Oct ("It's dark only").
- **P3. Layout.** Decided: one 12 column grid with page margins on column edges, so content stays on the grid at every
  margin. Weighed: margins that did not land on column edges (the 40/80/160 set). CONFIRMED: Mondai DECISIONS.md 23 and
  26 Sep. No pixel values on the page (his 18 Dec note against specific numbers).
- **P4. Components.** Decided: outside a container a button is one or two columns wide, never sized to its label; chips and
  badges are one component with two variants, each with a written use. Weighed: buttons that hug their label (edges fell
  between columns and broke resizing). CONFIRMED: Mondai DECISIONS.md 25 Sep amended 26 Sep; `realign/CONTEXT.md` 25 Apr.
- **P5. Type.** Decided: Heebo for words, IBM Plex Mono (his addition) for labels and figures, sentence case throughout.
  CONFIRMED: `../ANSWERS.md` item 4; `realign/CONTEXT.md` May to Jun (sentence case); Mondai DECISIONS.md 26 Sep (mono
  labels).

Left out on purpose: tokens and AI (the block above and the ones after), pixel values, the brochure site's lighter system.

## Version A · before and after, four numbered parts
Covers: P1, P2, P3, P4, P5.
Layout: intro row (headline left, body right); two image slots side by side (the kit, Mondai today); four sub points in a row.
Differs: the kit and today shown as a pair, then each part in equal weight.

## Version B · colour gets the room
Covers: P1, P2, P3, P4, P5.
Layout: intro row; one large image (Mondai today) left with three colour rules beside it; the kit image small; grid, components and type as one short row under.
Differs: colour leads and takes most of the block, as the outline asks ("colour given the most room").

## Version C · what each piece became
Covers: P1, P2, P3, P4, P5.
Layout: intro row; a two column table, each kit piece on the left and what it became on the right, the grid as the row the kit had nothing for; one image slot under (the kit pinned beside today's screen).
Differs: told as a map from the kit to today, piece by piece.

## Copy, round 1

See `the-system-i-designed-r1.json` for the exact text on the canvas.

## Checks, round 1
- Humanizer run as the skill on every line, the same turn as the publish.
- Copy check: CS2COPY_PASS (dates taken out of the source lines first).
- Reader check, three Sonnet runs (`reader-check/system-r1/`). Flags given by two runs: "starting kit" used before it is
  defined in B and C (headlines rewritten to "the brand kit Mondai started with" and "the kit Mondai started with"); the
  kit image in B sat under the black colour rule (moved to the row with layout, components and type). One run each:
  "work carried into the next week" read as a product term (made "unfinished work carried into the next week"); B body
  "work the same way" vague (rewritten). Fixes not re checked by a second round.
- Headlines three lines at 720, checked in a local render; guard passed on publish.
- Canvas: https://claude.ai/artifact/Nyi4rbxNHDv2oHaW3j9fY5, versions at y 2100 left of the Master.

## Round 2 (18 Dec): moved up to the first section under the hero
His note: it should come first, as the foundation, before setting it up (A4). Bodies rewritten so each reads straight
after the hero: the system is what the small team built every screen from. Headlines, sub points and layouts unchanged.
Copy in `the-system-i-designed-r2.json`. Checks: humanizer as the skill; copy check CS2COPY_PASS; guard passed. Reader
check not rerun (only the body lines changed). Versions now sit at y 1100, between the hero and setting it up.
