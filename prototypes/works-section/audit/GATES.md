# Gates: the whole audit finished and version 11

OWNS: prototypes/works-section/**

Chadwick, 30 December: "your job was to audit all of it" and "I don't want to hear anything until you're done". Written before the work. How it feels is theirs to say, so no gate claims it.

- [ ] A1: Every slider, choice, switch, colour and word field in all four parts changes what is on the page, at both ends or in every choice
  CHECK: node ../checks/text-controls.cjs && node ../checks/mouse-controls.cjs && node ../checks/screen.cjs story && node ../checks/screen.cjs card && node ../checks/screen.cjs tool && node controls.cjs
  EXPECT: controls audit passed
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/prototypes/works-section/audit; path=9fa95ad4c800/16 entries; EXPECT=matched; output-sha256=e2c6a45ece1497f2b6a79e5e1c1b52d364cb1297d414aec296293e3d3bfcf67c; output-bytes=733
- [ ] A2: The Files menu, adding a shape, presets with Rename and Compare, the page widths and the close view all do what they say
  CHECK: node menus.cjs
  EXPECT: menus passed
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/prototypes/works-section/audit; path=9fa95ad4c800/16 entries; EXPECT=matched; output-sha256=06e9c3910aee9f045807c5cac3a96c090df6092147eedb31e5eb2a9bd115ea9b; output-bytes=13
- [ ] A3: Clicking any tab leaves the page where it was scrolled to, and going in and out of full screen keeps the place, at the top, at the cards and further down
  CHECK: node place.cjs
  EXPECT: place passed
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/prototypes/works-section/audit; path=9fa95ad4c800/16 entries; EXPECT=matched; output-sha256=2668efce927d7a58fcb1c2d6b0f5fe6a327feb5c7716fda3f251bc9e98b59645; output-bytes=13
- [ ] A4: No card turns white while the page still moves, at a few pictures a second too
  CHECK: node slow.cjs
  EXPECT: slow passed
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/prototypes/works-section/audit; path=9fa95ad4c800/16 entries; EXPECT=matched; output-sha256=ef79c00a59e553a6f8275b4009bfce64887b7cc7fa847759907ac12882bf0dda; output-bytes=291
- [ ] A5: The tool opened with their own stored settings has the turning they described, the hold, the words, the weight, the waiting cards and the laptop
  CHECK: node ../checks/live.cjs
  EXPECT: live passed
  EVIDENCE: pending
- [ ] A6: Everything that passed before still does: turning, trackpad feel, the page never moving by itself, the tool, the touch tab
  CHECK: node ../checks/turning.cjs && node ../checks/wait.cjs && node ../checks/wheel.cjs && node ../checks/tool.cjs && node ../checks/feel.cjs
  EXPECT: feel passed
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/prototypes/works-section/audit; path=9fa95ad4c800/16 entries; EXPECT=matched; output-sha256=8fc6601cd5ebc33f6cbede5a40c4f1a7621a35757bf3e6f3bf220dcb8d83d378; output-bytes=251
- [ ] A7: Nothing outside this work changed and nothing private is in the repo
  CHECK: node ../checks/untouched.mjs
  EXPECT: untouched passed
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/prototypes/works-section/audit; path=9fa95ad4c800/16 entries; EXPECT=matched; output-sha256=7231a0ce444b5b96ee89c2f314a88e5546396026cff478ad7b924509686851fa; output-bytes=17

## Version 12: speed, the laptop and its light

Chadwick, 30 December, late: too slow and no control for it, the laptop not level, the light not the same all round, a glow when the mouse leaves, a glow that looks different from the side. Written before the checks ran.

- [ ] B1: At 100% the objects go round once in 14 seconds with the cards in the middle, as the turntable did on 29 December, and the speed control makes it twice or half that
  CHECK: node laptop.cjs speed
  EXPECT: laptop passed
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/prototypes/works-section/audit; path=9fa95ad4c800/16 entries; EXPECT=matched; output-sha256=908707f313cc1775580ea47ff340d1244313589785dea7ebe1fa38bfaf269cac; output-bytes=72
- [ ] B2: Set to Level, the laptop is level all the way round and straight at you under the mouse, has one light at every angle, a halo that is even on both sides and gone from behind, and no glow while its card is not dark
  CHECK: node laptop.cjs look
  EXPECT: laptop passed
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/prototypes/works-section/audit; path=9fa95ad4c800/16 entries; EXPECT=matched; output-sha256=41f5f8d8ac26a25130117b8239a879708ff827b4a8b8a9510f94e59b6ed578f4; output-bytes=110
- [ ] B3: Every control of the laptop changes it, another laptop brings its own look, and what they had saved gets the new values
  CHECK: node laptop.cjs controls
  EXPECT: laptop passed
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/prototypes/works-section/audit; path=9fa95ad4c800/16 entries; EXPECT=matched; output-sha256=5c2d372954b82083bebfd5d7b2096dc1b1ddf8718637f13e36b63b778e4f3d18; output-bytes=44
- [ ] B4: They never turn the other way, coming in, in view or leaving, at 120 down to 8 pictures a second
  CHECK: node oneway.cjs
  EXPECT: one way passed
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/prototypes/works-section/audit; path=9fa95ad4c800/16 entries; EXPECT=matched; output-sha256=cd6cce18f83d4332191f936ff12e2c8b87409cecc962839666f9528a0b3429b2; output-bytes=546
- [ ] B5: Nothing of the lid shows through the screen from any side, and the week plays however the laptop is set to stand
  CHECK: node laptop.cjs whole && node laptop.cjs plays
  EXPECT: laptop passed
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/prototypes/works-section/audit; path=9fa95ad4c800/16 entries; EXPECT=matched; output-sha256=18c957a12096ee058a53bd559e9555d1d9493d7f68a918e1b393bae48cd8d60e; output-bytes=130

## Version 13: one pace, the angle back

Chadwick, 31 December: the laptop slows down at a certain point, the three do not always match pace, a little angle was nice and there have to be controls for it.

- [ ] C1: All three turn at one speed and stay the same distance apart for minutes, with stalls too, and after a hold of any length each is back in step within three seconds
  CHECK: node pace.cjs
  EXPECT: pace passed
  EVIDENCE: pending
- [ ] C2: Each way for the laptop to stand is one tap and leaves the lid alone, a moved slider makes it their own, undo brings it back, and what version 12 kept gets the old angle
  CHECK: node laptop.cjs controls
  EXPECT: laptop passed
  EVIDENCE: pending
