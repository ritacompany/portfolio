# Gates: the harness as a place, all ten rooms

His ask, 24 Dec 2026: yes to the harness as a place with a room for each part. What yes meant: connect the cycle and the final say
to their flat pictures next, then draw the other seven.

- [x] P1: every one of the ten rooms goes from its object into its own flat picture, wide and narrow, with no drawing errors
  CHECK: node place/check.mjs rooms
  EXPECT: ROOMS_OK
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/docs/motion/cs3-anatomy-manim; path=b7e10c1e1161/16 entries; EXPECT=matched; output-sha256=1ccb5983fef497bb2ba16b269aa647998346add8d40ccd6a936d8bcdf86aa08d; output-bytes=9
- [x] P2: the words on the page are the canvas's current words (round 8) and nothing is written for the seven unwritten sections
  CHECK: node place/check.mjs words
  EXPECT: WORDS_OK
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/docs/motion/cs3-anatomy-manim; path=b7e10c1e1161/16 entries; EXPECT=matched; output-sha256=98ccd398ae5865a23676830a5587ef144b4d896b43e8cff818ec99c2b9eb6c98; output-bytes=9
- [x] P3: no sideways scroll at 390, 768, 1024 and 1440, every picture plays when reached, replay works and a room in the overview goes to its section
  CHECK: node place/check.mjs page
  EXPECT: PAGE_OK
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/docs/motion/cs3-anatomy-manim; path=b7e10c1e1161/16 entries; EXPECT=matched; output-sha256=27d70e7b791ffa73931451a64ea1ef4afc0a7ed7269e41c2931f328955f4092c; output-bytes=8
- [x] P4: every room looked at through its whole move, wide and narrow, with nothing cut off or overlapping
  EVIDENCE: all ten rooms viewed at eight points through the move on the wide panel and seven on the phone, plus the finished page at 390, 768 and 1440. Six crowded or uneven layouts fixed and viewed again.
- [x] P5: the three pictures the canvas already has match it, and each new one says only what the canvas says that part does
  EVIDENCE: the cycle, the checkpoint and the final say laid out from the canvas's round 8 panels at the same 1360 by 560 and compared by eye. The seven new ones follow the picks in docs/motion/harness/state_list.md and the lines in the-harness-r8.json.
