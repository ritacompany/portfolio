# Gates: three ways Anatomy and the flat pictures can live together

His ask, 23 Dec 2026: understand the current CS3 direction, keep the flat animation style and keep it simple for most things, use
Anatomy to define concepts or key moments, make the two styles go together, and propose 3 ideas in presentations of 10 pages or
fewer each, with reasons and visuals that show how each style would look.

- [x] G1: three decks exist, each with 10 slides or fewer and each slide holding a heading
  CHECK: node directions/check.mjs count
  EXPECT: DECKS_OK
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/docs/motion/cs3-anatomy-manim; path=75c369b54255/16 entries; EXPECT=matched; output-sha256=b4a45804ec84bb2a329e1ba656afc52040ba7d3047cc64f2efec8cde462f5666; output-bytes=9
- [x] G2: every deck shows a moving example, its look on the real page, how the styles match, where it goes and why
  CHECK: node directions/check.mjs parts
  EXPECT: PARTS_OK
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/docs/motion/cs3-anatomy-manim; path=75c369b54255/16 entries; EXPECT=matched; output-sha256=d6f4fc10d30e08a56d843d1c561a33ef57ae62339406e9e514061b5b2da3ef83; output-bytes=9
- [x] G3: no dashes, no Oxford commas and no leftover placeholder text in any deck
  CHECK: node directions/check.mjs copy
  EXPECT: COPY_OK
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/docs/motion/cs3-anatomy-manim; path=75c369b54255/16 entries; EXPECT=matched; output-sha256=aa6d66fad540f8b3cf478980bc06e51efcda4234fc154e64a9c60ed047bb0d57; output-bytes=8
- [x] G4: every slide of all three decks was looked at as it renders and nothing is cut off or overlapping
  EVIDENCE: 23 Dec, all 24 slides viewed in the opened decks after the last edit (8 of 8 in each); nothing cut off or overlapping. Clips were viewed as frame sheets, not in the deck player.
- [x] G5: the flat pictures shown are the concept animator's own look as it stands on the canvas (round 6), not the old ring
  EVIDENCE: 23 Dec, page mocks are built by mocks.cjs from the harness page on claude/busy-hawking-pf14c4 at a91813a; the flat cards use its colours, bars, icons and labels.
