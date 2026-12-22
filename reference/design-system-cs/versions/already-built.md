# Already built, round 1 (19 Dec)

His ask, 19 Dec, on the canvas after "The system I designed" went into the Master (his words in `asks/APPROVED.md` A4):
a section between "The system I designed" and "Setting it up", a transition that says how many components there were
and the other parts already made and in use before the tokens work, "even though it wasn't tokenized". He also asked
for the layout of its visual. Block name for now: already built. It sits under the system I designed and above setting
it up, so its last line hands over to "The first thing I had to do was polish the token system".

## Points

Images the points need: at most one, made by him. Version C draws its visual in type, so it needs none.

- **P1. The size of the library when the tokens work began: 94 components.** CONFIRMED: `../NUMBERS.md` N22 baseline
  (1 Oct audit, 90 of 94 without a description); Mondai `design-system-ai/reports/efficiency-numbers/NUMBERS.md` N22.
  The count he asked for. Weighed: also printing 1,240 icon variants (Mondai `design-system-plan/DS-INVENTORY.md`, 15
  Oct) and 235 variables (N21); left out as trivia and as a muddle with setting it up (tactics walk, guard on cs-t11).
- **P2. What the components were, by library page:** buttons and chips, selection controls, input fields, cards and
  containers, lists, notifications, navigation, progress indicators, calendars, icons. CONFIRMED: Mondai
  `design-system-plan/DS-INVENTORY.md` section 2 (library pages, 15 Oct; the pages held before the tokens restructure
  of 14 Oct and were rebuilt one by one after). Branding, content, typography and grids pages are documentation, left out.
- **P3. Type and layout already in place: 18 text styles; one 12 column grid with page margins on its column edges.**
  CONFIRMED: N24 baseline (18 text styles, 1 Oct); Mondai `mondai/reference/DECISIONS.md` 23 Sep (margins on column
  edges); `realign/CONTEXT.md` Sep.
- **P4. The first features were built from it: the home screen, action items, cohorts and one to one peer matching.**
  CONFIRMED: N30 (MVP screens Cohorts, Peer Connect, Home, Action items read 21 Oct); N1 (Peer Connect handed off 26
  Sep); Mondai `peer-connect/README.md` line 25 (on demand one to one peer discovery). Journey Advisement left out: it
  was built while the tokens work began (N4).
