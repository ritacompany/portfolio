# Gates: the whole audit finished and version 11

OWNS: prototypes/works-section/**

Chadwick, 30 December: "your job was to audit all of it" and "I don't want to hear anything until you're done". Written before the work. How it feels is theirs to say, so no gate claims it.

- [x] A1: Every slider, choice, switch, colour and word field in all four parts changes what is on the page, at both ends or in every choice
  CHECK: node ../checks/text-controls.cjs && node ../checks/mouse-controls.cjs && node ../checks/screen.cjs story && node ../checks/screen.cjs card && node ../checks/screen.cjs tool && node controls.cjs
  EXPECT: controls audit passed
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/prototypes/works-section/audit; path=6304f782bc8a/16 entries; EXPECT=matched; output-sha256=350bd1c1e1a2a271e1dbd83e0231d15a26625b5c6f6c2790422ef5887e4e0995; output-bytes=733
- [x] A2: The Files menu, adding a shape, presets with Rename and Compare, the page widths and the close view all do what they say
  CHECK: node menus.cjs
  EXPECT: menus passed
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/prototypes/works-section/audit; path=6304f782bc8a/16 entries; EXPECT=matched; output-sha256=06e9c3910aee9f045807c5cac3a96c090df6092147eedb31e5eb2a9bd115ea9b; output-bytes=13
- [x] A3: Clicking any tab leaves the page where it was scrolled to, and going in and out of full screen keeps the place, at the top, at the cards and further down
  CHECK: node place.cjs
  EXPECT: place passed
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/prototypes/works-section/audit; path=6304f782bc8a/16 entries; EXPECT=matched; output-sha256=2668efce927d7a58fcb1c2d6b0f5fe6a327feb5c7716fda3f251bc9e98b59645; output-bytes=13
- [x] A4: No card turns white while the page still moves, at a few pictures a second too
  CHECK: node slow.cjs
  EXPECT: slow passed
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/prototypes/works-section/audit; path=6304f782bc8a/16 entries; EXPECT=matched; output-sha256=ef79c00a59e553a6f8275b4009bfce64887b7cc7fa847759907ac12882bf0dda; output-bytes=291
- [x] A5: The tool opened with their own stored settings has the turning they described, the hold, the words, the weight, the waiting cards and the laptop
  CHECK: node ../checks/live.cjs
  EXPECT: live passed
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/prototypes/works-section/audit; path=6304f782bc8a/16 entries; EXPECT=matched; output-sha256=3b3c10174ee1ab62250f4910ae7c8b8e385057de76f5fd6acb1201d561d4b45d; output-bytes=12
- [x] A6: Everything that passed before still does: turning, trackpad feel, the page never moving by itself, the tool, the touch tab
  CHECK: node ../checks/turning.cjs && node ../checks/wait.cjs && node ../checks/wheel.cjs && node ../checks/tool.cjs && node ../checks/feel.cjs
  EXPECT: feel passed
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/prototypes/works-section/audit; path=6304f782bc8a/16 entries; EXPECT=matched; output-sha256=8fc6601cd5ebc33f6cbede5a40c4f1a7621a35757bf3e6f3bf220dcb8d83d378; output-bytes=251
- [x] A7: Nothing outside this work changed and nothing private is in the repo
  CHECK: node ../checks/untouched.mjs
  EXPECT: untouched passed
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/prototypes/works-section/audit; path=6304f782bc8a/16 entries; EXPECT=matched; output-sha256=7231a0ce444b5b96ee89c2f314a88e5546396026cff478ad7b924509686851fa; output-bytes=17
