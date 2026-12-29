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
- [x] F1k: his "stop moving things around ... every time I reload ... everything's in the wrong position" and "please keep that": opening never changes the design. The page before forced the board to 1440 by 900 on every load and scaled everything with it. None of 332 layers move, four reopenings change nothing and no letter moves when its measuring changes
  CHECK: node check.mjs BUILD_DIR still, ink
  EXPECT: STILL_OK, INK_OK
  EVIDENCE: 28 Dec, both. His layout rebuilt from his pasted list, not his own browser
- [x] F1l: his "if I modify this one it'll modify all the other ones": one main box beside the board leads the eleven, his own copy can be it, one undo takes it all back. The old bar is gone
  CHECK: node check.mjs BUILD_DIR main, own
  EXPECT: MAIN_OK, OWN_OK
  EVIDENCE: 28 Dec, both
- [x] F1m: his "cap height to baseline" on by itself for every text, new ones too; and hold Option and point shows distances
  CHECK: node check.mjs BUILD_DIR letters
  EXPECT: LETTERS_OK
  EVIDENCE: 28 Dec, LETTERS_OK
- [x] F1n: his "how I share this with you": every save also goes beside the page, where Claude reads it, in pieces when it is over 256 KB
  CHECK: node check.mjs BUILD_DIR share, pieces
  EXPECT: SHARE_OK, PIECES_OK
  EVIDENCE: 28 Dec, both, against a stand in for the store. The real store is empty until he opens the page
- [x] F1o: the rest still holds: grid, full window, align, random clicking
  CHECK: node check.mjs BUILD_DIR views, align, random "" 1 to 6
  EXPECT: VIEWS_OK, ALIGN_OK, RANDOM_OK
  EVIDENCE: 28 Dec, all
- [x] F1p: the faults two fresh testers found in the bar before this one (reports/coding-tools-2026-12-28 on claude/coding-tools-research) and that could still happen here: a renamed, duplicated or grouped box still follows, a box dropped on another stays on the board, name size there and back moves nothing, a second page survives a reload. The rest belonged to controls that are gone
  CHECK: node check.mjs BUILD_DIR outside
  EXPECT: OUTSIDE_OK
  EVIDENCE: 28 Dec, OUTSIDE_OK. Before the fix the name size, rename and duplicate parts failed
- [x] F1q: what two fresh testers found on a copy of this version, each fault repeated and fixed: full window only looks, text he adds can be read, names keep their corner and take the same margin, pictures stay in the middle and keep their shape, the main box is found from another page
  CHECK: node check.mjs BUILD_DIR testers
  EXPECT: TESTERS_OK
  EVIDENCE: 28 Dec, TESTERS_OK
- [x] F1r: what a third fresh tester found with the mouse: resizing the main box leaves a box he moved where he put it, a picture made bigger stays in the middle. Bigger boxes can still run under the words; the words are his to move
  CHECK: node check.mjs BUILD_DIR mouse
  EXPECT: MOUSE_OK
  EVIDENCE: 28 Dec, MOUSE_OK
- [x] F1s: his "command 0 it shortcuts for zooming to full 100% size" and an icon button that does the same
  CHECK: node check.mjs BUILD_DIR actual
  EXPECT: ACTUAL_OK
  EVIDENCE: 28 Dec, ACTUAL_OK
- [x] F1t: his "i was put into some weird home screen ... the work got deleted": the editor's tabs and home screen are out of reach, only his own file is ever saved, older copies are kept beside the page and Claude can put one back
  CHECK: node check.mjs BUILD_DIR home
  EXPECT: HOME_OK
  EVIDENCE: 28 Dec, HOME_OK. His board of 21:50 UTC was put back: the save that reached the page at 22:12 UTC matches it layer for layer
- [x] F1u: his "collapse each side panel alone": each side closes and opens on its own, the board does not jump, a reload remembers. And typed margins for the names, from the left and the bottom, which went with the old bar
  CHECK: node check.mjs BUILD_DIR panels
  EXPECT: PANELS_OK
  EVIDENCE: 28 Dec, PANELS_OK
- [x] F1v: his "i thoguht modifying the safety net was supposed to change the rest": the box he put beside the board leads by itself, no button. What he had already changed in it, its name centred, goes to the eleven when the page opens. Centred names stay centred at any size
  CHECK: node check.mjs BUILD_DIR leads
  EXPECT: LEADS_OK
  EVIDENCE: 28 Dec, LEADS_OK on copies of his real board
- [x] F1w: his "build from where i am": his board of 23:11 UTC opens with nothing moved and is kept as his-board-now.fig
  CHECK: node check.mjs BUILD_DIR inside
  EXPECT: INSIDE_OK
  EVIDENCE: 28 Dec, INSIDE_OK on his board of 23:28 UTC, the newest then
- [x] F1x: his "changing the stroke of the the net in the safety net object, etc. but for all elements": every visible part of all eleven pictures can be recoloured, made thicker or thinner, hidden and selected, one picture at a time or all together
  CHECK: node check.mjs BUILD_DIR inside
  EXPECT: INSIDE_OK
  EVIDENCE: 28 Dec, INSIDE_OK and PIECES2_OK, 48 parts
- [x] F1y: his "play with these as a grid and control spcing between squares and inner square": the boxes have space across and down, size and room around the picture; the net has squares across and down and their size; repeated pieces in the other pictures have spacing, size and inner size
  CHECK: node check.mjs BUILD_DIR spacing
  EXPECT: SPACING_OK
  EVIDENCE: 28 Dec, SPACING_OK
- [x] F1z: a fresh reading of the code and two fresh testers, what they found is fixed. Boxes that reach the words are left to him, and the bar says so
  CHECK: node check.mjs BUILD_DIR pieces2, found
  EXPECT: PIECES2_OK, FOUND_OK
  EVIDENCE: 28 Dec, both
- [x] F1aa: his "modify the corner radius for the ai draws the screen here": every rounded shape inside a picture has its corners as a number, all at once too, and the boxes have theirs
  CHECK: node check.mjs BUILD_DIR corners
  EXPECT: CORNERS_OK
  EVIDENCE: 29 Dec, CORNERS_OK on his board of 03:43 UTC
- [x] F1ab: every layer in every picture has a plain name, each outline is joined to its shape and the pieces are grouped, with the drawing unchanged (his "you are not grouping and combining things well enough")
  CHECK: node check.mjs <build> layers
  EXPECT: LAYERS_OK
  EVIDENCE: 29 Dec, passed on his saved board of that day (17:09 UTC) as well as the copy kept here. Every other mode passed again after it. No fresh testers were run on this change.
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
5. `node inject.mjs <build>`, `python3 shorten.py <build>`, `bash onefile.sh <build> <out> <esbuild>`, then the checks of F1k to F1o. board.js is the bar and the main box, inside.js the board controls in the right panel, keep.js the saving. `still` and the others that start from his layout need the page from before a change saved as live.html in the build. Checks named in older gates above went with the bar they tested.
6. Put the Swipe checkout back as it was. Nothing in that repo changes.
