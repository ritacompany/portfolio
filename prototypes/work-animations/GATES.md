# Gates: works section motion, the objects

OWNS: prototypes/work-animations/**, docs/motion/work-section/**, reports/work-section-2026-12-29/CHECKLIST.md

Scope: directions Chadwick can compare for how the laptop and the objects on the other two cards turn in space and what scrolling does to that, with one shared way of moving. Their correction, 29 December: "the work section animations were for the object itself nott he screen i already have plans for the screen. i am talking about things like the laptop automatically rotating on its x axis in a circle fr instance but then this also has to do with scrolling behavior as well potentialy." The round before this one, about the screen, is in git history. Their answer to the turns, the same day: "These are actually really cool. I think there are a couple that are my favorites. The turntable is great. I'm also interested in feeling what pushes it feels like, and also what drives, it feels like also brings it to a rest. But can you show me without like the big work word there and then make sure that you like our smooth scrolls enabled as well"

- [x] G1: The picture on the laptop's screen never changes, and no screen idea is offered any more
  CHECK: node checks/screen-left-alone.cjs
  EXPECT: screen left alone passed
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/prototypes/work-animations; path=b7ce9001d33a/16 entries; EXPECT=matched; output-sha256=54aec5676cfc80aeec8806bbb62b4b8832468b26c5b5a00ee65a282d785705f1; output-bytes=89

- [x] G2: By itself the laptop goes all the way round, end over end in one option and like a turntable in another, and sways without going round in the third, measured on the drawn object, with its middle staying in one place
  CHECK: node checks/turning.cjs
  EXPECT: turning passed
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/prototypes/work-animations; path=b7ce9001d33a/16 entries; EXPECT=matched; output-sha256=849149cdd26c1b31c2a7cb5e164ae0efb39560bc33842bd3d23bd36e1245c2cb; output-bytes=485

- [x] G3: The four scroll behaviours differ as described: nothing, drives it, pushes it on and back, settles it facing you in the middle
  CHECK: node checks/scrolling.cjs
  EXPECT: scrolling passed
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/prototypes/work-animations; path=b7ce9001d33a/16 entries; EXPECT=matched; output-sha256=9eeeffcea53a2bb9f46de666152367c3af7db20f34f0472fecb7d7a1ab6eb0fe; output-bytes=345

- [x] G4: Laptop, square and phone share the turn and the hover: hovering brings the one under the mouse round to face you by the short way, and leaving lets it join the others again without a jump
  CHECK: node checks/movement.cjs
  EXPECT: movement passed
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/prototypes/work-animations; path=b7ce9001d33a/16 entries; EXPECT=matched; output-sha256=b631178cdd8585b18c39e4b225d3b4d81fb772b76f41e96049caa27109af5270; output-bytes=787

- [x] G5: Every arrival still moves title, lines, cards and tags, ends as the real section looks and never shifts the page
  CHECK: node checks/arrivals.cjs
  EXPECT: arrivals passed
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/prototypes/work-animations; path=b7ce9001d33a/16 entries; EXPECT=matched; output-sha256=7868fcde3644d1be0aceb258c53a93e24ba3b92514eb8e0dd0c0b2f6bee94046; output-bytes=194

- [x] G6: Nothing draws when the cards are off screen or still; less motion holds everything facing you; a phone with no mouse gets the same turning
  CHECK: node checks/quiet.cjs
  EXPECT: quiet passed
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/prototypes/work-animations; path=b7ce9001d33a/16 entries; EXPECT=matched; output-sha256=cc42461918daf23569061466dfe39cda547bf226fb1c20caed9146c6b8ca7921; output-bytes=13

- [x] G7: Any laptop from the designer turns on the card without being cut off or running into the words
  CHECK: node checks/laptops.cjs
  EXPECT: laptops passed
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/prototypes/work-animations; path=b7ce9001d33a/16 entries; EXPECT=matched; output-sha256=18736497a7c19331c7b726a9f5a6f37feb61e33a8c1094fa4d52f42109a28adc; output-bytes=1027

- [x] G8: The page works at 1440, 768 and 390: every control, reload, hand back, films play
  CHECK: node checks/tool.cjs
  EXPECT: tool passed
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/prototypes/work-animations; path=b7ce9001d33a/16 entries; EXPECT=matched; output-sha256=3329cbeec725b4c70843507efae7362ebd8ddde3042ee199336f6b93b51b5992; output-bytes=40

- [x] G9: The live site, the laptop designer and the cursor are untouched
  CHECK: node checks/untouched.mjs
  EXPECT: untouched passed
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/prototypes/work-animations; path=b7ce9001d33a/16 entries; EXPECT=matched; output-sha256=8831ee69a71192f74ca8044d5f19b35dd6da5502cbc459d7e6b56d9672546e2d; output-bytes=34

- [x] G10: MOVEMENT.md gives the same numbers as the code
  CHECK: node checks/rule-matches.mjs
  EXPECT: rule matches passed
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/prototypes/work-animations; path=b7ce9001d33a/16 entries; EXPECT=matched; output-sha256=416b8dca4464f87ad6b545edb9a12e506aea46b8f824f8e1196da7aa5e69b52e; output-bytes=20

- [x] G11: Frame strips at rest, mid turn and from behind were looked at, by the builder and by fresh eyes, and what was off was fixed (docs/motion/work-section/review_log.md)
  EVIDENCE: strips and films looked at at rest, mid turn and from behind; five faults from fresh eyes and four from testers fixed; what is open is in the review log, round 3

- [x] G12: Smooth scrolling is the site's own and really runs: one wheel tick eases over many frames, a trackpad stays smooth, less motion turns it off, and the turn follows it without a step
  CHECK: node checks/smooth.cjs
  EXPECT: smooth passed
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/prototypes/work-animations; path=b7ce9001d33a/16 entries; EXPECT=matched; output-sha256=f0688849c97b07e690ae275ea1924b94197183ea7dcaf276749dc7fba99d78b3; output-bytes=277

- [x] G13: The page opens on the live section with Turntable; one control switches between the three scroll behaviours without moving the page or jumping the objects; the big title is hidden, its space is closed and a switch brings it back
  CHECK: node checks/feel.cjs
  EXPECT: feel passed
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/prototypes/work-animations; path=b7ce9001d33a/16 entries; EXPECT=matched; output-sha256=fe13b130167a3f1e57a496b4357e94c901ce3e5877b0870670f30f1b20e10e79; output-bytes=187

- [ ] G14: From behind, a dark laptop's outline and the line on its lid can be seen, the lid stays dark and the front does not change
  CHECK: node checks/rear.cjs
  EXPECT: rear passed
  EVIDENCE: pending

- [ ] G15: Chadwick felt it and picked or sent changes
  EVIDENCE: pending
