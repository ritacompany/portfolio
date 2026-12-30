# Gates: the laptop's screen

OWNS: prototypes/laptop-screen/**, docs/motion/laptop-screen/**

Scope: what happens on the laptop's screen in the Mondai Framework card, for Chadwick to choose from. Their words, 29 December, are in README.md. Nothing goes to the live site in this piece.

- [x] G1: Four ways from the M to the desktop. Each starts as the real picture, ends on the same desktop and looks unlike the others on the way
  CHECK: node checks/story.cjs ways
  EXPECT: story ways passed
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/prototypes/laptop-screen; path=dbf1b839fed5/16 entries; EXPECT=matched; output-sha256=c83a48d16e5472c2acee33ed267b26d85a8fbb3f9659703c7346384c7bd815b1; output-bytes=519

- [x] G2: Nothing jumps from one frame to the next in Loading line, there and back
  CHECK: node checks/story.cjs line
  EXPECT: story line passed
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/prototypes/laptop-screen; path=dbf1b839fed5/16 entries; EXPECT=matched; output-sha256=ad6a600b92ff200ee87f3ee50cdc867b5efd810c367e57682cff78a4f1cfdd85; output-bytes=90

- [x] G2b: The same for Into the dock
  CHECK: node checks/story.cjs dock
  EXPECT: story dock passed
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/prototypes/laptop-screen; path=dbf1b839fed5/16 entries; EXPECT=matched; output-sha256=56389b349a4baa33e260e09f22b099394f42a82c57010e6cc9b106422c8a41f6; output-bytes=89

- [x] G2c: The same for Breaks into blocks
  CHECK: node checks/story.cjs signal
  EXPECT: story signal passed
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/prototypes/laptop-screen; path=dbf1b839fed5/16 entries; EXPECT=matched; output-sha256=bd4333183b9d7d9122504cfae45a3c504fb2e074297cabc12e3b73713df7d27a; output-bytes=92

- [x] G2d: The same for The M opens up
  CHECK: node checks/story.cjs part
  EXPECT: story part passed
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/prototypes/laptop-screen; path=dbf1b839fed5/16 entries; EXPECT=matched; output-sha256=03d0cc924bdc51547196d10156e6de9b782315a17b68ee4f9dfd40c2b79a4c09; output-bytes=90

- [x] G3: The product is shown as it works: only the active item is completed, through Mark as complete, 2/4 becomes 3/4, the next item becomes active and the pace stays put
  CHECK: node checks/story.cjs truth
  EXPECT: story truth passed
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/prototypes/laptop-screen; path=dbf1b839fed5/16 entries; EXPECT=matched; output-sha256=45954bcb16160a41454db47db9c13f10ee2984982f83be63e3ae705ec036799a; output-bytes=520

- [x] G4: Three of Chadwick's own backgrounds switch, and every background control changes the picture
  CHECK: node checks/story.cjs background
  EXPECT: story background passed
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/prototypes/laptop-screen; path=dbf1b839fed5/16 entries; EXPECT=matched; output-sha256=d8259e7a0a8752e4278fda0c399de45d2d955fff66c4f93080a4057d4295e207; output-bytes=269

- [x] G5: On the turning laptop it starts once the screen faces you, is told while it still does, never starts over in view and holds during a flick
  CHECK: node checks/player.cjs turning
  EXPECT: player turning passed
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/prototypes/laptop-screen; path=dbf1b839fed5/16 entries; EXPECT=matched; output-sha256=143b74ef6e299761dedcfde67e151e1c657366df2361292cabce590d33920412; output-bytes=73

- [x] G6: Off screen nothing runs
  CHECK: node checks/player.cjs quiet
  EXPECT: player quiet passed
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/prototypes/laptop-screen; path=dbf1b839fed5/16 entries; EXPECT=matched; output-sha256=cdfce6bfcb5f5827f716054e12c0d26eb28e7d16e1031486616d9ab046c63761; output-bytes=21

- [x] G7: With less motion the screen rests on a still picture
  CHECK: node checks/player.cjs calm
  EXPECT: player calm passed
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/prototypes/laptop-screen; path=dbf1b839fed5/16 entries; EXPECT=matched; output-sha256=888ad300ec733480a42844927bb3ad9899a169489dc0f27444b224eda0210ad5; output-bytes=20

- [x] G8: At rest the M on the laptop looks as it did before
  CHECK: node checks/player.cjs same
  EXPECT: player same passed
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/prototypes/laptop-screen; path=dbf1b839fed5/16 entries; EXPECT=matched; output-sha256=0159d2f6b60fc144cf007bf0014eee5460923e86aaf47a1086ffbb428750addf; output-bytes=61

- [x] G9: On the card at its real size the item titles and the count are big enough at 1440 and 390, and the tick is at 768
  CHECK: node checks/size.cjs
  EXPECT: size passed
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/prototypes/laptop-screen; path=dbf1b839fed5/16 entries; EXPECT=matched; output-sha256=590a37c4631e862999e5999aeeda206bc43a2d126cbeedf133bea6060b81ecda; output-bytes=187

- [x] G10: The page works at 1440: every control, their own pictures, pick, send back, reload and full screen
  CHECK: node checks/tool.cjs 1440 900
  EXPECT: tool 1440 passed
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/prototypes/laptop-screen; path=dbf1b839fed5/16 entries; EXPECT=matched; output-sha256=cd7c5b1b722cb80871dc13ddbdc82cbe5e4205fd8abbc27e844302fc432fefc9; output-bytes=17

- [x] G10b: The page works at 768: every control, their own pictures, pick, send back, reload and full screen
  CHECK: node checks/tool.cjs 768 1024
  EXPECT: tool 768 passed
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/prototypes/laptop-screen; path=dbf1b839fed5/16 entries; EXPECT=matched; output-sha256=edb06af7a66db3daf29bf3fe9ea9c0cf1840066dee10426d3a20941461329c41; output-bytes=16

- [x] G10c: The page works at 390: every control, their own pictures, pick, send back, reload and full screen
  CHECK: node checks/tool.cjs 390 844
  EXPECT: tool 390 passed
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/prototypes/laptop-screen; path=dbf1b839fed5/16 entries; EXPECT=matched; output-sha256=bf491b582a4d43ff6338dfc557f818cc2adbd745ecfc6e0cba369561c9965376; output-bytes=16

- [x] G11: site/, the laptop designer, the turntable and the cursor are untouched
  CHECK: node checks/untouched.mjs
  EXPECT: untouched passed
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/prototypes/laptop-screen; path=dbf1b839fed5/16 entries; EXPECT=matched; output-sha256=0bf8536616182f05993816dccadd509d2c22994ec578cf73ebefd4734bcec525; output-bytes=46

- [x] G12: Frames of every way in, the click and the turning card were looked at by the builder and by fresh eyes, and what was off was fixed (docs/motion/laptop-screen/review_log.md)
  EVIDENCE: sheets of all four ways, both ways of opening the browser, the card at 1440 and 390 and a minute of turning were looked at; six P0s from fresh eyes, five fixed and one was the sheet itself; the rest is in the review log

- [x] G13: Two testers who never saw the code used the page, and what they found was fixed
  EVIDENCE: nine separate faults, all fixed, the main ones added to checks/tool.cjs; listed in the review log

- [ ] G14: Chadwick has felt it on the page and sent a pick back or said it is right. Theirs to close
