# Final motion pass: style guide (audit, 28 Nov)

Live motion. This is not a new piece: it is the system as shipped on home, Haven and the framework case study,
written down so the review has one reference. Where a page's own motion plan says more, that plan wins
(docs/motion/mondai-motion/, docs/motion/site-cursor/, docs/motion/week-carousel/).

## What every page should share (motion-patterns.md)
- Smooth scroll: Lenis, lerp 0.1, wheel multiplier 1. Off with reduced motion.
- Text: fades in place, no rise, 1.4 s, power1 out (quad out), when the block is 100 px inside the screen,
  once. Items in one block step 0.15 s apart, at most five steps.
- Arrival: anything on screen at load waits 0.35 s for the first paint. Anything already scrolled past shows at once.
- Media: the curtain. The frame opens top to bottom while the picture settles from 1.3 to 1 (flat browser
  screens on the framework page from 1.08, his pick 12 Nov), 1.2 s, Power3 in out, once any pixel shows.
  Home has no media entrance (his call, 16 Nov).
- Hover: link highlights are instant, in and out (his ruling, 9 Nov). Hover never moves or reflows text.
  Anything a hover or click triggers starts responding inside 0.4 s.
- Cursor: one site cursor on every page, a 24 px Neutral/100 dot on a 400, 30, 1 spring; the Learn more pill
  over the home work cards from 1200 up.
- Reduced motion: nothing moves, nothing is hidden.

## What not to take
- Rising text, word or line splits, scroll lit text (rejected, motion-patterns.md).
- A second scroll library or smooth scroll.
