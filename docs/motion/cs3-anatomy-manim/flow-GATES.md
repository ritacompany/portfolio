# Gates: the harness follows the scroll

His words, 25 Dec 2026, on the pinned page: "record yourself scrolling through this and see how this behaves. it is really bad and jumpy
... you are just putting the text above it too. just left allign the board at first then we can play with moving it around more as we go on.
i dont know if its spacing between secitons or what but there is just no time for spacing and the timing si all crazy please make sure you
are using the proper animation setup based on the repos and skills we use. we also have smooth scroll on all these pages"

Still standing from before: the original transitions, nothing left behind, no dark layer behind words, no word over the drawing, the canvas's
words with real names and nicknames.

- [x] S1: the site's own setup runs it: GSAP 3.13.0, ScrollTrigger and Lenis 1.1.20 at 0.1 and wheel 1, one timeline scrubbed by the scroll, no clock, timer or snap of its own
  CHECK: node place/check-flow.mjs setup
  EXPECT: SETUP_OK
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/docs/motion/cs3-anatomy-manim; path=ad1d700ee184/16 entries; EXPECT=matched; output-sha256=917cf1a6702d0fa0aad21c922e2f41047f60004fed0d3f5376c8b0662ad01805; output-bytes=9
- [x] S2: the drawing never moves unless the page does, a place on the page always shows the same picture, and a steady scroll never makes the drawing lurch
  CHECK: node place/check-flow.mjs smooth
  EXPECT: SMOOTH_OK
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/docs/motion/cs3-anatomy-manim; path=ad1d700ee184/16 entries; EXPECT=matched; output-sha256=30df4783ac22c8ae42bc27871cf1ab5601a4e5a2e5cdf730123bf347a05e0fbd; output-bytes=10
- [x] S3: on wide screens the drawing sits left with the words beside it, on narrow ones under it; no word crosses the drawing at any point of the scroll
  CHECK: node place/check-flow.mjs clear
  EXPECT: CLEAR_OK
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/docs/motion/cs3-anatomy-manim; path=ad1d700ee184/16 entries; EXPECT=matched; output-sha256=9f90931bad5098573f03c306f403d29cb68bdf444899f8897a8a17385b256f98; output-bytes=9
- [x] S4: every part has time: its words hold still while its picture draws, then there is a stretch with no words before the next
  CHECK: node place/check-flow.mjs pace
  EXPECT: PACE_OK
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/docs/motion/cs3-anatomy-manim; path=ad1d700ee184/16 entries; EXPECT=matched; output-sha256=5673bf98d5cbe0a9fa826e32062b43caa447ddad1508057d8c21a138a408cd5b; output-bytes=8
- [x] S5: the original moves play between parts, and the menu, rooms, arrow keys, sliders and reduced motion work
  CHECK: node place/check-flow.mjs use
  EXPECT: USE_OK
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/docs/motion/cs3-anatomy-manim; path=ad1d700ee184/16 entries; EXPECT=matched; output-sha256=2db3441b28bcd1c1af3770b714dd27b7693446fba8a98d274f7185f99597d339; output-bytes=7
- [x] S6: the words are the canvas's own, with real names and nicknames
  CHECK: node place/check-flow.mjs words
  EXPECT: WORDS_OK
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/docs/motion/cs3-anatomy-manim; path=ad1d700ee184/16 entries; EXPECT=matched; output-sha256=98ccd398ae5865a23676830a5587ef144b4d896b43e8cff818ec99c2b9eb6c98; output-bytes=9
- [x] S7: a real wheel scroll is recorded at 1440 and 390 and watched, and a fresh reviewer who saw only the recording finds no P0
  EVIDENCE: three rounds on 25 Dec, docs/motion/cs3-harness-scroll/review_log.md. Rounds 1 and 2 found six P0s, all fixed. Round 3 found none
