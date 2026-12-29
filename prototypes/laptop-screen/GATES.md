# Gates: the laptop's screen

OWNS: prototypes/laptop-screen/**, docs/motion/laptop-screen/**

Scope: what happens on the laptop's screen in the Mondai Framework card, for Chadwick to choose from. Their words, 29 December, are in README.md. Nothing goes to the live site in this piece.

- [ ] G1: Four ways from the M to the desktop. Each starts as the real picture, ends on the same desktop and looks unlike the others on the way
  CHECK: node checks/story.cjs ways
  EXPECT: story ways passed

- [ ] G2: Nothing jumps from one frame to the next in any of the four, there or back
  CHECK: node checks/story.cjs line && node checks/story.cjs dock && node checks/story.cjs signal && node checks/story.cjs part
  EXPECT: story part passed

- [ ] G3: The product is shown as it works: only the active item is completed, through Mark as complete, 2/4 becomes 3/4, the next item becomes active and the pace stays put
  CHECK: node checks/story.cjs truth
  EXPECT: story truth passed

- [ ] G4: Three of Chadwick's own backgrounds switch, and every background control changes the picture
  CHECK: node checks/story.cjs background
  EXPECT: story background passed

- [ ] G5: On the turning laptop it starts once the screen faces you, is told while it still does, never starts over in view and holds during a flick
  CHECK: node checks/player.cjs turning
  EXPECT: player turning passed

- [ ] G6: Off screen nothing runs
  CHECK: node checks/player.cjs quiet
  EXPECT: player quiet passed

- [ ] G7: With less motion the screen rests on a still picture
  CHECK: node checks/player.cjs calm
  EXPECT: player calm passed

- [ ] G8: At rest the M on the laptop looks as it did before
  CHECK: node checks/player.cjs same
  EXPECT: player same passed

- [ ] G9: On the card at its real size the item titles and the count are big enough at 1440 and 390, and the tick is at 768
  CHECK: node checks/size.cjs
  EXPECT: size passed

- [ ] G10: The page works at 1440, 768 and 390: every control, a picture of their own, pick, send back, reload and full screen
  CHECK: node checks/tool.cjs 1440 900 && node checks/tool.cjs 768 1024 && node checks/tool.cjs 390 844
  EXPECT: tool 390 passed

- [ ] G11: site/, the laptop designer, the turntable and the cursor are untouched
  CHECK: node checks/untouched.mjs
  EXPECT: untouched passed

- [ ] G12: Frames of every way in, the click and the turning card were looked at by the builder and by fresh eyes, and what was off was fixed (docs/motion/laptop-screen/review_log.md)

- [ ] G13: Two testers who never saw the code used the page, and what they found was fixed
