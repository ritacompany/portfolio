# Gates: rebus section, round 5 (11 tags, round 3 approach)

OWNS: docs/rebus/**, scripts/rebus/**

Scope: ten new boards (31 to 40) using only his 11 tags of 18 Dec, each once, with a blank picture placeholder between every two, built on his references the way round 3 was: reference scale and white space, type play, one big hero picture.

- [x] G1: the canvas source holds 40 boards and the 30 earlier boards are unchanged
  CHECK: node scripts/rebus/check-round5.mjs structure
  EXPECT: round5 structure ok
  CWD: ../..
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio; path=e18d42bec9af/16 entries; EXPECT=matched; output-sha256=41562d5ea216f16bdcc03c519d408b9e7f0106ac00185f71bc0a559d067bd5b9; output-bytes=20

- [x] G2: on every new board the words are exactly his 11 tags, each once, nothing else, placeholders blank; a picture standing in for a letter counts as that letter
  CHECK: node scripts/rebus/check-round5.mjs words
  EXPECT: round5 words ok
  CWD: ../..
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio; path=e18d42bec9af/16 entries; EXPECT=matched; output-sha256=3ea47d8987cc68d0ddb8fbdff319a70a87693a75f0dab36109b2f85c3dbf99ef; output-bytes=16

- [x] G3: a placeholder sits between every two tags in reading order, and Cat dad is never split or stretched by justified text
  CHECK: node scripts/rebus/check-round5.mjs between
  EXPECT: round5 between ok
  CWD: ../..
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio; path=e18d42bec9af/16 entries; EXPECT=matched; output-sha256=8e4d5c008ab7d3e45e690fd6eeffa34c0c40f603840bc983821096462d417c74; output-bytes=18

- [x] G4: round 3 quality holds: at least 5 board titles name a reference, at least 3 boards use a second typeface or a letter swap, at least 5 boards have a hero picture 1.4 times the main type or more, and the median main type is 50 px or more
  CHECK: node scripts/rebus/check-round5.mjs quality
  EXPECT: round5 quality ok
  CWD: ../..
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio; path=e18d42bec9af/16 entries; EXPECT=matched; output-sha256=6c2aac482b05f98eea0eb26a61a40478edd60dfbc0cd956d9f1fcae436798adb; output-bytes=725

- [x] G5: every new board renders inside its 1440 by 800 frame with nothing spilling
  CHECK: node scripts/rebus/check-round5.mjs render
  EXPECT: round5 render ok
  CWD: ../..
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio; path=e18d42bec9af/16 entries; EXPECT=matched; output-sha256=e06bddc8c5e672830784bbddff2a63a7d2c339cde9f800ccd0e183cb58551d15; output-bytes=17

- [ ] G6: Chadwick reviews round 5 on the canvas
  EVIDENCE: pending
