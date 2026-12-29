# Gates: works section motion

OWNS: prototypes/work-animations/**, docs/motion/work-section/**

Scope: directions Chadwick can compare for what happens on the laptop's screen, how the whole works section arrives and one shared way of moving for all three cards, on a copy of the real home page, plus the rule written down.

- [x] G1: Each screen idea really changes the picture inside the laptop's frame, each idea differently, and at rest it is Chadwick's own picture again
  CHECK: node checks/screens.cjs
  EXPECT: screens passed
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/prototypes/work-animations; path=6dfc09209c54/16 entries; EXPECT=matched; output-sha256=103eb677905e2cf5398747ffc836cc4279969f7a8b0561922e28f063715f3e35; output-bytes=359

- [x] G2: When the picture changes the light on the keys changes with it, with the other parts of the picture held still
  CHECK: node checks/glow.cjs
  EXPECT: glow passed
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/prototypes/work-animations; path=6dfc09209c54/16 entries; EXPECT=matched; output-sha256=3f19f51a3bcc3fd650754148da9b9d2f1771b31cd7781cdad248e33f0f344ac6; output-bytes=214

- [x] G3: Laptop, square and phone turn by the same angle and grow by the same amount at the same moments on hover, and turn back from wherever they are
  CHECK: node checks/movement.cjs
  EXPECT: movement passed
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/prototypes/work-animations; path=6dfc09209c54/16 entries; EXPECT=matched; output-sha256=d0e64125abdba60159a8df9ac939ba39b6596fb0e4de69297ba67960d87898e2; output-bytes=252

- [x] G4: Every arrival moves title, lines, cards and tags, ends as the real section looks, and never shifts the page
  CHECK: node checks/arrivals.cjs
  EXPECT: arrivals passed
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/prototypes/work-animations; path=6dfc09209c54/16 entries; EXPECT=matched; output-sha256=e00ceeae278c595e825400c5e4162404df4c2eb4151cb3a90c3cf2ed31113be9; output-bytes=194

- [x] G5: Nothing draws when nothing moves; reduced motion shows everything at rest; touch gets the idea without a mouse
  CHECK: node checks/quiet.cjs
  EXPECT: quiet passed
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/prototypes/work-animations; path=6dfc09209c54/16 entries; EXPECT=matched; output-sha256=cc42461918daf23569061466dfe39cda547bf226fb1c20caed9146c6b8ca7921; output-bytes=13

- [x] G6: Any laptop from the designer works: every preset, Chadwick's saved ones and a pasted settings file
  CHECK: node checks/laptops.cjs
  EXPECT: laptops passed
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/prototypes/work-animations; path=6dfc09209c54/16 entries; EXPECT=matched; output-sha256=c2fe97c91bbb64900954ec1e322b9a53e7eb1de002b9a313d3871ae4a693141b; output-bytes=2072

- [x] G7: The page works at 1440, 768 and 390: every control, reload, hand back, films play
  CHECK: node checks/tool.cjs
  EXPECT: tool passed
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/prototypes/work-animations; path=6dfc09209c54/16 entries; EXPECT=matched; output-sha256=3329cbeec725b4c70843507efae7362ebd8ddde3042ee199336f6b93b51b5992; output-bytes=40

- [x] G8: The live site, the laptop designer and the cursor are untouched
  CHECK: node checks/untouched.mjs
  EXPECT: untouched passed
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/prototypes/work-animations; path=6dfc09209c54/16 entries; EXPECT=matched; output-sha256=7c3414b34cf21237c8806154f9efaf2adc2bcf50fb0b7634f5de3620b179201c; output-bytes=34

- [x] G9: MOVEMENT.md gives the same numbers as the code
  CHECK: node checks/rule-matches.mjs
  EXPECT: rule matches passed
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/prototypes/work-animations; path=6dfc09209c54/16 entries; EXPECT=matched; output-sha256=416b8dca4464f87ad6b545edb9a12e506aea46b8f824f8e1196da7aa5e69b52e; output-bytes=20

- [x] G10: Frame strips at 1440, 768 and 390 were looked at against what each idea is meant to do, by the builder and by fresh eyes, and what was off was fixed (docs/motion/work-section/review_log.md)
  EVIDENCE: strips and films looked at in two rounds; seven faults found by fresh eyes and six by testers fixed; open notes are P1 and P2 in the review log

- [ ] G11: Chadwick felt it and picked or sent changes
  EVIDENCE: pending
