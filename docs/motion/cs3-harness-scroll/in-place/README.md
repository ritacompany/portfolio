# The harness scroll in its place on the CS3 page

https://claude.ai/artifact/NVuf23g2jMYTDRsXdWafsV (slug ae193000-f126-49b2-988d-fbe3d473bbc0). Private.

One page: every section of his Master from the title to "Setting it up", the harness scroll in the line drawings, then a dashed box where the next section goes.

`build.mjs` makes it from two things it only reads: the built scroll page (`../line-art/scroll`) and the canvas files Main.dc.html and harness-a.dc.html, saved from his canvas. `story.js` is how the harness moves here, in place of version D of the scroll. `page.css` is the header, the type and the words beside the drawing. `enter.js` is how things arrive. Run `node build.mjs SCROLL/index.html CANVAS_DIR OUTDIR`, then the checks in `GATES.md`. Read the canvas afresh before each build, since the sections above are copied from it.

The header is his Framework CS Master (Figma file "Desktop 1 (MVP)", page CS, frame 6766:32812, read 30 Dec), with the words of this case study. "Design System CS" at 164 is 1357.4 px wide, a hair over the 1357 box in the frame, which is why it wraps in Figma; here it is set not to. Below 1440 it stays one line and shrinks to fit. The sections under it take the type, the rule between sections and the space above and below from the same master.

How things arrive follows `site/js/mondai-motion.js`, which is Haven's: text fades over 1.4 s, 0.15 s a line, pictures open from the top in 1.2 s, once each.

What differs from the scroll page on its own:

- The introduction is round 10, version A, picked 2 Jan 2027. The words and the parts each passage lights are in `opening.json`. The headline sits over the flat board; then, with the whole board on screen, three passages: all ten lit, the briefing and the checkpoint, the notebook and the final say. After that the ten names stand beside the whole board between visits and show how far the work has got. "There are ten parts to it." is gone.
- The cycle, the checkpoint, the final say and how it changes keep their round 8 words. The canvas has shorter ones he has not approved. So the canvas folder needs a third file, `harness-kept.dc.html`, which is `reference/design-system-cs/versions/harness-r9/round-8.dc.html` on `claude/cs3-what-the-harness-is`.
- How long words stay up waits for the chat "Portfolio: how long the text stays up on scroll" and his pick there.
- Words are cues, apart from the stretches of the drawing. They start while the camera goes in, stay the whole visit and change as it comes back out. They fade on the clock, never with the wheel.
- The camera goes into three parts, the ones with full text on the canvas: the cycle, the checkpoint and the final say. That was his call of 28 Dec. The other seven send their piece on the whole board and have no words of their own on the canvas.
- The pieces go one at a time (his note, 30 Dec). Going into a part, its own piece crosses to the middle and lands, then everything else fades, then the object makes its move.
- The drawing goes dark behind the words, so no line of it crosses them.
- The path shows on the whole board only, and the green slab that rode it is gone.
- The still start is gone, so nothing stops as the board arrives.
- Reduced motion works. The scroll page on its own stops with an error there; not fixed in that page.