- **P5. It grew one feature at a time, and none of it was tokenized yet.** His words, 19 Dec ("even though it wasn't
  tokenized"); the hero's "I built it for a small team shipping one feature after another ... tokens could wait".
  PARAPHRASE of his note.

Left out on purpose: what the library lacked (descriptions on 4 of 94, raw values): that is setting it up's ground and
would read as a fault (E13). No AI in this section.

Tactics walk: `tactics-already-built.md`. Section: cs-t11 Precision with its derivation, support re-t38 The oddly precise number;
runner up re-t39, which the blind reader ranked below the pick. Headline: re-t45 Serious content, casual delivery, support re-t38 The oddly precise number;
switched from cs-t16 after the blind reader picked re-t45 (his 18 Dec note against headlines that start on an ending).

## Version A · the library pages
Covers: P1, P2, P3, P4, P5.
Layout: intro row (headline left, body right); one wide image slot, the library's pages as they stood; the groups as a
ruled list in two columns with one line under it for type and grid.
Differs: opens on when and how big; the picture of the library carries the breadth.

## Version B · one screen built from it
Covers: P1, P2, P3, P4, P5.
Layout: one tall image slot on the left (one screen from a first feature), headline, body and the groups on the right.
Differs: opens on how the library grew; one real screen shows the parts in use; type and grid live in the body.

## Version C · the numbers drawn in type
Covers: P1, P2, P3, P4, P5.
Layout: intro row; three large figures in a row (94, 18, 12) with one caption each; the groups as a ruled list. No image.
Differs: opens on "before any of it was tokenized"; the visual is the count itself, set in type.

## Copy, round 1
Exact text in `already-built-r1.json`.

## Checks, round 1
- Tactics walk passes (`tactics.mjs check`: TACTICS OK). Blind readers: section chose the pick (cs-t11); headline chose
  re-t45 over cs-t16, so the headline pick was switched. Separate reviewer's two notes acted on (walk, Review).
- Independent humanizer review on Sonnet: flagged two beat headlines in B and C, a repeated fact in A and C, and a run
  of short closers in B. All rewritten before publish.
- Reader check, three Sonnet runs (`reader-check/built-r1/`, aggregate in `aggregate.txt`). Flags from two or more
  runs: "cohorts" unexplained (3 of 3, now "small peer groups", from Mondai `cohorts/source/STRATEGY-v3.md` line 5);
  "grew one feature at a time" and "none of it was tokenized yet" repeat the hero's paragraph one (2 of 3, both lines
  reworked; the tokenized line now lives only in C's headline, which carries his own framing). Q1 "states no decision"
  (2 of 3) stands: the prompt asks every block for a decision, and this block is the inventory he asked for, not a
  decision. Fixes not rechecked by a second round.
- Copy check passes; humanizer run as the skill in the publish turn; the canvas guard passed after B's wording was
  moved further from A (the guard's 70% overlap rule).
- Canvas: versions at y 2440, A at x -1520, B at -3040, C at -4560, notes above each, title note, Master note with the
  pick (C).

## His comments on C (19 Dec, on the canvas)
1. The 12 figure: "grid system should be part of the list nd this should be abut colors." Done: third figure is 89
   colours in the palette (CONFIRMED: Mondai `process/token-picker/before-after/SUMMARY.md` line 31, the 89 raw
   primitives before the 14 Oct restructure); Grid system added to the list (the library's grids page).
2. The body: "dont need this section". Removed.
3. The headline: "dont love that it gives a bit fo that Ai two beats thing also its weird to say 94 components here
   when that is in the body." Now one clause, no number: "Before the tokens work began, our first features were already
   being built from the library I'd designed for Mondai."
His hand edit kept: the 94 caption cut to "Components". He made a copy of C on the canvas ("Already built · C copy",
`built-c-ifur.dc.html`) and is rearranging it by hand; left untouched. Humanizer run as the skill; guard passed.
4. List label: "the components spand across a variety of categories ... better using humanier". Now "The components
   cover many kinds of parts".
5. "i feel like we should fix up this seciton so thtis is like at the end somehow?" The figures row moved to the end,
   after the list.
6. "we could make this and colors smaller than components number". 94 at 240px over half the row; 18 and 89 at 80px.
His C copy was a sketch he was playing with, and he took it off the canvas himself.

## Round 2 (19 Dec): C three ways, built, not yet on the canvas
His note, read as a list:
1. Use caps more: the type system now sets the parts and the labels under the big numbers in caps (Label/14 C).
2. No sources line: he doesn't source himself. Taken out of the Master's "The system I designed" too (his rule that a
   note applies wherever the same line appears).
3. Explore C through his other layouts, for example his rounded light quarter frames, or something else.
4. No strokes: hairline dividers are not part of his system.
Built in `already-built-r2/`: A quarter frames (light rounded frames, 94 over two quarters), B dark panels (each part a
Neutral 850 tile, numbers in one panel), C type only (parts as one caps line, numbers at full size). Same words in all
three; the layouts differ. Canvas guard changes in this round: capitals allowed on his 12 and 14 px label styles, and a
new refusal for solid hairline strokes on versions (tests in `.claude/hooks/tests/case-study-canvas-guard-cases.mjs`,
CASES_OK). Not published: the guard's word overlap rule refuses three versions that keep the same approved words,
and loosening it for a layout round needs his go.

## 22 Dec: into the Master
Version C's words went into the Master between "The system I designed" and "Setting it up" on Chadwick's message "okay lets start working from where we left off. if we settled a sectin move onto the next". It was not approved in so many words: every note given on it was in, and the next section was asked for. The hairlines came out and the labels went to capitals, as the 19 Dec notes asked. The height Chadwick set by hand on the canvas is kept. The sources line under "The system I designed" came out of the Master too. Layout stays for the end. The three round 1 artboards came off the canvas and are kept in `already-built-r1/`.
