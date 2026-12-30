# Gates: the harness scroll in its place on the CS3 page

OWNS: docs/motion/cs3-harness-scroll/in-place/**

His words, 30 Dec 2026, first ask: "go back to looking at the scroll in its actual place, with the real CS3 text around it [...] Take the words from my CS3 canvas exactly as they are, and don't change my canvas or my Flat board."

His words, 30 Dec 2026, second ask: "this whole moment right in the beginning when you're scrolling and all these like balls [...] are like shooting into the center [...] feels like really fast almost to the point you don't know what's happening", "why can't we just do that piece by piece so like as you're scrolling in", "we just have to time the fading of the other elements properly", "when I scroll into the items it shouldn't have that little green corner that navigates in the section or between the sections", "the whole point of that is to be able to see a trace like from a distance and that all of them kind of connect as it goes on but i don't know that needs to show up necessarily if i'm zoom into them", "add the sections above this like so it's a full page".

The gates of the first ask (I1 to I6) were all met on commit 3104b5a; what they held is carried into the ones below.

The checks need IN_OUT (the built page), CANVAS (a folder with the canvas's Main.dc.html and harness-a.dc.html) and SCROLL (the built scroll page).

- [ ] J1: the page has every section of his Master above the harness, in order, and every word there and beside or over the drawing is on his canvas letter for letter
  CHECK: node check.mjs words
  EXPECT: WORDS_OK
- [ ] J2: one piece at a time. The middle screen is empty until the first part, each part adds only its own piece, a piece is in view and takes at least a third of a screen of scroll to cross, and the moment where all ten went at once is gone
  CHECK: node check.mjs pieces
  EXPECT: PIECES_OK
- [ ] J3: the other rooms and the middle start to fade only once the piece has landed, and are gone before the object makes its move
  CHECK: node check.mjs fades
  EXPECT: FADES_OK
- [ ] J4: no green slab anywhere, and no path once zoomed in. On the whole board the path only grows, room to room, and closes at the end
  CHECK: node check.mjs path
  EXPECT: PATH_OK
- [ ] J5: nothing jumps: the drawing at the end of one stretch is the drawing at the start of the next, and the words and flat picture stretches are as long as they were
  CHECK: node check.mjs seams
  EXPECT: SEAMS_OK
- [ ] J6: the page runs as one scroll: the section before leaves as the board arrives, the board holds still, then lets go
  CHECK: node check.mjs joins
  EXPECT: JOINS_OK
- [ ] J7: at 1440 the sections above are the size they are on his canvas, and from 320 to 1920 nothing is cut, overlapped or wider than the window
  CHECK: node check.mjs above
  EXPECT: ABOVE_OK
- [ ] J8: it still works at 390, 768, 1280, 1440 and 1920: wheel, play, notes and pace, reload, resizing, reduced motion, every fault the earlier testers found, and a quick way to the harness
  CHECK: node check.mjs use
  EXPECT: USE_OK
- [ ] J9: looked at by eye down the whole page and through every part, desktop and phone, and used by a fresh tester
  EVIDENCE: pending
- [ ] J10: his canvas and his Flat board are at the versions they were before this work
  EVIDENCE: pending
