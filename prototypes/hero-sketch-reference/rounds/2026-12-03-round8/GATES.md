# Gates: hero round 8 (3 Dec), written before drawing

OWNS: prototypes/hero-sketch-reference/rounds/2026-12-03-round8/, prototypes/hero-sketch-reference/BRIEF.md, fixes/2026-12-03-hero-robotic-straight-lines.md

Scope: keep the settled parts of the 27 Nov cartoon round and fix how the picture grows. Three versions with different structures: A one sweep, B a cable trunk, C lean in.
Render first with `sh render.sh a b c`; it writes a.png, b.png, c.png and stats-*.json.

- [x] G1: Stems are grown curves: no ruler lines (bloom stems bend at least 10 percent of their length, puffs 4), no loops, no kinks over 10 degrees, and each version has a clearly curving stem
  CHECK: node check.mjs natural
  EXPECT: NATURAL_OK
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/Users/chadwickfenner/Code/portfolio/prototypes/hero-sketch-reference/rounds/2026-12-03-round8; path=107572ec95e7/16 entries; EXPECT=matched; output-sha256=e8ba026415ed53bbe985b1b79073dcf458334692d2228543fdba535c03d16e53; output-bytes=11

- [x] G2: No parallel fans: neighbouring stems arrive at least 15 degrees apart, at most one head faces straight out, heads face both ways, puffs differ in height
  CHECK: node check.mjs variety
  EXPECT: VARIETY_OK
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/Users/chadwickfenner/Code/portfolio/prototypes/hero-sketch-reference/rounds/2026-12-03-round8; path=107572ec95e7/16 entries; EXPECT=matched; output-sha256=b628654f6fb708e5bd55378d441e0cb2bc833611cfb7eaf2d7db07e36925fe09; output-bytes=11

- [x] G3: Hardware becomes plant: at least two blooms ride on cables that start inside the glass, the cables twist together, and a wire wraps something
  CHECK: node check.mjs fusion
  EXPECT: FUSION_OK
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/Users/chadwickfenner/Code/portfolio/prototypes/hero-sketch-reference/rounds/2026-12-03-round8; path=107572ec95e7/16 entries; EXPECT=matched; output-sha256=91f3f6a48d5f527c654defc7b94135dbf36c4f177f7612db3a20046f7ee2be4f; output-bytes=10

- [x] G4: Depth: at least two overlapping pairs and something clearly behind something else
  CHECK: node check.mjs depth
  EXPECT: DEPTH_OK
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/Users/chadwickfenner/Code/portfolio/prototypes/hero-sketch-reference/rounds/2026-12-03-round8; path=107572ec95e7/16 entries; EXPECT=matched; output-sha256=493603c28c295eb3fdaa03929a2583c3fd6f41d874b2178982f19d67f4d8fdb7; output-bytes=9

- [x] G5: Nothing is cut off by the frame, and one lead bloom is at least 1.2 times the next
  CHECK: node check.mjs frame && node check.mjs lead
  EXPECT: LEAD_OK
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/Users/chadwickfenner/Code/portfolio/prototypes/hero-sketch-reference/rounds/2026-12-03-round8; path=107572ec95e7/16 entries; EXPECT=matched; output-sha256=1f31ce38eb37d4da02de76732a0b9ace3a5553c8a7a7761f98ea0f2055edf8c1; output-bytes=17

- [x] G6: His standing rules in BRIEF.md hold: settled parts and the straight bottom run unchanged, one cartoon style, no leaves or removed parts, no flowers on coral ends, a big veined bloom on the right, the purple flower bigger
  CHECK: node check.mjs rules
  EXPECT: RULES_OK
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/Users/chadwickfenner/Code/portfolio/prototypes/hero-sketch-reference/rounds/2026-12-03-round8; path=107572ec95e7/16 entries; EXPECT=matched; output-sha256=423d22565d78c9575a37fb8f241d8af97f653da15488da6b78fb66dc06365baf; output-bytes=9

- [x] G7: The checks can fail: natural, variety and fusion each fail the 27 Nov cartoon round he called robotic
  CHECK: node control.mjs
  EXPECT: CONTROL_FAILS_OK
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/Users/chadwickfenner/Code/portfolio/prototypes/hero-sketch-reference/rounds/2026-12-03-round8; path=107572ec95e7/16 entries; EXPECT=matched; output-sha256=3c50a83ad39c15723c9f7dbf2287de3ef0aaa1b26e5c5f0f92870820a249f163; output-bytes=444

- [x] G8: An independent reviewer that did not draw the round answers the seven look questions in BRIEF.md for each version, with the two sources and the previous round beside it, and every no is either fixed or shown to him
  EVIDENCE: 3 Dec, a fresh Sonnet agent with only the images, sources and questions. A 4/7, B 2/7, C 5/7; strongest C. Full report in review-2026-12-03.md. Every no is shown to him on the review page (score and weakest spot per version). Not fixed this round: plants stop neatly at both openings and nothing spills over or wraps the outside of the pipe; stems are even curves off one wrap point; B's left is crowded and mixes styles. One reviewer claim is wrong against his rules: the puffs on plain stems are his 27 Nov ask, not a regression.

- [x] G9: He has seen the three versions and picked one, or named what to change
  EVIDENCE: 3 Dec, he named the changes: C's flowers are the base, no cable braid, plugs back, one small light bouquet, fewer types and colors that he picks from the parts list. His words are in feedback-2026-12-03.md.
