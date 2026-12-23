# Gates: the harness, round 4

- [x] G1: every line passes the copy check and none of the lines Chadwick called slop survive
  CHECK: cd ../../../.. && node reference/cs2/check-copy.mjs reference/design-system-cs/versions/harness-r4/lines.txt --fragments && node reference/design-system-cs/versions/harness-r4/check.mjs copy
  EXPECT: SLOP_GONE
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/reference/design-system-cs/versions/harness-r4; path=2aa1ff1336ba/16 entries; EXPECT=matched; output-sha256=1cb9f7d47685965fa2f5ce217eb17e40e10cb5f1a753ca3c74f795851a122de5; output-bytes=80
- [x] G2: the ten parts live in the cards and nowhere else, no words spill, and the words stay once they arrive
  CHECK: cd ../../../.. && node reference/design-system-cs/versions/harness-r4/check.mjs picture
  EXPECT: PICTURE_OK
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/reference/design-system-cs/versions/harness-r4; path=2aa1ff1336ba/16 entries; EXPECT=matched; output-sha256=0b0a384270cd54bac40f306f905f387a636305584b756e5dc8f0c38c6181d7c6; output-bytes=11
- [x] G3: the tactics walk is complete, with the new headline as its own unit
  CHECK: cd ../../../.. && node docs/tactics/tactics.mjs check reference/design-system-cs/versions/tactics-the-harness.md
  EXPECT: TACTICS OK
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/reference/design-system-cs/versions/harness-r4; path=2aa1ff1336ba/16 entries; EXPECT=matched; output-sha256=b16c72c016d577145089097df4a8076bcc22b72c91f9a32c1d5912bf04284c81; output-bytes=11
- [x] G4: Chadwick's message is recorded and the decisions ledger answers it
  CHECK: cd ../../../.. && node reference/design-system-cs/handoff-pickup/check-ledger.mjs
  EXPECT: LEDGER_PASS
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/reference/design-system-cs/versions/harness-r4; path=2aa1ff1336ba/16 entries; EXPECT=matched; output-sha256=c130811162e1b4cd7b6b582018a6b8ee24269b42c5cd21e2d56e788d18c38d35; output-bytes=32
