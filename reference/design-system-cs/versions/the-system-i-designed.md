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

## Round 3 (18 Dec): the starting story, from his notes
His notes on round 2, read as a list (his words in `asks/APPROVED.md` A4, 18 Dec):
1. This section shows exactly what was there in the beginning.
2. Open on him as founding designer: when he joined, all that existed was an idea and the beginning of a brand, made by the
   brand designer (role only, no name).
3. The green button already existed (used on social media); green was meant to be the central colour driving the product.
4. The palette's base colours were green, magenta, teal and orange. He created the rest: all the shades.
5. Roles don't need defining here: say what was there and how it's used.
6. Show visual judgment: all the blacks and neutrals carry a very soft tint of green for uniformity.
7. Two typefaces came with the brand; he added the mono.
8. Green given a strong voice.
9. Essences of brutalism in a modern, clean, product forward interface; not a brutalist system.
10. Images: later, from a reference library a separate research session builds (step 11).
11. A new session researches strong design system case studies and builds a categorised library of their imagery.
New points P6 (founding designer, idea and the beginning of a brand: his words 18 Dec), P7 (green tinted neutrals: his
words 18 Dec; Mondai design system README, "pale green tinted text"), P8 (brutalism kept clean: his words 18 Dec;
`realign/CONTEXT.md` brutalist direction 2024). P1 updated: green button (used on social posts), base colours green,
magenta, teal and orange (his words 18 Dec). P2's role detail (magenta for carried work) dropped on his note 5.
Copy in `the-system-i-designed-r3.json`.
Checks, round 3: humanizer as the skill; copy check CS2COPY_PASS; reader check three Sonnet runs (`reader-check/system-r3/`).
Flags from two or more runs, all fixed: A's "I built the system from there" restated the hero (headline now ends on the
start of a brand); B's grid line had no lead in (dropped, his notes did not ask for layout here); C's "Nothing yet" row was a
fragment and the green tinted neutrals sat under "four base colours" (now one row, "What I added": the neutrals and the
feel). Single run flags also fixed: B "each with work of its own", A mono "structure" (now: mono labels head each page,
region and card, Mondai DECISIONS.md 26 Sep), C "the kit" label (now "From the brand"). Fixes not rechecked. Headlines
three lines in a local render; guard passed.
Visual reference library: a separate session builds it (session_01NtNprrpCmrKAGE8wjDGGp8, branch claude/cs3-visual-library).

