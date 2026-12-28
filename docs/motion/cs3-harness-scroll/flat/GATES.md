# Gates: the flat board in his own editor

His words, 28 Dec 2026: "like editor this view, like this original initial view, where it's like flat, so I can play with like the font ... Can we just put this in there and I can like make my edits there."
And on the question box: "somehow make it clean like that instead rather than just having two duplicates almost of the same thing".

- [x] F1: the flat board opens in the Swipe editor as real layers; one click selects all boxes, names or pictures; dragging all boxes keeps names in their corner, pictures in the middle and the spaces even; edits survive a reload and copy back as text
  CHECK: node check.mjs BUILD_DIR hand
  EXPECT: HAND_OK
  EVIDENCE: 28 Dec, HAND_OK on a local copy with the web cut off. The link itself is private, so only he can open it there
- [x] F1b: his "resize all the boxes at once like together": one slider for the whole board, one each for box width, box height, spaces, corners, pictures and names; undo, typed numbers and hand moves all hold; it says when the board no longer fits
  CHECK: node check.mjs BUILD_DIR sizes
  EXPECT: SIZES_OK
  EVIDENCE: 28 Dec, SIZES_OK
- [x] F1c: his "white on each side ... make that like a responsive version": the full window view is the 1440 design laid out for whatever window he has, black to every edge, follows the window as it changes and goes back to 1440 with every part where it was
  CHECK: node check.mjs BUILD_DIR full
  EXPECT: FULL_OK
  EVIDENCE: 28 Dec, FULL_OK at five window sizes
- [x] F1d: his "I don't even need the top one": one board, the 1440 one, every control works on it, and the edits he had made on it are still there
  CHECK: node check.mjs BUILD_DIR kept   (needs the page from before this change saved as old.html in the build)
  EXPECT: KEPT_OK
  EVIDENCE: 28 Dec, KEPT_OK: edits made in the earlier page read back in the new one
- [x] F1e: his "add a layout grid ... preset ... hide or reveal ... our grid for the portfolio": the grid from docs/PROJECT_CONTEXT.md lies over the board at every window width, one click or Shift G hides it, layers snap to it while it shows and one button puts the boxes on it
  CHECK: node check.mjs BUILD_DIR grid
  EXPECT: GRID_OK
  EVIDENCE: 28 Dec, GRID_OK
- [x] F1f: his "it left lines up so they're all on top of each other instead of ... to their boxes": the align buttons put each selected name or picture to a side of its own box. Cause: the editor lines a selection up with itself, as Figma does
  CHECK: node check.mjs BUILD_DIR align
  EXPECT: ALIGN_OK
  EVIDENCE: 28 Dec, ALIGN_OK
- [x] F1g: his "I don't want anything moved around": his pasted layout, rebuilt in the page before this change, opens in the new one with every part in place, and the full window and dragging all boxes keep his arrangement
  CHECK: node check.mjs BUILD_DIR still   (needs the page from before this change saved as live.html in the build)
  EXPECT: STILL_OK
  EVIDENCE: 28 Dec, STILL_OK. Rebuilt from his numbers, not his own browser. His list is kept in his-edits.md
- [x] F1h: his "I can't like set the margins at all ... from the left or the bottom": two settings for the names, from the left and from the bottom, exact, for all of them or only the ones selected; align keeps to them and the copy back states them
  CHECK: node check.mjs BUILD_DIR margins
  EXPECT: MARGINS_OK
  EVIDENCE: 28 Dec, MARGINS_OK, and STILL_OK again for his layout
- [x] F1i: his "it's not letting me hide the grid": the grid hides and copying works in every state found, wherever the board sits. Record in fixes/2026-12-28-flat-board-grid-stuck.md
  CHECK: node check.mjs BUILD_DIR stuck
  EXPECT: STUCK_OK
  EVIDENCE: 28 Dec, STUCK_OK. The page before it stays stuck when the board is grouped
- [x] F1j: nothing he makes is lost: the whole file is kept, sixty random moves at a time survive a reload, earlier copies open again and work done in the stuck page is among them
  CHECK: node check.mjs BUILD_DIR copies, monkey "" N, rescue
  EXPECT: COPIES_OK, MONKEY_OK, RESCUE_OK
  EVIDENCE: 28 Dec, all three, random moves 1 to 3 and 5 to 10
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
5. `node inject.mjs <build>`, `python3 shorten.py <build>`, `bash onefile.sh <build> <out> <esbuild>`, `node check.mjs <out> hand`, then `sizes` and `full`. handback.js is the bar, sizes.js the arithmetic.
6. Put the Swipe checkout back as it was. Nothing in that repo changes.
