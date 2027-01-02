# Gates: the harness, round 10, version A

OWNS: reference/design-system-cs/versions/harness-r10/**

- [x] G1: every line on the artboard passes the copy check
  CHECK: node reference/cs2/check-copy.mjs reference/design-system-cs/versions/harness-r10/lines.txt --fragments
  EXPECT: CS2COPY_PASS
  EVIDENCE: CS2COPY_PASS, 2 Jan
- [x] G2: both artboards are 1440 wide with nothing spilling and every 40px headline runs three lines
  CHECK: node reference/design-system-cs/versions/harness-r10/shot.cjs
  EXPECT: "w":1440,"lines":\[3
  EVIDENCE: a 3,3,3,3,3 and b 3, both 1440 wide, 2 Jan
- [x] G3: three cold readers pass the exact words on the artboard
  EVIDENCE: 2 Jan, READERS_PASS from lib-reader-check.mjs on lines.txt, after A was picked. Run again with the one new line: the new line is clean, and one line he had already approved was flagged by two of three and stays
- [x] G4: on the canvas with the Master unchanged and round 9 saved
  EVIDENCE: live 2 Jan. Approved the same day and added to the Master as a second frame; the first frame's hash is unchanged and round 9 is round-9.dc.html
