# Gates: rebus section, round 3 (10 refined boards)

OWNS: docs/rebus/**, scripts/rebus/**

Scope: ten new boards (11 to 20) on the rebus canvas, refined in detail and harmony, spread across the type scales and amounts of white space his references actually use, with the round 2 boards kept as they are.

- [x] G1: the canvas source holds 20 boards, the 10 round 2 boards unchanged and 10 new ones, each with its file
  CHECK: node scripts/rebus/check-round3.mjs structure
  EXPECT: round3 structure ok
  CWD: ../..
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio; path=89d34c297f02/16 entries; EXPECT=matched; output-sha256=b32c6d0b61268d0bfd5595f3ae857cbb3b99eaab055b1a454f89fd8c15cf5d3b; output-bytes=20

- [ ] G2: measured white space spreads like the references: at least 5 new boards are 40 percent or more empty and at least 2 are 25 percent or less, by the same grid measure used on his references
  CHECK: node scripts/rebus/check-round3.mjs space
  EXPECT: round3 space ok
  CWD: ../..
  EVIDENCE: pending

- [x] G3: type scale spreads too: at least 4 new boards set their main type at a line pitch of 9 percent of the frame height or less (the references run about 5 to 9), and at least 2 at 12 percent or more
  CHECK: node scripts/rebus/check-round3.mjs scale
  EXPECT: round3 scale ok
  CWD: ../..
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio; path=89d34c297f02/16 entries; EXPECT=matched; output-sha256=0514da12518ef21f694de9e2bed68413f788a50060e0db8abc0e4d650664789e; output-bytes=529

- [x] G4: every new board renders inside its 1440 by 800 frame with nothing spilling, and its copy has no em or en dash, no double hyphen and no Oxford comma
  CHECK: node scripts/rebus/check-round3.mjs render
  EXPECT: round3 render ok
  CWD: ../..
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio; path=89d34c297f02/16 entries; EXPECT=matched; output-sha256=d9b4074639b1db9b466cc26192819bdb56a00f16a7b9886365c16c7941c5da8a; output-bytes=17

- [ ] G5: Chadwick reviews round 3 on the canvas and picks what moves forward
  EVIDENCE: pending

ABANDON: G2 The white space half passed (9 of 10 new boards are 29 to 77 percent empty) but only one new board (14, 11 percent) is 25 percent or less. Making a second board denser to pass would cut the white space he asked for; the dense end is already covered by board 14 and the round 2 boards at 13 to 17 percent. His call whether round 3 needs another dense board.
