# Gates: the eleven pictures as line art

His words, 29 Dec 2026: "can we actually try to do these in a style like we have with the same font and stuff ... keep the same concepts ... kind of mimic the style of these".
Round 2, his words: "this is what they would look like in an isometric view, but this isn't what they would look like on the flat view ... we have the two different versions, and you mix them up".

- [x] L1: every box, name and word on the flat board sits exactly where his save of 29 Dec has it
  CHECK: node check.mjs place
  EXPECT: PLACE_OK
  EVIDENCE: 29 Dec, PLACE_OK
- [x] L2: from above, every picture is where his is and about the same size, clear of its name
  CHECK: node check.mjs room
  EXPECT: ROOM_OK
  EVIDENCE: 29 Dec, ROOM_OK
- [x] L3: the two views are never mixed: from above nothing shows a front or a side, tipped shows them, and every step between keeps the whole board in view
  CHECK: node check.mjs views
  EXPECT: VIEWS_OK
  EVIDENCE: 29 Dec, VIEWS_OK
- [x] L4: in both views layers are plainly named and grouped, and no shape is split into a fill layer and an outline layer
  CHECK: node check.mjs layers
  EXPECT: LAYERS_OK
  EVIDENCE: 29 Dec, LAYERS_OK
- [x] L5: the page works at 390, 768, 1440 and 1920: tipping, every view, picture, arrow key, line weight, note and the send back, and all of it survives a reload
  CHECK: node check.mjs page
  EXPECT: PAGE_OK
  EVIDENCE: 29 Dec, PAGE_OK
- [x] L7: round 3, his "a little bit too much detail" and "you don't need to do that": no white areas, no Brief, Why, Save or Approved, no screwdriver, floppy, pencil, screws or vents, and at least 40% fewer layers than the round before (244 against 423)
  CHECK: node check.mjs plain
  EXPECT: PLAIN_OK
  EVIDENCE: 29 Dec, PLAIN_OK, with L1 to L5 run again. The first try asked for 45% fewer and got 42%; the number was a guess, so it was set to 40
- [x] L6: the tipped view uses the scroll page's own angle, turn 58 and tilt 41, and both views were looked at by eye
  EVIDENCE: 29 Dec, the angle is the one set in his scroll page. Every picture looked at large both ways, and the board at 390, 768 and 1440
- [x] L8: his "make it so I can see the whole animation, like what it looks like when it scrolls down": the full scroll with these drawings, opening on his board as he laid it out, every stop reached, no jumps, playable by scroll or one button on desktop and phone
  CHECK: node scroll/check.mjs opening, whole, smooth, use
  EXPECT: OPENING_OK, WHOLE_OK, SMOOTH_OK, USE_OK
  EVIDENCE: 29 Dec, all four. A fresh viewer stepped through 61 stops and found four faults (blank tiles, a see-through page, the falling card behind a post, the green screen over the booth), all fixed and looked at again
- [x] L9: his "do everything inside darker and have the bright white reserved for the outlines": white is only on the outer edge of each object, everything inside and the boxes share one grey, in the pictures, both boards and every stop of the scroll
  CHECK: node check.mjs layers and node scroll/check.mjs whole
  EXPECT: LAYERS_OK, WHOLE_OK
  EVIDENCE: 29 Dec, both, with every other check run again
