# Gates: the harness, round 5

- [x] G1: every line passes the copy check and none of the lines Chadwick called slop survive
  CHECK: cd ../../../.. && node reference/cs2/check-copy.mjs reference/design-system-cs/versions/harness-r5/lines.txt --fragments && node reference/design-system-cs/versions/harness-r5/check.mjs copy
  EXPECT: SLOP_GONE
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/reference/design-system-cs/versions/harness-r5; path=2aa1ff1336ba/16 entries; EXPECT=matched; output-sha256=04928957880ac183e53f700642550dc4d54db5c3cc9a00012bee9a51dac467d6; output-bytes=80
- [x] G2: the hub shows names only with the harness told apart, the three part pictures tell their story in order, and all of them keep moving
  CHECK: cd ../../../.. && node reference/design-system-cs/versions/harness-r5/check.mjs picture
  EXPECT: PICTURE_OK
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/reference/design-system-cs/versions/harness-r5; path=2aa1ff1336ba/16 entries; EXPECT=matched; output-sha256=0b0a384270cd54bac40f306f905f387a636305584b756e5dc8f0c38c6181d7c6; output-bytes=11
- [x] G3: the tactics walk is complete, with the new headline as its own unit
  CHECK: cd ../../../.. && node docs/tactics/tactics.mjs check reference/design-system-cs/versions/tactics-the-harness.md
  EXPECT: TACTICS OK
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/reference/design-system-cs/versions/harness-r5; path=2aa1ff1336ba/16 entries; EXPECT=matched; output-sha256=b16c72c016d577145089097df4a8076bcc22b72c91f9a32c1d5912bf04284c81; output-bytes=11
- [x] G4: Chadwick's message is recorded and the decisions ledger answers it
  CHECK: cd ../../../.. && node reference/design-system-cs/handoff-pickup/check-ledger.mjs
  EXPECT: LEDGER_PASS
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/reference/design-system-cs/versions/harness-r5; path=2aa1ff1336ba/16 entries; EXPECT=matched; output-sha256=f32559ed8384b6761119d7b88944d035b1f54764d4b46a241112501bc065521b; output-bytes=32
