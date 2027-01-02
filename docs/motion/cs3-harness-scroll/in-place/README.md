# The harness scroll in its place on the CS3 page

https://claude.ai/artifact/NVuf23g2jMYTDRsXdWafsV (slug ae193000-f126-49b2-988d-fbe3d473bbc0). Private.

One page: every section of his Master from the title to "Setting it up", the harness scroll in the line drawings, then a dashed box where the next section goes.

`build.mjs` makes it from two things it only reads: the built scroll page (`../line-art/scroll`) and the canvas files Main.dc.html and Master-2.dc.html, saved from his canvas. `story.js` is how the harness moves here, in place of version D of the scroll. `page.css` is the header, the type and the words beside the drawing. `enter.js` is how things arrive. Run `node build.mjs SCROLL/index.html CANVAS_DIR OUTDIR`, then the checks in `GATES.md`. Read the canvas afresh before each build, since the sections above are copied from it.

The header is his Framework CS Master (Figma file "Desktop 1 (MVP)", page CS, frame 6766:32812, read 30 Dec), with the words of this case study. "Design System CS" at 164 is 1357.4 px wide, a hair over the 1357 box in the frame, which is why it wraps in Figma; here it is set not to. Below 1440 it stays one line and shrinks to fit. The sections under it take the type, the rule between sections and the space above and below from the same master.

How things arrive follows `site/js/mondai-motion.js`, which is Haven's: text fades over 1.4 s, 0.15 s a line, pictures open from the top in 1.2 s, once each.

What differs from the scroll page on its own:

- The introduction is round 10, version A, picked 2 Jan 2027. The words and the parts each passage lights are in `words.json`. The headline sits over the flat board; then, with the whole board on screen, three passages: all ten lit, the briefing and the checkpoint, the notebook and the final say. After that the ten names stand beside the whole board between visits and show how far the work has got. "There are ten parts to it." is gone.
- All the words of the harness are in `words.json`, approved 2 Jan 2027 and in his Master. The canvas folder for a build and its checks needs `Main.dc.html` and `Master-2.dc.html`, the second Master frame. `harness-a.dc.html` on the canvas is an old copy: never read it. The cycle now has one passage, so its two lit steps went with their words; the light comes on at MY REVIEW, which is what the words are about.
- Two kinds of stop (his question, 2 Jan). A short stop has one thing to say: the camera leans in, its neighbours stay in view, the object moves once, about 5 screens. A section has more than one: the camera goes all the way in, everything else goes dark and the picture or the words change, 8 screens and up. Which one a part gets depends on how much it has to say, decided when it is written. `SHORT` and `CLOSE` in `story.js` say which is which. The briefing is a short stop with stand in words, to feel the difference; a button goes to it and then to the checkpoint. The other six still only send their piece.
- How long words stay up waits for the chat "Portfolio: how long the text stays up on scroll" and his pick there.
- Words are cues, apart from the stretches of the drawing. They start while the camera goes in, stay the whole visit and change as it comes back out. They fade on the clock, never with the wheel.
- The camera goes into three parts, the ones with full text on the canvas: the cycle, the checkpoint and the final say. That was his call of 28 Dec. The other seven send their piece on the whole board and have no words of their own on the canvas.
- The pieces go one at a time (his note, 30 Dec). Going into a part, its own piece crosses to the middle and lands, then everything else fades, then the object makes its move.
- The drawing goes dark behind the words, so no line of it crosses them.
- The path shows on the whole board only, and the green slab that rode it is gone.
- The still start is gone, so nothing stops as the board arrives.
- Reduced motion works. The scroll page on its own stops with an error there; not fixed in that page.
