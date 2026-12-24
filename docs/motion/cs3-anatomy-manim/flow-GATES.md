# Gates: the board stays put and everything around it changes

His ask, 24 Dec 2026: "i think we should also figure out a wy to make this entire page feel more fluid like somehow like maybe just keep
the big harness board in the middle and everything around it changes when it scrolls? we may have to rethink a couple things and
transitions but if we solve that we can fix."

- [x] F1: one board stays on screen from the first section to the last, and each part's card leaves its slot, becomes its picture and goes back
  CHECK: node place/check-flow.mjs story
  EXPECT: STORY_OK
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/docs/motion/cs3-anatomy-manim; path=9a5d3254306b/16 entries; EXPECT=matched; output-sha256=1eb1d7e3f401d14c914829114d77e2c9f4a2566fd35a39f66c945882942528a7; output-bytes=9
- [x] F2: at 1440, 1120, 1024, 768 and 390 the words, the board and the picture stay on screen with no sideways scroll, and words never sit under the picture
  CHECK: node place/check-flow.mjs fit
  EXPECT: FIT_OK
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/docs/motion/cs3-anatomy-manim; path=9a5d3254306b/16 entries; EXPECT=matched; output-sha256=7c28bc41fc500284ff8d65c03f6e9a05edba55b7a1cfb62692ad0aa83f6dbd9c; output-bytes=7
- [x] F3: scrolling fast, backwards or stopping half way never leaves a card stranded, and the sliders, menu, rooms and replay work
  CHECK: node place/check-flow.mjs use
  EXPECT: USE_OK
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/docs/motion/cs3-anatomy-manim; path=9a5d3254306b/16 entries; EXPECT=matched; output-sha256=2db3441b28bcd1c1af3770b714dd27b7693446fba8a98d274f7185f99597d339; output-bytes=7
- [x] F4: the words are the canvas's own
  CHECK: node place/check-flow.mjs words
  EXPECT: WORDS_OK
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/docs/motion/cs3-anatomy-manim; path=9a5d3254306b/16 entries; EXPECT=matched; output-sha256=98ccd398ae5865a23676830a5587ef144b4d896b43e8cff818ec99c2b9eb6c98; output-bytes=9
- [x] F5: the moves looked at frame by frame from one part to the next, on desktop and phone
  EVIDENCE: the lift, flight, turn, picture and return looked at step by step at 1440 and 390, settled states at 1024 and 768, and with the sliders open. Stills only, not watched on a real phone.

The same day he also asked for even space inside the picture cards (measured by check.mjs rooms) and for each section to keep its real
name with the nickname beside it (check.mjs words, check-flow.mjs words).
