# Gates: his controls for the harness animation

His words, 25 Dec 2026:
"i need more control on things like scroll size and how much u have to scroll for the animations ... right now its way too quick. just
actually get rid of all of the text for now too not for good just keep them off of this so we can work on the animation and visuals strictly
first. look into how we have recently refined how we handle and organize UI, we also need to be using better UX principles and putting the
user (me) as the person we are designing for. i definitely need more control over sizing and positions of all elements too so there should be
positioning controls with sliders as well."
"needs the right balance between being able to change all of _____ at once and fun changes for styling detail like object size changes ...
repositioning of that stuff"
His answers: all of it is too quick; desktop first; blocks and sliders; style shared, each object free; "double check my message and list of
everyhing i said with the proper checks in place to ensure the success of all criteria being met before sending the reply".

- [x] C1: slower: every moment of the animation takes at least 1.8 times the scrolling it did, and the drawing still moves only when the page does
  CHECK: node place/studio/check.mjs slower
  EXPECT: SLOWER_OK
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/docs/motion/cs3-anatomy-manim; path=75ba7c35454c/16 entries; EXPECT=matched; output-sha256=6bb69af4fac2473c08b0c713c2566ba9ed10c1d4dfa3971c76253be75dbe62c1; output-bytes=10
- [x] C2: scroll control: every moment has its own block and its own slider, one control moves them all, stretching a block and moving its slider do the same thing, and the marker shows any moment
  CHECK: node place/studio/check.mjs scroll
  EXPECT: SCROLL_OK
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/docs/motion/cs3-anatomy-manim; path=75ba7c35454c/16 entries; EXPECT=matched; output-sha256=6e47fc819fcb3d521bac5f5e81cd3db78056e6589c788c045e41ceadc71a8406; output-bytes=10
- [x] C3: text: no words on the drawing or beside it when it opens, one switch brings all of it back
  CHECK: node place/studio/check.mjs text
  EXPECT: TEXT_OK
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/docs/motion/cs3-anatomy-manim; path=75ba7c35454c/16 entries; EXPECT=matched; output-sha256=92b3f662d9d5418fccedd805e08bceb0f1655b71adda1d9c0d857d2369b8bed2; output-bytes=8
- [x] C4: position and size: the board, the room up close, the picture, every object and the middle screen can be moved and resized, and every card moved (card size is shared, his pick), with sliders, typed numbers and by dragging on the drawing
  CHECK: node place/studio/check.mjs place
  EXPECT: PLACE_OK
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/docs/motion/cs3-anatomy-manim; path=75ba7c35454c/16 entries; EXPECT=matched; output-sha256=db988b5b55b70fc11daed45976a20ce1006a581f39c0ba05b8fc51cefa0816fb; output-bytes=9
- [x] C5: balance: a style change reaches all ten rooms at once; an object change touches only that object and keeps the shared style
  CHECK: node place/studio/check.mjs balance
  EXPECT: BALANCE_OK
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/docs/motion/cs3-anatomy-manim; path=75ba7c35454c/16 entries; EXPECT=matched; output-sha256=17972026c8bcdd6b60d4930dbae4e97e9ab5997611fb62da615a25a2ad33bc0d; output-bytes=11
- [x] C6: every control does something he can see, and touching one shows him the moment it changes
  CHECK: node place/studio/check.mjs controls
  EXPECT: CONTROLS_OK
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/docs/motion/cs3-anatomy-manim; path=75ba7c35454c/16 entries; EXPECT=matched; output-sha256=13fffce55731681b2279214041fd515eb794d5b967ed7cb88b274124e6136334; output-bytes=12
- [x] C7: safety: undo, redo, reset one, reset all, before and after, saved after a reload, values to copy
  CHECK: node place/studio/check.mjs safety
  EXPECT: SAFETY_OK
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/docs/motion/cs3-anatomy-manim; path=75ba7c35454c/16 entries; EXPECT=matched; output-sha256=6bb338a81168e8c824be742aef26dc615f39f3f9cd3b4c0dea1d998c6b522aa3; output-bytes=10
- [x] C8: smooth: the site's scroll setup, no lurch at the opening values, nothing broken with every slider at either end
  CHECK: node place/studio/check.mjs smooth
  EXPECT: SMOOTH_OK
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/docs/motion/cs3-anatomy-manim; path=75ba7c35454c/16 entries; EXPECT=matched; output-sha256=30df4783ac22c8ae42bc27871cf1ab5601a4e5a2e5cdf730123bf347a05e0fbd; output-bytes=10
- [x] C9: his tool rules: the shared checker passes at every width
  CHECK: node /home/user/ritacompany/claude-harness/skills/tool-defaults/scripts/tool-check.mjs place/studio/index.html
  EXPECT: tool-check passed
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/docs/motion/cs3-anatomy-manim; path=75ba7c35454c/16 entries; EXPECT=matched; output-sha256=5ca8e8b62be30486da2583c3d04aa71e6bb591cfd0f9265704d8070df438d66e; output-bytes=99
- [x] C10: looked at on desktop at every moment, with a slider, a drag and a block stretch filmed, and his messages read back line by line against the result
  EVIDENCE: 25 Dec. Filmed twice at 1440: wheel scroll, object drag, corner resize, block stretch, position slider, before and after. Found and fixed: a hover outline that stayed while scrolling, a drag range that stopped short, blocks and sliders with different names. Read back: scroll amount per moment and overall (Scroll tab, blocks); too quick (every moment at least 1.8 times as long); all text off with one switch (Style, Text); recent interface work (click to pick, only its controls, number fields, folding groups, starter look); size and position of everything with sliders (Position, One item); all at once against fun details (Style against One item); desktop first (1440 by 900 page). Not built: separate phone values, a scroll length for one part alone
