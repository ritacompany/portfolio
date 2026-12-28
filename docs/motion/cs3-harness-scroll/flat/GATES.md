# Gates: the flat board in his own editor

His words, 28 Dec 2026: "like editor this view, like this original initial view, where it's like flat, so I can play with like the font ... Can we just put this in there and I can like make my edits there."
And on the question box: "somehow make it clean like that instead rather than just having two duplicates almost of the same thing".

- [x] F1: the flat board opens in the Swipe editor as real layers, a tidied copy and the board as it is now, every name still text; his fonts and five mono fonts work with the web cut off; one click selects all names; edits survive a reload and copy back as text
  CHECK: node check.mjs BUILD_DIR
  EXPECT: FLAT_OK
  EVIDENCE: 28 Dec, FLAT_OK on a local copy of the files behind the link. The link itself is private, so only he can open it there
- [x] F2: a question to him is asked once: in the app's box, with two short lines above it
  CHECK: python3 ../../../../.claude/hooks/tests/question-box-cases.py
  EXPECT: 0 wrong
  EVIDENCE: 28 Dec, 16 planted, 10 clean, 0 wrong
- [ ] F3: he made his edits and pasted them back
  EVIDENCE: pending
- [ ] F4: his edits are in the scroll page
  EVIDENCE: pending

Link: https://claude.ai/artifact/766TwonVgAjZjmx8omaBwB

## Making it again
1. `node flat.mjs ../board/out/index.html now.svg` and the same with `tidy.svg tidy`.
2. In a Swipe checkout: `node fonts.mjs <swipe>/editor`, then `bash editor/swipe/cloud.sh`.
3. `node doc.mjs tidy.svg now.svg <dir>` writes the calls that draw both boards (`import_svg` twice, then `op eval` with words.js); `opsave harness-board.fig`. The file is kept here.
4. `editor/swipe/artifact.py <build> harness-board.fig`, with the first scripts packed together: in `vite.config.ts`, `output: { chunkFileNames, codeSplitting: { groups: [{ name: "pack", tags: ["$initial"] }] } }`.
5. `node inject.mjs <build>`, `python3 shorten.py <build>`, `bash onefile.sh <build> <out> <esbuild>`, `node check.mjs <out>`.
6. Put the Swipe checkout back as it was. Nothing in that repo changes.
