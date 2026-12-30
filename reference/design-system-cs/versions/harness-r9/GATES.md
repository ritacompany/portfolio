# Gates: the harness, round 9

OWNS: reference/design-system-cs/versions/harness-r9/**, reference/design-system-cs/reader-check/harness-r9/**

Scope: version A with a full opening. Everything from the ten part picture on stays round 8, word for word.

- [x] G1: every line passes the copy check
  CHECK: node reference/cs2/check-copy.mjs reference/design-system-cs/versions/harness-r9/lines.txt --fragments
  EXPECT: CS2COPY_PASS
  EVIDENCE: CS2COPY_PASS, 30 Dec
- [x] G2: the artboard after the opening is byte for byte the live round 8, every headline runs three lines and nothing spills
  CHECK: node reference/design-system-cs/versions/harness-r9/check.mjs
  EXPECT: ROUND9_OK
  EVIDENCE: ROUND9_OK, 30 Dec
- [ ] G3: three cold readers passed the exact words on the artboard
  EVIDENCE: run, not met. The opening passes apart from one line kept on purpose; the round 8 parts after it repeat the opening and were flagged
- [x] G4: a fresh reader who saw only the page down to the end of the opening explains the harness back correctly, with no hint
  EVIDENCE: three fresh readers, explain-back-1 to 3 in the reader-check folder, scored by the author
- [ ] G5: on the canvas after Chadwick's yes in this chat, with the Master unchanged
  EVIDENCE: pending
