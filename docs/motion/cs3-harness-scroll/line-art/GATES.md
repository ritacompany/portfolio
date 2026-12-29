# Gates: the eleven pictures as line art

His words, 29 Dec 2026: "can we actually try to do these in a style like we have with the same font and stuff ... keep the same concepts ... kind of mimic the style of these".

- [x] L1: all eleven are redrawn on his own board, and every box, name and word sits exactly where his save of 29 Dec has it
  CHECK: node check.mjs place
  EXPECT: PLACE_OK
  EVIDENCE: 29 Dec, PLACE_OK
- [x] L2: every picture stays inside its box, clear of its name, centred where his picture was
  CHECK: node check.mjs room
  EXPECT: ROOM_OK
  EVIDENCE: 29 Dec, ROOM_OK
- [x] L3: layers are plainly named and grouped, no shape is split into a fill layer and an outline layer, and lettering is Satoshi
  CHECK: node check.mjs layers
  EXPECT: LAYERS_OK
  EVIDENCE: 29 Dec, LAYERS_OK
- [x] L4: the page works at 390, 768, 1440 and 1920: every view, picture, arrow key, line weight, note and the send back, and all of it survives a reload
  CHECK: node check.mjs page
  EXPECT: PAGE_OK
  EVIDENCE: 29 Dec, PAGE_OK
- [x] L5: looked at by eye at real size, on a phone and large, beside his references
  EVIDENCE: 29 Dec, board at 1440, 390 and 768, and every picture at three times its size, checked against the four references
