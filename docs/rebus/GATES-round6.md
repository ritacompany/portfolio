# Gates: rebus section, round 6 (taller boards, on the grid, all caps)

OWNS: docs/rebus/**, scripts/rebus/**

Scope: ten new boards (41 to 50) at 1440 by 1600, built the round 3 way (one reference per board, measured scale and white space), with his 18 Dec calls from BRIEF.md: all caps, no chips, first line on a grid column, more than one screen tall.

- [x] G1: the canvas source holds 50 boards and the 40 earlier boards are unchanged
  CHECK: node scripts/rebus/check-round6.mjs structure
  EXPECT: round6 structure ok
  CWD: ../..
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio; path=e18d42bec9af/16 entries; EXPECT=matched; output-sha256=1f611d453c8b0e95cdbc39653145f0cb189f30903c4848646ed993f8877bb799; output-bytes=20

- [x] G2: on every new board the words are exactly his 11 tags, each once, nothing else, placeholders blank
  CHECK: node scripts/rebus/check-round6.mjs words
  EXPECT: round6 words ok
  CWD: ../..
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio; path=e18d42bec9af/16 entries; EXPECT=matched; output-sha256=89896d074eff3a87c5ddceeaf549ddd8c89d1a3d3cba89f6f5a0718ce343e377; output-bytes=16

- [x] G3: a placeholder sits between every two tags in reading order, and Cat dad is never split or stretched
  CHECK: node scripts/rebus/check-round6.mjs between
  EXPECT: round6 between ok
  CWD: ../..
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio; path=e18d42bec9af/16 entries; EXPECT=matched; output-sha256=d86ebe25b60dfbd98c63dc108d3c838338b33a1f96b0c38be8a82f6304c8d13f; output-bytes=18

- [x] G4: no lowercase in rendered text and no tag inside an outlined rounded box
  CHECK: node scripts/rebus/check-round6.mjs brief
  EXPECT: round6 brief ok
  CWD: ../..
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio; path=e18d42bec9af/16 entries; EXPECT=matched; output-sha256=6ba4f6cc45a0ca5d64785a132f779e29fba0c09ad040f90502356294e59e44b1; output-bytes=16

- [x] G5: the first word on every new board starts on a site grid column, and every new board is taller than 800
  CHECK: node scripts/rebus/check-round6.mjs grid && node scripts/rebus/check-round6.mjs tall
  EXPECT: round6 tall ok
  CWD: ../..
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio; path=e18d42bec9af/16 entries; EXPECT=matched; output-sha256=066c946f933657e1983c9f71ab1ee9155647fef71ecc736181b08df5873e7b06; output-bytes=30

- [x] G6: round 3 quality holds (references named, type play, hero pictures, median main type 50 px or more) and nothing spills its frame
  CHECK: node scripts/rebus/check-round6.mjs quality && node scripts/rebus/check-round6.mjs render
  EXPECT: round6 render ok
  CWD: ../..
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio; path=e18d42bec9af/16 entries; EXPECT=matched; output-sha256=6a115a68a429edb8902cdf8c97a8fff0ee45893315b7aa9176a9669ecfe463b6; output-bytes=743

- [ ] G7: Chadwick reviews round 6 on the canvas
  EVIDENCE: pending
