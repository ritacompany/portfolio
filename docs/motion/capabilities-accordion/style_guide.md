# About row accordion style guide

Live motion (a scroll scrub on the page). The clips in output/motion are for his review only, per the
video first rule.

## Design (his)

His Branch 1 homepage: MVP file 5RO0m4bYYrTvbiaOgaU3tI, CS page, section "Branch 1 and 2", row 6576:6789
(Branch 2 has the same row, 6581:7290). Everything on the page comes from that row: the copy, the
uppercase Display/96 titles, the Label/12 C pills, Body/16 descriptions, the 115 by 172 cards, the
outlined ABOUT pill and its arrow (exported from the frame), the Neutral/700 and Neutral/675 lines and the
629 of 1440 box width.

- ABOUT box (6576:6791): stays put. It is the left column that stands in for Reform's Start a Project panel
  at the other end.
- DSGN GUY box (6576:6795): the box that animates.
- NORMIE box (6576:6807): starts cut off at the right edge and slides in as DSGN GUY closes.
- The row's fourth box (6576:6819, a second NORMIE with other pills) is left out: he named two boxes beside
  ABOUT.
- NORMIE's description in Figma is the same text as DSGN GUY's. Kept as set.

## Motion reference

Reform Co's About page, "Our capabilities" section (https://www.reformcollective.com/about, read 5 Dec
2026) from their shipped code, measured at 1440 by 900:

- The section pins for one screen of scroll; GATES timeline, `scrub: true`, `ease: "linear"`, 3 units per
  tween. Units 0 to 3 hold, then each panel narrows in turn from 615 to 223 px while its top block and
  description fade from 1 to 0 on the same span. The card never fades. Text is clipped, never reflowed.
- 75 px of scroll per unit at 900 tall (8.33vh).
- On mobile their timeline is not built.

## What we take

- The mechanic: hold, then the box narrows with its words fading on the same span, linear, scrubbed
  straight from the scroll position, card staying, the next box filling.
- The pace: 8.33vh of scroll per unit. One closing box makes 6 units, a 50vh pin.
- Clipping, not reflow.

## What we change

- A closed box is its card plus the box's own 36 px padding each side, 187 px, not Reform's 223: the card
  sits in the closed box exactly as it sits in the open one.
- Boxes scale with the page (629 of 1440 wide); the card, type and padding stay at their Figma sizes.
- Only the desktop grid (1200 and up) pins and moves. Below that, and with reduced motion, the boxes stack
  and nothing moves: at tablet widths two 629 boxes cannot sit beside ABOUT without crushing the text.
- At the end NORMIE keeps its own width (629 of 1440), so at 1440 it runs 5 px past the screen edge.

## Curve

Linear, as theirs. Lenis softens the scroll itself on the live page.

## Banned

As motion-rules.md. No fade on the cards, no reflowing text, nothing moving on ABOUT.
