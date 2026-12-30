# The harness scroll in its place on the CS3 page

https://claude.ai/artifact/NVuf23g2jMYTDRsXdWafsV (slug ae193000-f126-49b2-988d-fbe3d473bbc0). Private.

One page: every section of his Master from the title to "Setting it up", the harness scroll in the line drawings, then a dashed box where the next section goes.

`build.mjs` makes it from two things it only reads: the built scroll page (`../line-art/scroll`) and the canvas files Main.dc.html and harness-a.dc.html, saved from his canvas. `story.js` is how the harness moves here, in place of version D of the scroll. Run `node build.mjs SCROLL/index.html CANVAS_DIR OUTDIR`, then the checks in `GATES.md`. Read the canvas afresh before each build, since the sections above are copied from it.

What differs from the scroll page on its own:

- The pieces go one at a time (his note, 30 Dec). The moment where all ten went to the middle at once is gone. Going into a part, its own piece crosses to the middle and lands, then everything else fades, then the object makes its move. The seven parts with no close visit send theirs one by one on the whole board, one screen of scroll each.
- The path shows on the whole board only. It is gone early on the way into a part and comes back once the board is back. The green slab that rode it is gone, so the page ends with the path closing and the middle screen turning green.
- The still start is gone. The page above the board does that job, so nothing stops as the board arrives.
- Every word beside the drawing is on the canvas. A part goes by its canvas name ("The cycle", without "Loop engineering"). The safety net and the briefing have no sentence on the canvas, so they show their name alone, held as long as before.
- The sections above are the canvas's own size at 1440 (4443 tall, the same as there). The canvas is one width only, so how they fold on smaller windows was made here.
- Reduced motion works. The scroll page on its own stops with an error there; not fixed in that page.
