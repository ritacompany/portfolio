# Gates: the harness scroll in its place on the CS3 page

OWNS: docs/motion/cs3-harness-scroll/in-place/**

His words, 30 Dec 2026: "go back to looking at the scroll in its actual place, with the real CS3 text around it, using the updated line drawings. Make one private page I can scroll that shows the end of the section before it, the harness scroll and the start of the section after it. Take the words from my CS3 canvas exactly as they are, and don't change my canvas or my Flat board."

Scope: one page, his canvas section, then version D in the line drawings, then the place of the next section, joined as one scroll.

The checks need IN_OUT (the built page), CANVAS (a folder with the canvas's Main.dc.html and harness-a.dc.html) and SCROLL (the built scroll page).

- [x] I1: every word of the section before, and every word that shows beside or over the drawing, is on his canvas letter for letter
  CHECK: node check.mjs words
  EXPECT: WORDS_OK
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/docs/motion/cs3-harness-scroll/in-place; path=458d9551bb4d/16 entries; EXPECT=matched; output-sha256=4abc04cfa38456e20456f47ca85d1cceb6e4de51edcddbe2b800d66b7570ed39; output-bytes=47
- [x] I2: the page runs through as one scroll: the section before leaves as the board arrives, the board holds still from its first move to its last, then lets go into what follows, with no dead stop on the way in
  CHECK: node check.mjs joins
  EXPECT: JOINS_OK
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/docs/motion/cs3-harness-scroll/in-place; path=458d9551bb4d/16 entries; EXPECT=matched; output-sha256=fd38b73c7a16d3f05a0f124b7ce18b02e2b90c4c00e335e166d40eabff8ad8b9; output-bytes=9
- [x] I3: the drawings, their order and their pace are the current scroll's own: every stretch draws the same picture and is as long, but for the still start that a page above it replaces
  CHECK: node check.mjs same
  EXPECT: SAME_OK
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/docs/motion/cs3-harness-scroll/in-place; path=458d9551bb4d/16 entries; EXPECT=matched; output-sha256=6096fa6fa92ebd6e6189498eab82d1a33c87fa598b717a132b713e70098ad783; output-bytes=21
- [x] I4: it works at 390, 768, 1280, 1440 and 1920: wheel, play and pause, notes and pace kept after a reload, resizing keeps the place, reduced motion, nothing wider than the window
  CHECK: node check.mjs use
  EXPECT: USE_OK
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/docs/motion/cs3-harness-scroll/in-place; path=458d9551bb4d/16 entries; EXPECT=matched; output-sha256=2db3441b28bcd1c1af3770b714dd27b7693446fba8a98d274f7185f99597d339; output-bytes=7
- [x] I5: looked at by eye through both joins and every stop, desktop and phone, and used by two fresh testers
  EVIDENCE: 30 Dec, looked at at 1440 and 390 through every stop, at 768, 1024, 1920, 390 by 664 and 844 by 390 in parts. Two testers found eight faults between them, two of them the same: reloads, keys during play, the notes at 1024, buttons over words on a phone, a phone on its side, the page creeping with the notes open, a narrow window. All fixed, each now a check in `use`
- [x] I6: his canvas and his Flat board are at the versions they were before this work
  EVIDENCE: 30 Dec, the canvas is still at 1798073845-d989, the version read. The Flat board (1798565132-4cc0) was never opened for writing
