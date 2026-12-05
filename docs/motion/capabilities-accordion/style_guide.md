# Capabilities accordion style guide

Live motion (a scroll scrub on the page). The clip in output/motion is only for his review, per the video
first rule.

## Reference

Reform Co's About page, "Our capabilities" section (https://www.reformcollective.com/about, read 5 Dec
2026). Read from their shipped code (Next.js chunk for the About page) and measured in a headless browser at
1440 by 900, so nothing here is guessed from a recording:

- The section is 200vh tall; its inner block is 100vh and pins from "top top" to "bottom bottom", so the pin
  lasts one screen of scroll. GSAP timeline, `scrub: true` (no lag), `ease: "linear"`, every tween 3 units.
- Four panels in a row that overflows the screen: three capability panels 615 px wide and a 697 px blue
  "Start a Project" panel. The row is `overflow: hidden`, so the third panel is cut off at the right edge.
- Timeline, 12 units over the pin: units 0 to 3 hold; 3 to 6 panel 1 narrows from 615 to 223 px; 6 to 9
  panel 2 does the same; 9 to 12 panel 3. While a panel narrows, its top block (title and tags) and its
  description fade from opacity 1 to 0 on the same span. The card (a 130 by 180 illustration) never fades,
  so a closed panel shows only its card.
- Panel content keeps its own width (title block 525 px) while the panel narrows, so text is clipped by the
  panel edge, never reflowed.
- Measured: 900 px of pin at 900 tall is 75 px of scroll per unit. Panel 1 was 484 px wide at scroll 2200
  (a third of its span), which matches a linear tween.
- On their mobile layout the timeline is not built: panels stack and nothing moves.

## What we take

- The mechanic exactly: hold, then each panel narrows in turn with its words fading on the same span,
  linear, scrubbed straight from the scroll position, cards staying.
- The scroll pace: 75 px of scroll per unit at 900 tall, written as 8.33vh per unit.
- Clipping, not reflow, while a panel narrows.
- No motion on phones.

## What we do not take

- The fourth "Start a Project" panel (his call, 5 Dec). With three panels the last one, Development, never
  closes: it grows to fill what the first two give up. The timeline is therefore 9 units (hold 3, two
  closings of 3), and the pin is 75vh so each unit is still 8.33vh of scroll.
- Their grid. Panel edges sit on our grid: the centre of a gutter in the 12 column grid (8 on tablet). Open
  panels are 5 grid units (4 on tablet), closed panels 2 units, where a unit is one column plus one gutter.
  At 1440 that puts the dividers at 603 and 1187 px at the start (theirs: 615 and 1230) and at 253 and 487
  px at the end. Panel content starts on a column edge (the grid margin for panel 1, half a gutter inside
  the others).
- Their type, colour and illustrations. Ours: Heading/64 titles, Label/14 pills, Label/14 C description,
  the page black with Neutral/700 lines as on the About rows. Cards are a plain outlined frame with a short
  label; their drawn icons are theirs and are not copied.
- Their copy. The titles, tags and descriptions in the lab page are their words, kept only as scaffold so
  the text lengths match. Not shippable: his own three capabilities and copy replace them before this goes
  on the site.

## Curve

Linear on each span, as theirs. Our scroll scrub rule asks for sine in out to avoid a steep curve; linear is
not steep, and he asked for it as they have it. Live, Lenis already softens the scroll itself.

## Reduced motion

Nothing pins and nothing moves. On tablet and desktop the three panels sit side by side in equal thirds with
everything visible; on phones they stack, as on every phone.

## Banned

As motion-rules.md. No parallax on text, no fade on the cards, no reflowing text.
