# Works section motion: style guide

Kind: live. Shown to Chadwick first as four films next to each other, then live on a copy of the real home page.
Their ask, 29 December: "more animations on the works section. including things like things that change within this laptop frame and a consistent movement behavior."

## Reference
- The live section: `site/css/work-grid.css`, `site/js/work-grid.js`, `site/js/work-devices.js`.
- Chadwick's green picture, `site/assets/work/laptop-screen.webp`, and their laptops from `prototypes/laptop-designer/`.
- The Framework case study's own screens in `site/assets/framework/`.
- Patterns from `.claude/motion-patterns.md`: stagger, text fades in place, origin aware, interruptible.

## What to take
- The laptop's own hover numbers (9.4 degrees, 113.5 percent, 668 ms, quart out). They were felt and chosen, so they become the rule for all three cards.
- The picture as it is. It can be uncovered, moved, cut into strips or zoomed into. It is never drawn again.

## What not to take
- No rising text, no light following the scroll across words, no bounce on text, no endless loop.
- No invented product screens: only crops of the ones already in the case study.
- The cursor and its label are another session's.

## Reduced motion
Everything at rest, the green picture on the screen. Hover changes the card's colour and nothing else.
