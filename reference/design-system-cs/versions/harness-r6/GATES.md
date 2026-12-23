# Gates: the harness, round 6

- [x] G1: every line passes the copy check and none of the lines Chadwick called slop survive
  CHECK: cd ../../../.. && node reference/cs2/check-copy.mjs reference/design-system-cs/versions/harness-r6/lines.txt --fragments && node reference/design-system-cs/versions/harness-r6/check.mjs copy
  EXPECT: SLOP_GONE
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/reference/design-system-cs/versions/harness-r6; path=52e8510c9598/16 entries; EXPECT=matched; output-sha256=11dba46e4b29d3d5f209bbeb3956ce92c015bcc74e3992a5369a04e932243dd4; output-bytes=80
- [x] G2: the hub shows names only with the harness told apart, each part drawn is a full section, the three pictures tell their story in order, and all of them keep moving
  CHECK: cd ../../../.. && node reference/design-system-cs/versions/harness-r6/check.mjs picture
  EXPECT: PICTURE_OK
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/reference/design-system-cs/versions/harness-r6; path=52e8510c9598/16 entries; EXPECT=matched; output-sha256=0b0a384270cd54bac40f306f905f387a636305584b756e5dc8f0c38c6181d7c6; output-bytes=11
- [x] G3: the tactics walk is complete, with the new headline as its own unit
  CHECK: cd ../../../.. && node docs/tactics/tactics.mjs check reference/design-system-cs/versions/tactics-the-harness.md
  EXPECT: TACTICS OK
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/reference/design-system-cs/versions/harness-r6; path=52e8510c9598/16 entries; EXPECT=matched; output-sha256=b16c72c016d577145089097df4a8076bcc22b72c91f9a32c1d5912bf04284c81; output-bytes=11
- [x] G4: Chadwick's message is recorded and the decisions ledger answers it
  CHECK: cd ../../../.. && node reference/design-system-cs/handoff-pickup/check-ledger.mjs
  EXPECT: LEDGER_PASS
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/reference/design-system-cs/versions/harness-r6; path=52e8510c9598/16 entries; EXPECT=matched; output-sha256=1129f2dd8915899d213ee96623ea26ff6d10e54e814c206bf544af324b9d1e75; output-bytes=32
