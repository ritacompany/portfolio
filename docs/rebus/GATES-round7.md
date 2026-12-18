# Gates: rebus section, round 7 (one board per web pick)

OWNS: docs/rebus/**, scripts/rebus/**

Scope: nine new boards (51 to 59), one per reference Chadwick picked on 18 Dec (docs/rebus/references-web/PICKS.md on claude/rebus-web-refs), built the round 3 way with the BRIEF.md calls. The move all nine picks share is pictures inside the line of big words at word size, so that is checked.

- [x] G1: the canvas source holds 59 boards and the 50 earlier boards are unchanged
  CHECK: node scripts/rebus/check-round7.mjs structure
  EXPECT: round7 structure ok
  CWD: ../..
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio; path=359983dae0af/16 entries; EXPECT=matched; output-sha256=2fb947ab8e8ad6eeee52a1eb8cba76fbb3805a936b39486f9349ec21b1d0994a; output-bytes=20

- [x] G2: on every new board the words are exactly his 11 tags, each once, nothing else
  CHECK: node scripts/rebus/check-round7.mjs words
  EXPECT: round7 words ok
  CWD: ../..
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio; path=359983dae0af/16 entries; EXPECT=matched; output-sha256=3856d9990ff74a1b8bdd946c9759c27c0ac7e4c0aebddb9368617d3b682f8a55; output-bytes=16

- [x] G3: a placeholder sits between every two tags and Cat dad is never split or stretched
  CHECK: node scripts/rebus/check-round7.mjs between
  EXPECT: round7 between ok
  CWD: ../..
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio; path=359983dae0af/16 entries; EXPECT=matched; output-sha256=8cd765f392cdb3b594b2b9acfdf1d6405b882cdcbec8d4de2cf719cbf452cbe4; output-bytes=18

- [x] G4: no lowercase and no tag inside an outlined rounded box
  CHECK: node scripts/rebus/check-round7.mjs brief
  EXPECT: round7 brief ok
  CWD: ../..
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio; path=359983dae0af/16 entries; EXPECT=matched; output-sha256=78ff5af8a3c15d690f9f471de287f01b839cf6b2a31ca81b82dd77ac4ef4d36e; output-bytes=16

- [x] G5: first word on a site grid column and every board taller than 800
  CHECK: node scripts/rebus/check-round7.mjs grid && node scripts/rebus/check-round7.mjs tall
  EXPECT: round7 tall ok
  CWD: ../..
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio; path=359983dae0af/16 entries; EXPECT=matched; output-sha256=6a3af08f468b2651b7f7e01b0adc9785544cbacbd446e12a5f6bd3a3e8ed1ace; output-bytes=30

- [x] G6: every placeholder between two tags sits in the line of type at 0.5 to 2.2 times its font size (letter swaps 0.6 to 2.6)
  CHECK: node scripts/rebus/check-round7.mjs flow
  EXPECT: round7 flow ok
  CWD: ../..
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio; path=359983dae0af/16 entries; EXPECT=matched; output-sha256=b1679540ef9a2a045c779ac00f5e2fe607fecaaea9d7bf6b9dd3b4eb6e7fc988; output-bytes=15

- [x] G7: references named in titles, type play on 3 or more boards, median main type 80 px or more, nothing spills
  CHECK: node scripts/rebus/check-round7.mjs quality && node scripts/rebus/check-round7.mjs render
  EXPECT: round7 render ok
  CWD: ../..
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio; path=359983dae0af/16 entries; EXPECT=matched; output-sha256=8dcd9fac40d486d3f88aab3305c278a3fff7895fa6c3a44593209ac4eb5d97be; output-bytes=684

- [ ] G8: Chadwick reviews round 7 on the canvas
  EVIDENCE: pending
