# Gates: the whole audit finished and version 11

OWNS: prototypes/works-section/**

Chadwick, 30 December: "your job was to audit all of it" and "I don't want to hear anything until you're done". Written before the work. How it feels is theirs to say, so no gate claims it.

- [x] A1: Every slider, choice, switch, colour and word field in all four parts changes what is on the page, at both ends or in every choice
  CHECK: node ../checks/text-controls.cjs && node ../checks/mouse-controls.cjs && node ../checks/screen.cjs story && node ../checks/screen.cjs card && node ../checks/screen.cjs tool && node controls.cjs
  EXPECT: controls audit passed
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/prototypes/works-section/audit; path=0db94559c99a/16 entries; EXPECT=matched; output-sha256=38da850f03575dba25d0af7cea005e5b00c57602ed1c941b57276219367f960a; output-bytes=733
- [x] A2: The Files menu, adding a shape, presets with Rename and Compare, the page widths and the close view all do what they say
  CHECK: node menus.cjs
  EXPECT: menus passed
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/prototypes/works-section/audit; path=0db94559c99a/16 entries; EXPECT=matched; output-sha256=06e9c3910aee9f045807c5cac3a96c090df6092147eedb31e5eb2a9bd115ea9b; output-bytes=13
- [x] A3: Clicking any tab leaves the page where it was scrolled to, and going in and out of full screen keeps the place, at the top, at the cards and further down
  CHECK: node place.cjs
  EXPECT: place passed
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/prototypes/works-section/audit; path=0db94559c99a/16 entries; EXPECT=matched; output-sha256=2668efce927d7a58fcb1c2d6b0f5fe6a327feb5c7716fda3f251bc9e98b59645; output-bytes=13
- [x] A4: No card turns white while the page still moves, at a few pictures a second too
  CHECK: node slow.cjs
  EXPECT: slow passed
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/prototypes/works-section/audit; path=0db94559c99a/16 entries; EXPECT=matched; output-sha256=ef79c00a59e553a6f8275b4009bfce64887b7cc7fa847759907ac12882bf0dda; output-bytes=291
- [x] A5: The tool opened with their own stored settings has the turning they described, the hold, the words, the weight, the waiting cards and the laptop
  CHECK: node ../checks/live.cjs
  EXPECT: live passed
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/prototypes/works-section/audit; path=0db94559c99a/16 entries; EXPECT=matched; output-sha256=3b3c10174ee1ab62250f4910ae7c8b8e385057de76f5fd6acb1201d561d4b45d; output-bytes=12
- [x] A6: Everything that passed before still does: turning, trackpad feel, the page never moving by itself, the tool, the touch tab
  CHECK: node ../checks/turning.cjs && node ../checks/wait.cjs && node ../checks/wheel.cjs && node ../checks/tool.cjs && node ../checks/feel.cjs
  EXPECT: feel passed
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/prototypes/works-section/audit; path=0db94559c99a/16 entries; EXPECT=matched; output-sha256=8fc6601cd5ebc33f6cbede5a40c4f1a7621a35757bf3e6f3bf220dcb8d83d378; output-bytes=251
- [x] A7: Nothing outside this work changed and nothing private is in the repo
  CHECK: node ../checks/untouched.mjs
  EXPECT: untouched passed
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/prototypes/works-section/audit; path=0db94559c99a/16 entries; EXPECT=matched; output-sha256=7231a0ce444b5b96ee89c2f314a88e5546396026cff478ad7b924509686851fa; output-bytes=17

## Version 12: speed, the laptop and its light

Chadwick, 30 December, late: too slow and no control for it, the laptop not level, the light not the same all round, a glow when the mouse leaves, a glow that looks different from the side. Written before the checks ran.

- [x] B1: At 100% the objects go round once in 14 seconds with the cards in the middle, as the turntable did on 29 December, and the speed control makes it twice or half that
  CHECK: node laptop.cjs speed
  EXPECT: laptop passed
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/prototypes/works-section/audit; path=0db94559c99a/16 entries; EXPECT=matched; output-sha256=908707f313cc1775580ea47ff340d1244313589785dea7ebe1fa38bfaf269cac; output-bytes=72
- [x] B2: Set to Level, the laptop is level all the way round and straight at you under the mouse, has one light at every angle, a halo that is even on both sides and gone from behind, and no glow while its card is not dark
  CHECK: node laptop.cjs look
  EXPECT: laptop passed
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/prototypes/works-section/audit; path=0db94559c99a/16 entries; EXPECT=matched; output-sha256=9458d07d78c7585e2af1ad2b9781a842a4d4a223cf88a54923149133f33d0c25; output-bytes=110
- [x] B3: Every control of the laptop changes it, another laptop brings its own look, and what they had saved gets the new values
  CHECK: node laptop.cjs controls
  EXPECT: laptop passed
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/prototypes/works-section/audit; path=0db94559c99a/16 entries; EXPECT=matched; output-sha256=5c2d372954b82083bebfd5d7b2096dc1b1ddf8718637f13e36b63b778e4f3d18; output-bytes=44
- [x] B4: They never turn the other way, coming in, in view or leaving, at 120 down to 8 pictures a second
  CHECK: node oneway.cjs
  EXPECT: one way passed
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/prototypes/works-section/audit; path=0db94559c99a/16 entries; EXPECT=matched; output-sha256=4d3c60d1505f63d2fc6f5039190a2274af5a37681da206ef048aa668e7d99214; output-bytes=634
- [x] B5: Nothing of the lid shows through the screen from any side, and the week plays however the laptop is set to stand
  CHECK: node laptop.cjs whole && node laptop.cjs plays
  EXPECT: laptop passed
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/prototypes/works-section/audit; path=0db94559c99a/16 entries; EXPECT=matched; output-sha256=2858e2537b0240dc88a5e91908a20f5ba8424d39e86461b309e8e259013b2929; output-bytes=130

## Version 13: one pace, the angle back

Chadwick, 31 December: the laptop slows down at a certain point, the three do not always match pace, a little angle was nice and there have to be controls for it.

- [x] C1: All three turn at one speed and stay the same distance apart for minutes, with stalls too, and after a hold of any length each is back in step within three seconds
  CHECK: node pace.cjs
  EXPECT: pace passed
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/prototypes/works-section/audit; path=0db94559c99a/16 entries; EXPECT=matched; output-sha256=93adb9719031fa5fbdf5d2d692bb573e405695d85e89f068f69c9e14b8f82f43; output-bytes=1286
- [x] C2: Each way for the laptop to stand is one tap and leaves the lid alone, a moved slider makes it their own, undo brings it back, and what version 12 kept gets the old angle
  CHECK: node laptop.cjs controls
  EXPECT: laptop passed
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/prototypes/works-section/audit; path=0db94559c99a/16 entries; EXPECT=matched; output-sha256=5c2d372954b82083bebfd5d7b2096dc1b1ddf8718637f13e36b63b778e4f3d18; output-bytes=44

## Version 15: the speed sliders do something you can see

Chadwick, 1 January: changing the speed does nothing. Three of the four sliders under Speed only showed while the page scrolled, and no check had moved them by hand with the page left alone.

- [x] D1: Every speed slider, dragged by hand in the real tool with the page left alone, changes how the objects turn
  CHECK: node speed.cjs
  EXPECT: speed passed
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/prototypes/works-section/audit; path=8d513892905f/16 entries; EXPECT=matched; output-sha256=e3e84ba68fb4015ad9c3d44a0412b4fff0ed56ac7ed8c5a624206cfd2156b689; output-bytes=236

## Version 16: pause and turn by hand

Chadwick, 1 January: a way to pause the turning and move the objects around, and when it is off they snap to what the settings say, to work on the phone and the laptop.

- [x] E1: Paused, all three stand still and each can be dragged, the settings of the laptop and the phone still act, and off again each goes to how it is set to stand before it turns on, never backwards
  CHECK: node pause.cjs
  EXPECT: pause passed
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/prototypes/works-section/audit; path=84866bf488da/16 entries; EXPECT=matched; output-sha256=ec72b38061c4aa75536fc4aceb6759cdb0f871ad8c6dbb104e5e8f63a560c90c; output-bytes=13

## Version 17: where each object stands

Chadwick, 1 January: no control for where an object turns to while highlighted, make the laptop turn to the place in the picture, sliders for each object on its own with its height too, and controls for how a card looks highlighted.

- [x] F1: Every slider of the laptop, the square and the phone acts in the state it belongs to with the button saying so, the laptop turns to within 5 pixels of the picture, and what a hand makes of an object can be kept at rest and highlighted
  CHECK: node stand.cjs
  EXPECT: stand passed
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/prototypes/works-section/audit; path=a51d5b1ec4d4/16 entries; EXPECT=matched; output-sha256=f00273fc42dee95f6bf113843f38a864a55b362522c28f05b4344653efff3404; output-bytes=83
- [x] F2: Every control of a card's look colours or times its own part and nothing else, at the start it is the site's own look, and each way of filling ends over the whole card with readable words
  CHECK: node cards.cjs
  EXPECT: cards passed
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/prototypes/works-section/audit; path=a51d5b1ec4d4/16 entries; EXPECT=matched; output-sha256=7cdeb6638be073c4b8ea7a190b0e2c99b5196e7c14323beafd3a490e15963304; output-bytes=13

## Version 20: a change touches only what it names

Chadwick, 1 January, late: the glow of the screen was gone. "As today" under Objects had put another laptop in, without a glow.

- [x] G1: No start, reset or picker changes a setting that is not its own, and undo gives everything back
  CHECK: node only.cjs
  EXPECT: only passed
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/prototypes/works-section/audit; path=a51d5b1ec4d4/16 entries; EXPECT=matched; output-sha256=cd1730882b56868df6f56217bffd0cfa75dfb7aaf2b93e65435dfc162723ee81; output-bytes=30
