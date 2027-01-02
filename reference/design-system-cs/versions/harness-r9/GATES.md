# Gates: the harness, round 9

OWNS: reference/design-system-cs/versions/harness-r9/**, reference/design-system-cs/reader-check/harness-r9/**

Scope: version A with a full opening. The cycle and the checkpoint are trimmed where they repeated it. The final say and how it changes keep round 8's words.

- [x] G1: every line passes the copy check
  CHECK: node reference/cs2/check-copy.mjs reference/design-system-cs/versions/harness-r9/lines.txt --fragments
  EXPECT: CS2COPY_PASS
  EVIDENCE: CS2COPY_PASS, 1 Jan
- [x] G2: every headline runs three lines and nothing spills
  CHECK: node reference/design-system-cs/versions/harness-r9/check.mjs
  EXPECT: ROUND9_OK
  EVIDENCE: ROUND9_OK, 1 Jan
- [x] G3: three cold readers passed the exact words on the artboard
  EVIDENCE: three readers, 1 Jan, READERS_PASS from lib-reader-check.mjs on lines.txt
- [x] G4: a fresh reader who saw only the page down to the end of the opening explains the harness back correctly, with no hint
  EVIDENCE: three fresh readers, page/explain-back-1 to 3 in the reader-check folder, on the page's wording, scored by the author
- [x] G5: on the canvas after Chadwick's yes in this chat, with the Master unchanged
  EVIDENCE: live version 1798834339-9a0e, 1 Jan, after his yes; only harness-a.dc.html and canvas.json were sent