## Round 4 (18 Dec): openers and where each fact lives
His notes on round 3, read as a list:
1. The intro paragraph should set up the display, not list the colours; the colours are shown and named in the main body. Keep it, adjust it, fluff it slightly with humanizer.
2. The openers don't carry what he said: joining as founding designer when all that existed was an idea and the beginning of a brand.
3. Things are said twice; information isn't distributed.
His hand edit on the canvas kept: "social posts" is now "social marketing".
Changes: every headline now carries the founding designer opener. The intro paragraph only sets up the pieces in
general terms. Each specific (the button, the four base colours, neutrals, the typefaces, the feel) is named once, in the
display. A has five parts now (button, colour, neutrals, type, feel). Version files now load the fonts uploaded to the
new canvas (they were pointing at the old canvas's uploads).
Checks: humanizer as the skill; copy check pass; reader check three Sonnet runs (`reader-check/system-r4/`): one flag
from two runs (C's intro repeated its headline), fixed; single run flags fixed (C "The neutrals and the feel." fragment).
Headlines three lines in a local render with Satoshi loaded; guard passed. Copy in `the-system-i-designed-r4.json`.

## Round 5 (18 Dec): the idea is not his
His note: "the idea is michaels not my own this feels a bit off but its getting better." Headlines rewritten so they no
longer say he started with or owned the idea: Mondai "was still an idea" when he joined. No name in the copy (no colleague
names). Open: whether to credit the idea by role (founder or CEO); Michael's role is not in the record. Copy in
`the-system-i-designed-r5.json`. Checks: humanizer as the skill; copy check pass; three lines in a local render; guard
passed. Reader check not rerun (headlines only).

## Round 6 (19 Dec): rebuilt on the tactics walk
His notes: "turning them something a team could build every screen from" is not a thing, an unrelated idea; and every
section should use the tactic and case study tactic banks.
Tactics walk: `tactics-the-system-i-designed.md` (TACTICS OK). Section pick cs-t12 Before and after asserts a cause, support
re-t37 Show the artifact, skip the adjective; runner up cs-t33. Headline pick cs-t16 Put the decision in the stress
position, support cs-t27 Put the agent in the sentence; runner up re-t45. Blind readers chose both picks.
What changed: the kit beside one Mondai screen today; every part goes from what the brand gave to what he designed;
captions say only what the image shows; green and the tinted neutrals get the fuller line (anti cs-t48); the intro only
sets up; the unrelated line is gone; headlines end on the start state. Neutrals and feel are marked "Added" (no claim about
what the kit lacked). His A edits kept: his intro's first sentence; his headline edit "as them founding designer" read as
"their". Versions B and C were replaced without a fresh read; his edit count pointed at A only.
Copy in `the-system-i-designed-r6.json`. Checks: humanizer as the skill; copy check pass; guard passed after the parts were
reworded per version; local render. Reader check not rerun on round 6.

## Round 7 (19 Dec): A only, refined
His notes, read as a list:
1. Go with A; refine only A for now (B and C off the canvas).
2. The intro: the brand designer started the foundation of Mondai's brand identity, a few brand elements he used as the
   base to develop the product. Respect her work (never sound like she had little), imply little was there without saying
   it, imply he built part of the branding without claiming it.
3. Work the feel into that paragraph, in new words: a brutalist hint inside a modern, familiar, customer facing product.
   Don't repeat it elsewhere (the Feel part is gone from the display).
4. Images: a new session finds how a brand system's very beginning is shown visually (session_01NtNprtau8DMg9ZPdbYNaEv,
   branch claude/cs3-brand-start-visuals).
5. A new session searches the swipe repo for ways to lay out the kit image, maybe a small bento, with labels and a few
   supporting notes (session_01NtNprtZdj9gUYWx3K6RfpU, ritacompany/Swipe branch claude/cs3-starting-kit-layouts).
Copy in `the-system-i-designed-r7.json`. Checks: humanizer as the skill; copy check pass; local render; guard passed.

## Round 8 (19 Dec): A, intro in his words and what he added
His notes, read as a list:
1. Intro: a few brand elements forming the foundation of Mondai's identity, an initial guide to building Mondai's identity
   from a product perspective.
2. Cut "I used them as the base for the product and grew everything a product needs around them" (reads as AI).
3. Mono labels were his addition, so they can't stand as an example of the brand's feel in the intro.
4. A place for what he added: the mono font and why; a blue taken from the system, because teal and green read alike for
   many people (thin lines like a border, depth, a lot of it on screen), an accessibility call that shows him shaping
   decisions. His own colour vision is background, not copy.
Changes: the display splits into "From the brand" (green, colour, type) and "What I added" (green tinted neutrals, mono,
blue). The added band sits inside this section; it can lift out as its own short section if he wants.
Sources: blue, his words 19 Dec; Mondai DECISIONS.md 15 Dec (Blue 400 added to the calendar; colour blindness noted there
for blue and magenta). INFERENCE: "from the wider palette" (his "I pulled that from the system"). Mono headers: DECISIONS.md
26 Sep.
Copy in `the-system-i-designed-r8.json`. Checks: humanizer as the skill; copy check pass; local render; guard passed.

## Approved, 19 Dec
His words, 04:49: "this is perfect now just need to settle the layout thing. but we can start that in a new session."
Round 8 version A, word for word as it stood on the live canvas, with his hand edit "a soft touch of brutalism"
(`the-system-i-designed-r8.json`). It is in the Master between the hero and "Setting it up", which moved down. The A
artboard and its notes are off the canvas; one note above the Master says the written part is final and the layout and
the two images wait for him. The two image slots (the starting kit, one Mondai screen today) stay placeholders.
Open, his: the layout of this block and its images; whether "What I added" lifts out as its own short section.
Checks: humanizer run as the skill in the publish turn (copy unchanged; the note is new); canvas guard passed on publish.
Reader check on rounds 6 to 8 still owed.
