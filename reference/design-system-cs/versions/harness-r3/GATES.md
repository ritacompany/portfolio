# Gates: the harness, round 3

- [x] G1: every line passes the copy check and none of the lines Chadwick called slop survive
  CHECK: cd ../../../.. && node reference/cs2/check-copy.mjs reference/design-system-cs/versions/harness-r3/lines.txt --fragments && node reference/design-system-cs/versions/harness-r3/check.mjs copy
  EXPECT: SLOP_GONE
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/reference/design-system-cs/versions/harness-r3; path=6ca3f9e8a100/16 entries; EXPECT=matched; output-sha256=eb162fc2d557738e607893c87ff2eab2d4742a53d45d0e84ed72462b075926c4; output-bytes=80
- [x] G2: the picture is drawn in the concept animator's style, plays its story in order and rests finished under reduced motion
  CHECK: cd ../../../.. && node reference/design-system-cs/versions/harness-r3/check.mjs picture
  EXPECT: PICTURE_OK
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/reference/design-system-cs/versions/harness-r3; path=6ca3f9e8a100/16 entries; EXPECT=matched; output-sha256=0b0a384270cd54bac40f306f905f387a636305584b756e5dc8f0c38c6181d7c6; output-bytes=11
- [x] G3: the tactics walk is complete, with the new headline as its own unit
  CHECK: cd ../../../.. && node docs/tactics/tactics.mjs check reference/design-system-cs/versions/tactics-the-harness.md
  EXPECT: TACTICS OK
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/reference/design-system-cs/versions/harness-r3; path=6ca3f9e8a100/16 entries; EXPECT=matched; output-sha256=b16c72c016d577145089097df4a8076bcc22b72c91f9a32c1d5912bf04284c81; output-bytes=11
- [x] G4: Chadwick's message is recorded and the decisions ledger answers it
  CHECK: cd ../../../.. && node reference/design-system-cs/handoff-pickup/check-ledger.mjs
  EXPECT: LEDGER_PASS
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/reference/design-system-cs/versions/harness-r3; path=6ca3f9e8a100/16 entries; EXPECT=matched; output-sha256=dff9062be1d5b0f2f00681c5e9c8c6aa0f9c8a6567dd9c989e8dc6a556592bd9; output-bytes=32
