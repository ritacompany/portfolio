# Gates: rebus section, round 4 (his words only)

OWNS: docs/rebus/**, scripts/rebus/**

Scope: ten new boards (21 to 30) where the only words are his 14 tags, each exactly once and as he wrote them, with blank picture placeholders between them and nothing else: no joining words, symbols, labels or captions.

- [x] G1: the canvas source holds 30 boards and the 20 earlier boards are unchanged
  CHECK: node scripts/rebus/check-round4.mjs structure
  EXPECT: round4 structure ok
  CWD: ../..
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio; path=89d34c297f02/16 entries; EXPECT=matched; output-sha256=fd449bd676c3df5118e0d14a793feb330f7c45d84ab0bb28cbc6bd9b13994a0a; output-bytes=20

- [x] G2: on every new board the visible text is exactly his 14 tags, each once, with no other word or mark, and the placeholders carry no text
  CHECK: node scripts/rebus/check-round4.mjs words
  EXPECT: round4 words ok
  CWD: ../..
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio; path=89d34c297f02/16 entries; EXPECT=matched; output-sha256=6ad876a4283a2311e207b685a05d2fed9e2b166c19354c68d7bce0503809353b; output-bytes=16

- [x] G3: on every new board each tag is separated from the next by at least one placeholder: 13 or more placeholders per board, and no two tags touch in reading order without one between
  CHECK: node scripts/rebus/check-round4.mjs between
  EXPECT: round4 between ok
  CWD: ../..
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio; path=89d34c297f02/16 entries; EXPECT=matched; output-sha256=24c32ff2d0e7819a1ac4970235bc29951047da67a194c5bd0ea26b2723c44b9a; output-bytes=18

- [x] G4: every new board renders inside its 1440 by 800 frame with nothing spilling
  CHECK: node scripts/rebus/check-round4.mjs render
  EXPECT: round4 render ok
  CWD: ../..
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio; path=89d34c297f02/16 entries; EXPECT=matched; output-sha256=acb27d669d6ffe7e450077dd7cbb68b9729eb3612af2c7531965cf0630408cc8; output-bytes=17

- [ ] G5: Chadwick reviews round 4 on the canvas
  EVIDENCE: pending
