# Gates: the plan sheet, words and moves together

His go ahead, 26 Dec 2026: "do it", to one sheet with the words and the moves together, stop by stop. He fixes the words.

His correction, 30 Dec: "we will be doing every room this is just a starting point. all rooms should be part of this."

- [x] P1: every stop is there in order, all ten rooms with the full trip, with a picture of the screen, what moves, its words and its time, and every word matches the CS3 canvas
  CHECK: node check.mjs content
  EXPECT: CONTENT_OK
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/docs/motion/cs3-harness-scroll/sheet; path=df77ea84a967/16 entries; EXPECT=matched; output-sha256=7a5521af6559ffc69acaa09731dc74085c58461a7034fb830469a355b94d68b3; output-bytes=11
- [x] P2: he can change any words, tick or note a stop, and see the length change; it all saves and copies back
  CHECK: node check.mjs use
  EXPECT: USE_OK
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/docs/motion/cs3-harness-scroll/sheet; path=df77ea84a967/16 entries; EXPECT=matched; output-sha256=2db3441b28bcd1c1af3770b714dd27b7693446fba8a98d274f7185f99597d339; output-bytes=7
- [x] P3: his tool rules
  CHECK: node /home/user/ritacompany/claude-harness/skills/tool-defaults/scripts/tool-check.mjs index.html
  EXPECT: tool-check passed
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/docs/motion/cs3-harness-scroll/sheet; path=51c70cecfda9/16 entries; EXPECT=matched; output-sha256=569e1f61ec80c6c0e382921aa18fa6d4f4e5307e0b7ce990cf7d10b1a2b96beb; output-bytes=106
- [x] P4: looked at on desktop and phone, every picture shows the moment it names, and the new wording had the humanizer pass
  EVIDENCE: 26 Dec, contact sheet of all 29 stills and the page at 1440 and 390. Fixed: two highlight frames that kept the last dimming, the opening label, a comparison that was not like for like. Humanizer pass on the new wording: plain sentences, no dashes, nothing invented
