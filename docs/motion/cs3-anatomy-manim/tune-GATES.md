# Gates: sliders on the harness page

His ask, 24 Dec 2026: "can you just give me a slider to control the height? maybe some more? but actually i think your nicknames were
better i see why you did it. i dont like the way the center console thing looks from above. can we just use the like riser its sitting on
and make that the screen instead?"

- [x] S1: ten rooms draw through their whole move, wide and narrow, at the starting values
  CHECK: node place/check.mjs rooms
  EXPECT: ROOMS_OK
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/docs/motion/cs3-anatomy-manim; path=9a5d3254306b/16 entries; EXPECT=matched; output-sha256=1ccb5983fef497bb2ba16b269aa647998346add8d40ccd6a936d8bcdf86aa08d; output-bytes=9
- [x] S2: nicknames on the board, each section titled with its real name and the nickname beside it, every other word from the canvas
  CHECK: node place/check.mjs words
  EXPECT: WORDS_OK
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/docs/motion/cs3-anatomy-manim; path=9a5d3254306b/16 entries; EXPECT=matched; output-sha256=98ccd398ae5865a23676830a5587ef144b4d896b43e8cff818ec99c2b9eb6c98; output-bytes=9
- [x] S3: plays, replays, links and fits at 390, 768, 1024 and 1440
  CHECK: node place/check.mjs page
  EXPECT: PAGE_OK
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/docs/motion/cs3-anatomy-manim; path=9a5d3254306b/16 entries; EXPECT=matched; output-sha256=27d70e7b791ffa73931451a64ea1ef4afc0a7ed7269e41c2931f328955f4092c; output-bytes=8
- [x] S4: every slider moved to both ends changes the picture, keeps it inside its frame, survives a reload and resets
  CHECK: node place/check.mjs sliders
  EXPECT: SLIDERS_OK
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/docs/motion/cs3-anatomy-manim; path=9a5d3254306b/16 entries; EXPECT=matched; output-sha256=70f9427dea8f574e2eb6ba3ba79d4e0057e7b49a14c9a94bf82a8a62e35477e8; output-bytes=11
- [x] S5: the middle is one slab whose top is the screen, looked at from above and tipped
  EVIDENCE: seen flat, part way over, tipped, filling in and green, with the panel open at 1440, 1024 and 390.
