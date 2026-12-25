# Gates: one harness, one scroll, the original transitions

His ask, 24 and 25 Dec 2026: keep the big harness board in the middle while the page scrolls and changes around it. Then, on the first try:
"the point is that there would be nimations that transition it around as it scrolls down. we would reposition things and such so text
doesnt overlap or we use some other strategy but dark backgrounds behind text looks crazy. the whole point is that the animationa lready
had built in transitions for sessions clearly as you were already using them ... I dont know why you are leaving the box there behind
animation changes and stuff or doing new ones"

- [x] F1: one drawing for the whole page, and between two parts it plays the original moves: the room tips up, the camera pulls out to the whole board, goes into the next room, the object moves and the room lies flat
  CHECK: node place/check-flow.mjs story
  EXPECT: STORY_OK
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/docs/motion/cs3-anatomy-manim; path=ad1d700ee184/16 entries; EXPECT=matched; output-sha256=1eb1d7e3f401d14c914829114d77e2c9f4a2566fd35a39f66c945882942528a7; output-bytes=9
- [x] F2: nothing left from the first try: no flying card, no empty slot, no dark layer behind words
  CHECK: node place/check-flow.mjs gone
  EXPECT: GONE_OK
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/docs/motion/cs3-anatomy-manim; path=ad1d700ee184/16 entries; EXPECT=matched; output-sha256=bfc0fea4937fce97282604903b3d71ae10f7e2e10937fb5607a249a0663138a8; output-bytes=8
- [x] F3: at 1440, 1280 by 720, 1120, 1024, 768 and 390 no word is ever drawn over the board, a room or a picture, at any point of the scroll
  CHECK: node place/check-flow.mjs clear
  EXPECT: CLEAR_OK
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/docs/motion/cs3-anatomy-manim; path=ad1d700ee184/16 entries; EXPECT=matched; output-sha256=9f90931bad5098573f03c306f403d29cb68bdf444899f8897a8a17385b256f98; output-bytes=9
- [x] F4: scrolling fast, backwards or stopping half way always comes to rest on a finished view, and the menu, rooms, replay and sliders work
  CHECK: node place/check-flow.mjs use
  EXPECT: USE_OK
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/docs/motion/cs3-anatomy-manim; path=ad1d700ee184/16 entries; EXPECT=matched; output-sha256=2db3441b28bcd1c1af3770b714dd27b7693446fba8a98d274f7185f99597d339; output-bytes=7
- [x] F5: the words are the canvas's own, with real names and nicknames
  CHECK: node place/check-flow.mjs words
  EXPECT: WORDS_OK
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/docs/motion/cs3-anatomy-manim; path=ad1d700ee184/16 entries; EXPECT=matched; output-sha256=98ccd398ae5865a23676830a5587ef144b4d896b43e8cff818ec99c2b9eb6c98; output-bytes=9
- [x] F6: a whole transition looked at step by step on desktop and phone
  EVIDENCE: 25 Dec, frames of opening to part 1, 1 to 2 and rests at 1440, 1280 by 720, 768 and 390. The board opens, the room tips, moves and lies flat, tips back and pulls out. Fixed on the way: a turning corner reached the headline, and the opening paragraph sat against the menu at 720 high
