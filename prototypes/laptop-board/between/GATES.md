# Gates: his own laptop, between realistic and pixel

OWNS: prototypes/laptop-board/**

Scope: the laptop that is on the site, restyled at a few steps between how it looks now and pixel art, in the real card, on the board he already has.

- [x] G1: Every option is drawn from site/assets/work/laptop.glb by the site's own card code with his screen, and site/ is unchanged against main
  CHECK: node check.cjs source
  EXPECT: source passed
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/prototypes/laptop-board/between; path=7db5c8f6d2f6/16 entries; EXPECT=matched; output-sha256=d0b837d3943cb96764469ec13923cfdd08c45cbfe9e4228951404fd9f8d31745; output-bytes=178

- [x] G2: Every option keeps the laptop's place, size and black case, and measurably differs from today's render and from each other
  CHECK: node check.cjs pictures
  EXPECT: pictures passed
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/prototypes/laptop-board/between; path=7db5c8f6d2f6/16 entries; EXPECT=matched; output-sha256=ba93490bd1287578bdedb44207f45481582bc64d09da69a0f5d4d27339d9108e; output-bytes=476

- [x] G3: The board shows today's laptop and every option in order, takes one pick and a note, plays the hover, fits a phone and logs no errors
  CHECK: node check.cjs board
  EXPECT: board passed
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/prototypes/laptop-board/between; path=7db5c8f6d2f6/16 entries; EXPECT=matched; output-sha256=0ef9002f98a109ab199deacfda0f9cb5d6f3c524568c091d541a3bb61ccc2855; output-bytes=13

- [x] G4: Looked at large by eye: each option reads as his laptop, and as neither plain realistic nor full pixel art
  EVIDENCE: looked at rest and hovered, on the dark and light card, 28 December. A, C and D read as the laptop with pixels in it; B is the weakest because the dots hide the keys.
