# Gates: the harness scroll in its place on the CS3 page

OWNS: docs/motion/cs3-harness-scroll/in-place/**

His words, 30 Dec 2026, first ask: "go back to looking at the scroll in its actual place, with the real CS3 text around it [...] Take the words from my CS3 canvas exactly as they are, and don't change my canvas or my Flat board."

His words, 30 Dec 2026, second ask: "this whole moment right in the beginning when you're scrolling and all these like balls [...] are like shooting into the center [...] feels like really fast almost to the point you don't know what's happening", "why can't we just do that piece by piece so like as you're scrolling in", "we just have to time the fading of the other elements properly", "when I scroll into the items it shouldn't have that little green corner that navigates in the section or between the sections", "the whole point of that is to be able to see a trace like from a distance and that all of them kind of connect as it goes on but i don't know that needs to show up necessarily if i'm zoom into them", "add the sections above this like so it's a full page".

The gates of the first ask (I1 to I6) were all met on commit 3104b5a; what they held is carried into the ones below.

The checks need IN_OUT (the built page), CANVAS (a folder with the canvas's Main.dc.html and harness-a.dc.html) and SCROLL (the built scroll page).

- [x] J1: the page has every section of his Master above the harness, in order, and every word there and beside or over the drawing is on his canvas letter for letter
  CHECK: node check.mjs words
  EXPECT: WORDS_OK
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/docs/motion/cs3-harness-scroll/in-place; path=6d2ac0af7c2f/16 entries; EXPECT=matched; output-sha256=d001a6f85bc7307049bd4241f0c090c2ec15cc61a5a6a95c4abf9ee93431f074; output-bytes=46
- [x] J2: one piece at a time. The middle screen is empty until the first part, each part adds only its own piece, a piece is in view and takes at least a third of a screen of scroll to cross, and the moment where all ten went at once is gone
  CHECK: node check.mjs pieces
  EXPECT: PIECES_OK
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/docs/motion/cs3-harness-scroll/in-place; path=6d2ac0af7c2f/16 entries; EXPECT=matched; output-sha256=43f99af9c0d3314a5f7f3e875b88cdd6f534a7206f165cc6bc6c05206a2617ec; output-bytes=10
- [x] J3: the other rooms and the middle start to fade only once the piece has landed, and are gone before the object makes its move
  CHECK: node check.mjs fades
  EXPECT: FADES_OK
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/docs/motion/cs3-harness-scroll/in-place; path=6d2ac0af7c2f/16 entries; EXPECT=matched; output-sha256=cb9fab8c16e43e14db7676be0bc0947f73d064681270a995561e05c835ee933c; output-bytes=9
- [x] J4: no green slab anywhere, and no path once zoomed in. On the whole board the path only grows, room to room, and closes at the end
  CHECK: node check.mjs path
  EXPECT: PATH_OK
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/docs/motion/cs3-harness-scroll/in-place; path=6d2ac0af7c2f/16 entries; EXPECT=matched; output-sha256=338e4636ec3cc397136d452417a2b1acc677c0d73518442a8f47e09276f1b291; output-bytes=8
- [x] J5: nothing jumps: the drawing at the end of one stretch is the drawing at the start of the next, and the words and flat picture stretches are as long as they were
  CHECK: node check.mjs seams
  EXPECT: SEAMS_OK
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/docs/motion/cs3-harness-scroll/in-place; path=6d2ac0af7c2f/16 entries; EXPECT=matched; output-sha256=cc6ee008faaa2554bcdbff5a59bcb4397a90f48811accc7694859027a8345195; output-bytes=9
- [x] J6: the page runs as one scroll: the section before leaves as the board arrives, the board holds still, then lets go
  CHECK: node check.mjs joins
  EXPECT: JOINS_OK
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/docs/motion/cs3-harness-scroll/in-place; path=6d2ac0af7c2f/16 entries; EXPECT=matched; output-sha256=fd38b73c7a16d3f05a0f124b7ce18b02e2b90c4c00e335e166d40eabff8ad8b9; output-bytes=9
- [x] J7: at 1440 the sections above are the size they are on his canvas, and from 320 to 1920 nothing is cut, overlapped or wider than the window
  CHECK: node check.mjs above
  EXPECT: ABOVE_OK
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/docs/motion/cs3-harness-scroll/in-place; path=6d2ac0af7c2f/16 entries; EXPECT=matched; output-sha256=e1905217e21f449514c516fb8183d80f2bafcdcc83a0e86eebdd9ae53733c693; output-bytes=9
- [x] J8: it still works at 390, 768, 1280, 1440 and 1920: wheel, play, notes and pace, reload, resizing, reduced motion, every fault the earlier testers found, and a quick way to the harness
  CHECK: node check.mjs use
  EXPECT: USE_OK
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/docs/motion/cs3-harness-scroll/in-place; path=6d2ac0af7c2f/16 entries; EXPECT=matched; output-sha256=2db3441b28bcd1c1af3770b714dd27b7693446fba8a98d274f7185f99597d339; output-bytes=7
- [x] J9: looked at by eye down the whole page and through every part, desktop and phone, and used by a fresh tester
  EVIDENCE: 30 Dec, the sections above looked at at 320, 390, 768, 1024, 1100 and 1440, every stop at 1440 and 390, every way in at 390, 768, 1440 and 1920. One tester found one fault, the page running on while a note is written: fixed, now a check in `use`
- [x] J10: his canvas and his Flat board are at the versions they were before this work
  EVIDENCE: 30 Dec, the canvas is still at 1798073845-d989, the version read. This work never opened the Flat board for writing
