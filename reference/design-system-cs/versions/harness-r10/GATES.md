# Gates: the harness, round 10, versions A and B

OWNS: reference/design-system-cs/versions/harness-r10/**

- [x] G1: every line on both artboards passes the copy check
  CHECK: node reference/cs2/check-copy.mjs reference/design-system-cs/versions/harness-r10/lines.txt --fragments
  EXPECT: CS2COPY_PASS
  EVIDENCE: CS2COPY_PASS, 2 Jan
- [x] G2: both artboards are 1440 wide with nothing spilling and every 40px headline runs three lines
  CHECK: node reference/design-system-cs/versions/harness-r10/shot.cjs
  EXPECT: "w":1440,"lines":\[3
  EVIDENCE: a 3,3,3,3,3 and b 3, both 1440 wide, 2 Jan
- [ ] G3: three cold readers pass the exact words on both artboards
  EVIDENCE: two rounds on 2 Jan (canvas-first, canvas-second) left one line in each version; both are changed and one more round is needed, past the limit of six helpers a message
- [ ] G4: on the canvas with the Master unchanged and round 9 saved
  EVIDENCE: waits for G3
