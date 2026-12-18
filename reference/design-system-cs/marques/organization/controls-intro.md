# Concept animation editor: the controls

Every part of a concept visual Chadwick may want to change, grouped the way the editor should show them, each with a
range, a unit and the value her page uses. The same list is in `controls.json` for the Editor session to load; this
file is generated from it by `build-controls-md.mjs`, so edit the JSON and rebuild.

Read from nayaramarques.com/design-system on 18 Dec 2026, in Playwright at 1440 and 390 wide: computed styles, the
inline SVG of her three chapter figures, the cover's step data and the page scripts that play them.

**Source column.** measured: read from computed styles, the page SVG or the page scripts. estimate: read off the
raster cover image at 2x, not from code, so within a pixel or two. inferred: my reading, not a value on her page.

**Units.** Lengths are CSS px at the drawing's own size. Times are the real milliseconds the page plays. Her chapter
figures are authored in shorter times and stretched by a slow factor of 1.9, so each step holds about 2 s;
the table already gives the stretched value and says so where it matters.

**Two kinds of animation on her page.** The overview diagram near the top plays once when 35% of it is in view: lines
draw in the direction of their arrows, then each step fades in and rises 8px. The chapter figures loop while half of
them is in view: steps not yet reached wait at 25% strength, each step lifts to full, the finished state holds 2.5 s,
then the figure fades out and starts again. Both carry the same step bar underneath. The editor should offer both as
the `trigger` mode, not as two tools.

**Groups beyond the ten asked for.** Step bar is its own group because every animation on her page has one and it is
how she signals position inside a figure.
