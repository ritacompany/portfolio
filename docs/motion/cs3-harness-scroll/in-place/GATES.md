# Gates: the harness scroll in its place on the CS3 page

OWNS: docs/motion/cs3-harness-scroll/in-place/**

His words, 30 Dec 2026, first ask: "go back to looking at the scroll in its actual place, with the real CS3 text around it [...] Take the words from my CS3 canvas exactly as they are, and don't change my canvas or my Flat board."

His words, 30 Dec 2026, second ask: "this whole moment right in the beginning when you're scrolling and all these like balls [...] are like shooting into the center [...] feels like really fast almost to the point you don't know what's happening", "why can't we just do that piece by piece so like as you're scrolling in", "we just have to time the fading of the other elements properly", "when I scroll into the items it shouldn't have that little green corner that navigates in the section or between the sections", "the whole point of that is to be able to see a trace like from a distance and that all of them kind of connect as it goes on but i don't know that needs to show up necessarily if i'm zoom into them", "add the sections above this like so it's a full page".

His words, 30 Dec 2026, third ask: "there is just one section right now says there are ten parts to it. That section is way too blank [...] we need the harness fully", "the other part that has to be adjusted is good, though. I like that", "as soon as it's zoomed in on this at all [...] as it's zooming in, honestly, like the text should fade in", "It's only there for like half a second. In fact, it's not even there for the whole animation", "we already have a standardized version of how we do the animations on these pages, and the pages need to match up to that", "It should be all caps", "use the framework case study as an example for how the you know the layout should be and the design should be for the case study header section", "you should use 164 just make sure it doesn't wrap".

2 Jan 2027: he picked round 10, version A, for the opening ("I think overall this makes sense and this is good ... So I guess that means I like A", said in the harness chat). K3 and K4 now hold that opening. How long words stay up is being worked out in its own chat, so the pace rule here is the old one.

His words, 2 Jan, on the plan for the ten parts: "Shorter stop or full section, what do we mean by differentiating that, you know? And what does that feel like when you're scrolling through within the universe itself? I think this could also be something that connects the portfolio, how long the text stays for the unscroll session as well". K14 and K15 hold that.

The gates of the first two asks (I1 to I6, J1 to J10) were all met on commits 3104b5a and the ones after it; what they held is carried into the ones below.

The checks need IN_OUT (the built page), CANVAS (a folder with the canvas's Main.dc.html and Master-2.dc.html) and SCROLL (the built scroll page).

- [x] K1: the header is his Framework CS Master with this case study's words: DESIGN SYSTEM CS in capitals at 164, one line at every width and filling the frame, his new nav bar, and every part where the frame has it at 1440
  CHECK: node check.mjs header
  EXPECT: HEADER_OK
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/docs/motion/cs3-harness-scroll/in-place; path=06ddd4264e52/16 entries; EXPECT=matched; output-sha256=5de8f665c83f9007c0bee77b31798a7be63a7af82d5a83480eccbef6635ba770; output-bytes=10
- [x] K2: the page arrives the way his case study pages do: text fades over 1.4 s, 0.15 s a line, pictures open from the top in 1.2 s, once, nothing skipped past stays hidden, and the board is there however he reaches it, up to 2560 wide
  CHECK: node check.mjs enter
  EXPECT: ENTER_OK
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/docs/motion/cs3-harness-scroll/in-place; path=06ddd4264e52/16 entries; EXPECT=matched; output-sha256=50470036c763d733b0747eba53beb63539c294d34c1e67372d4d298e565ef7be; output-bytes=9
- [x] K3: the harness is explained before any part goes, with the whole ten part board on screen: the headline, then three passages, each lighting the parts the canvas lights. Nowhere in the scroll is there more than 0.45 of a screen with nothing said. In each close visit the words are there by a fifth of the way in and stay until the camera is on its way back out
  CHECK: node check.mjs says
  EXPECT: SAYS_OK
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/docs/motion/cs3-harness-scroll/in-place; path=06ddd4264e52/16 entries; EXPECT=matched; output-sha256=0b184978d7367e2d0e8a2ed76bca1b0573edb392ef4e6eb207e52ec27c0147a3; output-bytes=8
- [x] K4: every word above the harness and in it is on his canvas letter for letter: the opening, the three close visits and the ending he approved on 2 Jan, whole, in order and nothing left out. Only the briefing's stand ins are not
  CHECK: node check.mjs words
  EXPECT: WORDS_OK
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/docs/motion/cs3-harness-scroll/in-place; path=06ddd4264e52/16 entries; EXPECT=matched; output-sha256=cee68b2150a5e1d7fa7b1e269e71b858c230cfcea357594dc03297181ff1ae43; output-bytes=46
- [x] K5: the piece by piece part he liked still holds: one piece at a time, in order, in view, at least a third of a screen each
  CHECK: node check.mjs pieces
  EXPECT: PIECES_OK
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/docs/motion/cs3-harness-scroll/in-place; path=06ddd4264e52/16 entries; EXPECT=matched; output-sha256=43f99af9c0d3314a5f7f3e875b88cdd6f534a7206f165cc6bc6c05206a2617ec; output-bytes=10
- [x] K6: in the three close visits the rest starts to fade only once the piece has landed, and is gone before the object moves
  CHECK: node check.mjs fades
  EXPECT: FADES_OK
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/docs/motion/cs3-harness-scroll/in-place; path=06ddd4264e52/16 entries; EXPECT=matched; output-sha256=cb9fab8c16e43e14db7676be0bc0947f73d064681270a995561e05c835ee933c; output-bytes=9
- [x] K7: no green slab, no path once zoomed in, and the path only grows and closes at the end
  CHECK: node check.mjs path
  EXPECT: PATH_OK
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/docs/motion/cs3-harness-scroll/in-place; path=06ddd4264e52/16 entries; EXPECT=matched; output-sha256=338e4636ec3cc397136d452417a2b1acc677c0d73518442a8f47e09276f1b291; output-bytes=8
- [x] K8: nothing in the drawing jumps between one stretch and the next
  CHECK: node check.mjs seams
  EXPECT: SEAMS_OK
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/docs/motion/cs3-harness-scroll/in-place; path=06ddd4264e52/16 entries; EXPECT=matched; output-sha256=cc6ee008faaa2554bcdbff5a59bcb4397a90f48811accc7694859027a8345195; output-bytes=9
- [x] K9: the page runs as one scroll into and out of the board
  CHECK: node check.mjs joins
  EXPECT: JOINS_OK
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/docs/motion/cs3-harness-scroll/in-place; path=06ddd4264e52/16 entries; EXPECT=matched; output-sha256=fd38b73c7a16d3f05a0f124b7ce18b02e2b90c4c00e335e166d40eabff8ad8b9; output-bytes=9
- [x] K10: from 320 to 1920 nothing above the harness is cut, overlapped or wider than the window
  CHECK: node check.mjs above
  EXPECT: ABOVE_OK
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/docs/motion/cs3-harness-scroll/in-place; path=06ddd4264e52/16 entries; EXPECT=matched; output-sha256=e1905217e21f449514c516fb8183d80f2bafcdcc83a0e86eebdd9ae53733c693; output-bytes=9
- [x] K11: it still works at five widths: wheel, play, notes and pace, reload, resizing, reduced motion and every fault earlier testers found
  CHECK: node check.mjs use
  EXPECT: USE_OK
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/docs/motion/cs3-harness-scroll/in-place; path=06ddd4264e52/16 entries; EXPECT=matched; output-sha256=2db3441b28bcd1c1af3770b714dd27b7693446fba8a98d274f7185f99597d339; output-bytes=7
- [x] K12: looked at by eye, desktop and phone
  EVIDENCE: 2 Jan, the new opening looked at stop by stop at 1440, 1280 and 390 beside the canvas's picture of version A. The parts after it are unchanged since 30 Dec, when a fresh tester used the page. No new tester this round and no real phone
- [x] K13: his canvas and his Flat board are not changed by this work
  EVIDENCE: 2 Jan, the canvas was only read, at 1798911041-f329. The Flat board is still at 1798565132-4cc0
- [x] K14: the two kinds of stop can be felt one after the other on the page. The briefing is a short stop: one thing said, the camera closer but at least three other parts still in view, under two thirds of the shortest section. The sections have nothing else in view, and either say more than one thing or, in the cycle, draw a second picture. One button goes to each
  CHECK: node check.mjs stops
  EXPECT: STOPS_OK
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/docs/motion/cs3-harness-scroll/in-place; path=06ddd4264e52/16 entries; EXPECT=matched; output-sha256=f90c1cd5908be17b77be004bb9616c9eed174f5b4240b6a94f5be29bdabd0311; output-bytes=78
- [x] K15: nobody can take the briefing's words for real ones, and the timing chat has been told about the two kinds
  EVIDENCE: 2 Jan, the words are stand ins in a dashed box, looked at on desktop and phone; the words check leaves out only that box. Message sent to "Portfolio: how long the text stays up on scroll"
