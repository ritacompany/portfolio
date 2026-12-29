# Gates: works section motion, the objects

OWNS: prototypes/work-animations/**, docs/motion/work-section/**, reports/work-section-2026-12-29/CHECKLIST.md

Scope: directions Chadwick can compare for how the laptop and the objects on the other two cards turn in space and what scrolling does to that, with one shared way of moving. Their correction, 29 December: "the work section animations were for the object itself nott he screen i already have plans for the screen. i am talking about things like the laptop automatically rotating on its x axis in a circle fr instance but then this also has to do with scrolling behavior as well potentialy." The round before this one, about the screen, is in git history. Their answer to the turns, the same day: "These are actually really cool. I think there are a couple that are my favorites. The turntable is great. I'm also interested in feeling what pushes it feels like, and also what drives, it feels like also brings it to a rest. But can you show me without like the big work word there and then make sure that you like our smooth scrolls enabled as well" Their pick after feeling them, the same day: "the drive feels cool, especially when you scroll down because it kind of feels like it's like flicking [...] But I still want it to like rotate softly before that, not just like freeze in place [...] It just slows down when it's like in Vin view [...] if you scroll in or out, then you get that like driven by speed moment. [...] simplify the editor a bit so we can focus on that now too, like clean it up and put the default setting"

- [x] G1: The picture on the laptop's screen never changes, and no screen idea is offered any more
  CHECK: node checks/screen-left-alone.cjs
  EXPECT: screen left alone passed
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/prototypes/work-animations; path=52432ce734c6/16 entries; EXPECT=matched; output-sha256=54aec5676cfc80aeec8806bbb62b4b8832468b26c5b5a00ee65a282d785705f1; output-bytes=89

- [x] G2: By itself the laptop goes all the way round, end over end in one option and like a turntable in another, and sways without going round in the third, measured on the drawn object, with its middle staying in one place
  CHECK: node checks/turning.cjs
  EXPECT: turning passed
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/prototypes/work-animations; path=52432ce734c6/16 entries; EXPECT=matched; output-sha256=849149cdd26c1b31c2a7cb5e164ae0efb39560bc33842bd3d23bd36e1245c2cb; output-bytes=485

- [x] G3: The four scroll behaviours differ as described: nothing, drives it, pushes it on and back, settles it facing you in the middle
  CHECK: node checks/scrolling.cjs
  EXPECT: scrolling passed
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/prototypes/work-animations; path=52432ce734c6/16 entries; EXPECT=matched; output-sha256=0fb03dc8fdff7cbf16419e39d960bc09568bf832afff5a05fb709bf9e43315a2; output-bytes=346

- [x] G4: Laptop, square and phone share the turn and the hover: hovering brings the one under the mouse round to face you by the short way, and leaving lets it join the others again without a jump
  CHECK: node checks/movement.cjs
  EXPECT: movement passed
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/prototypes/work-animations; path=52432ce734c6/16 entries; EXPECT=matched; output-sha256=b631178cdd8585b18c39e4b225d3b4d81fb772b76f41e96049caa27109af5270; output-bytes=787

- [x] G5: Every arrival still moves title, lines, cards and tags, ends as the real section looks and never shifts the page
  CHECK: node checks/arrivals.cjs
  EXPECT: arrivals passed
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/prototypes/work-animations; path=52432ce734c6/16 entries; EXPECT=matched; output-sha256=11b58746ecc2c3601f8a8f36ae1147b0149e05cb4923c97923009bc55c1af2ee; output-bytes=194

- [x] G6: Nothing draws when the cards are off screen or still; less motion holds everything facing you; a phone with no mouse gets the same turning
  CHECK: node checks/quiet.cjs
  EXPECT: quiet passed
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/prototypes/work-animations; path=52432ce734c6/16 entries; EXPECT=matched; output-sha256=cc42461918daf23569061466dfe39cda547bf226fb1c20caed9146c6b8ca7921; output-bytes=13

- [x] G7: Any laptop from the designer turns on the card without being cut off or running into the words
  CHECK: node checks/laptops.cjs
  EXPECT: laptops passed
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/prototypes/work-animations; path=52432ce734c6/16 entries; EXPECT=matched; output-sha256=b42e430171f4e5f4c04d5ec13e430cca35da3cd15f62d3a1094f6a8509f9e1b4; output-bytes=1026

- [x] G8: The page works at 1440, 768 and 390: every control, reload, hand back, films play
  CHECK: node checks/tool.cjs
  EXPECT: tool passed
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/prototypes/work-animations; path=52432ce734c6/16 entries; EXPECT=matched; output-sha256=b609b7ee4fa61af5bfe060fc5be18e355fd81926af3fc00a9a259fdbd7debbdb; output-bytes=40

- [x] G9: The live site, the laptop designer and the cursor are untouched
  CHECK: node checks/untouched.mjs
  EXPECT: untouched passed
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/prototypes/work-animations; path=52432ce734c6/16 entries; EXPECT=matched; output-sha256=d2a561596303172ce354761e6194dd2660448d5b68640775bd8f0c87e58f14ea; output-bytes=34

- [x] G10: MOVEMENT.md gives the same numbers as the code
  CHECK: node checks/rule-matches.mjs
  EXPECT: rule matches passed
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/prototypes/work-animations; path=52432ce734c6/16 entries; EXPECT=matched; output-sha256=416b8dca4464f87ad6b545edb9a12e506aea46b8f824f8e1196da7aa5e69b52e; output-bytes=20

- [x] G11: Frame strips at rest, mid turn and from behind were looked at, by the builder and by fresh eyes, and what was off was fixed (docs/motion/work-section/review_log.md)
  EVIDENCE: strips and films looked at at rest, mid turn and from behind; five faults from fresh eyes and four from testers fixed; what is open is in the review log, round 3

- [x] G12: Smooth scrolling is the site's own and really runs: one wheel tick eases over many frames, a trackpad stays smooth, less motion turns it off, and the turn follows it without a step
  CHECK: node checks/smooth.cjs
  EXPECT: smooth passed
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/prototypes/work-animations; path=52432ce734c6/16 entries; EXPECT=matched; output-sha256=da3bc4e1f75a3ef851393e2b7e1f7341372b844130b8a5aa4add9ecc4b1b1e5f; output-bytes=277

- [x] G13: The page opens on the live section with Turntable; one control switches between the three scroll behaviours without moving the page or jumping the objects; the big title is hidden, its space is closed and a switch brings it back
  CHECK: node checks/feel.cjs
  EXPECT: feel passed
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/prototypes/work-animations; path=52432ce734c6/16 entries; EXPECT=matched; output-sha256=40df73b19915299816c1ad2879e5c5200e57226f1b8f1f0e0113764c7688708a; output-bytes=188

- [x] G14: From behind, a dark laptop's outline and the line on its lid can be seen, the lid stays dark and the front does not change
  CHECK: node checks/rear.cjs
  EXPECT: rear passed
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/prototypes/work-animations; path=52432ce734c6/16 entries; EXPECT=matched; output-sha256=0cc92efb07e0cca55af913588f6e8ca5ef0f1afd342bd543c166525d37306b4c; output-bytes=130

- [x] G15: Fill is the default: the page takes all the room at its real size, follows the window and the folding sides from 390 to 2560 wide, and the cards stay whole and in view
  CHECK: node checks/fill.cjs
  EXPECT: fill passed
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/prototypes/work-animations; path=52432ce734c6/16 entries; EXPECT=matched; output-sha256=7433b17bd1b025911346a80533972d0fc9ed1ed4a777bcbf47c6868451bae9bb; output-bytes=93

- [x] G16: Full screen, as in the mouse tool: the page fills the window at true size at any size, a small bar tucks away, the controls float on top without changing the page, every slider there changes the motion, and Escape, F and Exit work, on a phone too
  CHECK: node checks/full.cjs
  EXPECT: full passed
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/prototypes/work-animations; path=52432ce734c6/16 entries; EXPECT=matched; output-sha256=b1188d44aec3bd97ce6f35e828b2bbe8e9b41cd2e176323a5ec0b5f886343bec; output-bytes=43

- [x] G17: Flick: the objects always turn softly, slower when the cards are in the middle of the window and never frozen; scrolling spins them by its speed at once, the spin runs on and eases back to the soft turn in the same direction, with no step
  CHECK: node checks/flick.cjs
  EXPECT: flick passed
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/prototypes/work-animations; path=52432ce734c6/16 entries; EXPECT=matched; output-sha256=166e02e971990e2247816e5643d2c958c0019e3678e3221a8cc3180ced59eeeb; output-bytes=191

- [x] G18: The editor opens on Flick with one short list of sliders; everything else is folded away and still works; what Chadwick had set before (laptop, arrival, hover, notes) comes along
  CHECK: node checks/simple.cjs
  EXPECT: simple passed
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/prototypes/work-animations; path=52432ce734c6/16 entries; EXPECT=matched; output-sha256=f75b205a6624f9fa7c1aa109bcc0d26a09046f944938bbcc15a2faebf79e5442; output-bytes=44

- [ ] G19: Chadwick felt it and picked or sent changes
  EVIDENCE: pending
