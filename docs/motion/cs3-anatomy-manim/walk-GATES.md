# Gates: scroll through first, then fix one kind of thing at a time

His words, 25 Dec 2026: "scroll the entire page and u kind of mark for me what the section is somewhere with an annotation ... my
experience's starting point was just seeing the speed was off and things werent sized and didnt transition smoothly between different
eleents as i scrolled so it was more surface level originally ... if we create a "mode" or soething for may more quickly allow me to solve
the main issues and separate them cognitively"

- [x] W1: it opens on the scroll through: the whole page scrolls at full size with no controls but the marks, and a label names the part and the moment correctly the whole way down
  CHECK: node place/studio/check.mjs walk
  EXPECT: WALK_OK
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/docs/motion/cs3-anatomy-manim; path=2b12e777ffd7/16 entries; EXPECT=matched; output-sha256=2937fd86c58e92d3186a26158c415c074c83cfd1e7638223311a7a2e90ae6ac2; output-bytes=8
- [x] W2: speed, size and transitions can each be marked in one click without stopping the scroll, each mark lands on the right part and moment, shows on the map and can be taken back
  CHECK: node place/studio/check.mjs mark
  EXPECT: MARK_OK
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/docs/motion/cs3-anatomy-manim; path=2b12e777ffd7/16 entries; EXPECT=matched; output-sha256=9043856c798ec6b661bcec80e3c38f798b480f413c8e3d921cbcf03a63020045; output-bytes=8
- [x] W3: fixing shows one kind at a time with only the controls for what was marked, one click makes the obvious fix, and he can watch that moment again without scrolling
  CHECK: node place/studio/check.mjs fix
  EXPECT: FIX_OK
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/docs/motion/cs3-anatomy-manim; path=2b12e777ffd7/16 entries; EXPECT=matched; output-sha256=ad2da890f5ba6d41cfa8b3428d1a32cada671bd884be1e8b5673afce6133a7db; output-bytes=7
- [x] W4: everything from the last round still holds
  CHECK: node place/studio/check.mjs scroll && node place/studio/check.mjs text && node place/studio/check.mjs safety && node place/studio/check.mjs balance
  EXPECT: BALANCE_OK
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/docs/motion/cs3-anatomy-manim; path=2b12e777ffd7/16 entries; EXPECT=matched; output-sha256=193a57b64b489f5df7afa207ea5cd3376d2521cf84390b10158919363401ca33; output-bytes=39
- [x] W5: and the longer ones too
  CHECK: node place/studio/check.mjs controls && node place/studio/check.mjs place && node place/studio/check.mjs smooth && node place/studio/check.mjs slower
  EXPECT: SLOWER_OK
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/docs/motion/cs3-anatomy-manim; path=2b12e777ffd7/16 entries; EXPECT=matched; output-sha256=217a3c49b981d9c9cb4f1a2984938c49527ed3b8c3182e29617c76f775c189c6; output-bytes=41
- [x] W6: his tool rules
  CHECK: node /home/user/ritacompany/claude-harness/skills/tool-defaults/scripts/tool-check.mjs place/studio/index.html
  EXPECT: tool-check passed
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/docs/motion/cs3-anatomy-manim; path=2b12e777ffd7/16 entries; EXPECT=matched; output-sha256=5ca8e8b62be30486da2583c3d04aa71e6bb591cfd0f9265704d8070df438d66e; output-bytes=99
- [x] W7: filmed scrolling, marking and fixing on desktop, watched, and his message read back against it
  EVIDENCE: 25 Dec, filmed at 1440: scrolled the opening and part 1 into part 2, marked too fast, not smooth and too small, then fixed each. Read back: scroll the entire page (Scroll through, full width); mark for me what the section is (label top left, map along the bar); speed, size, transitions (the buttons and the Fix tabs); a mode that separates them (three ways in, one kind at a time)

His next message, 25 Dec: "ok but what if something applies to everything"

- [x] W8: any mark can be said to be everywhere, and its fix reaches the whole page: speed, size, place and transitions
  CHECK: node place/studio/check.mjs every
  EXPECT: EVERY_OK
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/docs/motion/cs3-anatomy-manim; path=2b12e777ffd7/16 entries; EXPECT=matched; output-sha256=b00c6e9a519f70945c88d0b8b0a21dd7b00161866fc20284b5d53264d4a83efe; output-bytes=9
