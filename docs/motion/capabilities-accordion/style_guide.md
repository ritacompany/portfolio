# About row accordion style guide

Live motion (a scroll scrub on the page). The clips in output/motion are for his review only, per the
video first rule.

## Design (his)

His Branch 1 homepage: MVP file 5RO0m4bYYrTvbiaOgaU3tI, CS page, section "Branch 1 and 2", row 6576:6789
(Branch 2 has the same row, 6581:7290). Everything on the page comes from that row: the copy, the
uppercase Display/96 titles, the Label/12 C pills, Body/16 descriptions, the 115 by 172 cards, the
outlined ABOUT pill and its arrow (exported from the frame), the 629 of 1440 box width. Every line between
and above the boxes is Neutral/700 (his call, 5 Dec: the frame's Neutral/675 line left of DSGN GUY read as
a different colour); the last box meets the screen edge with no line.

- ABOUT box (6576:6791): behaves like the others (his call, 5 Dec): it closes first, to the same 187
  (scaled) as DSGN GUY so the closed columns match. No card (his call, 5 Dec, round 4: "it just seems
  pointless").
- DSGN GUY box (6576:6795): closes second.
- NORMIE box (6576:6807): starts cut off at the right edge and closes third, like the others.
- End panel: Reform's blue "Start a project" panel, as a fourth box in the row (his call, 5 Dec: "the
  original had a blue panel and it came at the end... It's literally just a panel"). White (Neutral/000)
  and blank for now ("I haven't decided what I want to put there yet"). It starts off the screen, slides in
  as DSGN GUY and NORMIE close, and fills what the three closed boxes leave. This also fills the screen at
  the end (his "it's not filling the screen").
- A small ABOUT label sits above the row at the top left, in the place of Reform's "Our capabilities" label
  (his call, 5 Dec). Heading/20 in normal case (round 4), scaled with the section.
- The row's fourth box (6576:6819, a second NORMIE with other pills) is left out: he named two boxes beside
  ABOUT.
- NORMIE's description in Figma is the same text as DSGN GUY's. Kept as set.

## Motion reference

Reform Co's About page, "Our capabilities" section (https://www.reformcollective.com/about, read 5 Dec
2026) from their shipped code, measured at 1440 by 900:

- The section pins for one screen of scroll; GSAP timeline, `scrub: true`, `ease: "linear"`, 3 units per
  tween. Units 0 to 3 hold, then each of the three capability panels narrows in turn from 615 to 223 px
  while its top block and description fade from 1 to 0 on the same span, and the blue "Start a project"
  panel slides in from the right and fills the rest. 12 units in a 200vh section. The card never fades. Text is clipped, never reflowed.
- 75 px of scroll per unit at 900 tall (8.33vh).
- On mobile their timeline is not built.

## Viewport behaviour (measured on their live site at 1440 by 900 and 700 and 1100, 1280 by 800, 1920 by 1080, 1200 by 900 and 1024 by 768)

- From 1200 wide up every size is its 1440 value times the page width over 1440: at 1920 their panels are
  820 wide (615 times 1.33), at 1280 they are 547. Below 1200 (1024 measured) the 1440 values are used as is
  and the timeline still runs.
- The pinned block is 100vh. Label and row sit at the bottom of the screen, the label 40 (scaled) above the
  row and inset 36 (scaled).
- The row is 700 (scaled) tall and shrinks to what is left on a short screen: at 1440 by 700 it is 646, at
  1440 by 1100 still 702.

## What we take

- The mechanic: hold, then each box narrows in turn with its words fading on the same span, linear,
  scrubbed straight from the scroll position, cards staying, the end panel filling. ABOUT, DSGN GUY,
  NORMIE.
- The pace: 8.33vh of scroll per unit; 12 units (hold 3, three closings of 3) is a 100vh pin in a 200vh
  section, as Reform's.
- The viewport behaviour above, with our sizes: boxes 629, row 715, padding 36 by 48, card 115 by 172, all
  times the scale.
- Clipping, not reflow.

## What we change

- A closed box is its card plus the box's own 36 padding each side, 187 (scaled), not Reform's 223.
- On a short screen their row pushes the label to the very top edge. Ours keeps a 40 (scaled) gap above the
  label too, so the row gives way first and the label is never cut.
- Phones (under 768) and reduced motion: nothing pins or moves, the boxes stack.
- The end panel is white and blank, not Reform's blue with copy.
- The pill labels never drop under 12 px (the smallest size in his type scale), where the scale would take them
  to 10 to 12 px on screens 1200 to 1440 wide.

## Curve

Linear, as theirs. Lenis softens the scroll itself on the live page.

## Banned

As motion-rules.md. No fade or movement on the cards, no reflowing text.
