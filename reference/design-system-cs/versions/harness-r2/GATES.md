# Gates: the harness, round 2

- [x] G1: every line passes the copy check and none of the lines Chadwick called slop survive
  CHECK: cd ../../../.. && node reference/cs2/check-copy.mjs reference/design-system-cs/versions/harness-r2/lines.txt --fragments && node reference/design-system-cs/versions/harness-r2/check.mjs copy
  EXPECT: SLOP_GONE
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/reference/design-system-cs/versions/harness-r2; path=fc0781be6609/16 entries; EXPECT=matched; output-sha256=cd6d221e1e2ac5ba1fb61634a8f52b73ef4e567014bfaeb4d32c3082a393716d; output-bytes=80
- [x] G2: the picture plays, ends with all ten parts named, and stands still under reduced motion
  CHECK: cd ../../../.. && node reference/design-system-cs/versions/harness-r2/check.mjs picture
  EXPECT: PICTURE_OK
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/reference/design-system-cs/versions/harness-r2; path=fc0781be6609/16 entries; EXPECT=matched; output-sha256=0b0a384270cd54bac40f306f905f387a636305584b756e5dc8f0c38c6181d7c6; output-bytes=11
- [x] G3: the tactics walk is complete, with the new headline as its own unit
  CHECK: cd ../../../.. && node docs/tactics/tactics.mjs check reference/design-system-cs/versions/tactics-the-harness.md
  EXPECT: TACTICS OK
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/reference/design-system-cs/versions/harness-r2; path=fc0781be6609/16 entries; EXPECT=matched; output-sha256=b16c72c016d577145089097df4a8076bcc22b72c91f9a32c1d5912bf04284c81; output-bytes=11
- [x] G4: Chadwick's message is recorded and the decisions ledger answers it
  CHECK: cd ../../../.. && node reference/design-system-cs/handoff-pickup/check-ledger.mjs
  EXPECT: LEDGER_PASS
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/reference/design-system-cs/versions/harness-r2; path=fc0781be6609/16 entries; EXPECT=matched; output-sha256=af81fd7deb7459263a3d9a6091c2447e2e9b5af0ac95364b6f2f23702885102b; output-bytes=32
