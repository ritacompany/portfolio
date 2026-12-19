# Gates: rebus round 7 redo (boards 51 to 59 rebuilt from their references' layouts)

OWNS: docs/rebus/**, scripts/rebus/**

Scope: rebuild the nine round 7 boards so each adapts its reference's layout, balance and spacing (docs/rebus/ROUND7-REDO.md) while keeping his standing calls (BRIEF.md). First version kept in docs/rebus/canvas/round7-v1.

- [x] G1: his 11 tags are the only big words on every board, each once; small labels only echo a tag or an index number
  CHECK: node scripts/rebus/check-round7.mjs words
  EXPECT: round7 words ok
  CWD: ../..
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio; path=963034c13ce5/16 entries; EXPECT=matched; output-sha256=3856d9990ff74a1b8bdd946c9759c27c0ac7e4c0aebddb9368617d3b682f8a55; output-bytes=16

- [x] G2: a picture between every two tags, Cat dad whole, and every picture in the reading line at word size or standing in for a letter
  CHECK: node scripts/rebus/check-round7.mjs between && node scripts/rebus/check-round7.mjs flow
  EXPECT: round7 flow ok
  CWD: ../..
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio; path=963034c13ce5/16 entries; EXPECT=matched; output-sha256=10efa318fa2b1f85e613f16567f459f3e15eed5f7bc103d308a863021d0ecb14; output-bytes=33

- [x] G3: all caps, no chips, first word on a grid column, taller than one screen, no text spilling the frame
  CHECK: node scripts/rebus/check-round7.mjs brief && node scripts/rebus/check-round7.mjs grid && node scripts/rebus/check-round7.mjs tall && node scripts/rebus/check-round7.mjs render
  EXPECT: round7 render ok
  CWD: ../..
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio; path=963034c13ce5/16 entries; EXPECT=matched; output-sha256=0628d5fccd6446ec409246462e9dde65b9549dd93e3ff10e6e41ace2c733885b; output-bytes=63

- [x] G4: each board's empty share is within 12 points of its reference and its main type within 25% of the reference's
  CHECK: node scripts/rebus/check-balance.mjs
  EXPECT: balance ok
  CWD: ../..
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio; path=963034c13ce5/16 entries; EXPECT=matched; output-sha256=86f0948d4d61469b700535ca0f5517fd880a812bad94046d22fcb3b809d6c5f4; output-bytes=597

- [ ] G5: a reviewer who did not draw the board says yes to every anatomy item of its reference
  CHECK: node scripts/rebus/check-review.mjs
  EXPECT: review ok
  CWD: ../..

- [x] G6: the canvas holds the 59 boards and the 50 earlier ones are unchanged
  CHECK: node scripts/rebus/check-round7.mjs structure
  EXPECT: round7 structure ok
  CWD: ../..
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio; path=963034c13ce5/16 entries; EXPECT=matched; output-sha256=2fb947ab8e8ad6eeee52a1eb8cba76fbb3805a936b39486f9349ec21b1d0994a; output-bytes=20

- [ ] G7: Chadwick reviews the redo on the canvas
  EVIDENCE: pending
