# Gates: works section motion, the objects

OWNS: prototypes/work-animations/**, docs/motion/work-section/**, reports/work-section-2026-12-29/CHECKLIST.md

Scope: directions Chadwick can compare for how the laptop and the objects on the other two cards turn in space and what scrolling does to that, with one shared way of moving. Their correction, 29 December: "the work section animations were for the object itself nott he screen i already have plans for the screen. i am talking about things like the laptop automatically rotating on its x axis in a circle fr instance but then this also has to do with scrolling behavior as well potentialy." The round before this one, about the screen, is in git history.

- [x] G1: The picture on the laptop's screen never changes, and no screen idea is offered any more
  CHECK: node checks/screen-left-alone.cjs
  EXPECT: screen left alone passed
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/prototypes/work-animations; path=b7ce9001d33a/16 entries; EXPECT=matched; output-sha256=54aec5676cfc80aeec8806bbb62b4b8832468b26c5b5a00ee65a282d785705f1; output-bytes=89

- [x] G2: By itself the laptop goes all the way round, end over end in one option and like a turntable in another, and sways without going round in the third, measured on the drawn object, with its middle staying in one place
  CHECK: node checks/turning.cjs
  EXPECT: turning passed
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/prototypes/work-animations; path=b7ce9001d33a/16 entries; EXPECT=matched; output-sha256=778cdfa3d046c5e6d0741fb77e6292babf992eb60c924f28dc07a41f90bea7ad; output-bytes=485

- [x] G3: The four scroll behaviours differ as described: nothing, drives it, pushes it on and back, settles it facing you in the middle
  CHECK: node checks/scrolling.cjs
  EXPECT: scrolling passed
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/prototypes/work-animations; path=b7ce9001d33a/16 entries; EXPECT=matched; output-sha256=634c9a7b191e5a303e831a5a6f24d43115c256a276a6ad6c1eeb527f16b03ed5; output-bytes=346

- [x] G4: Laptop, square and phone share the turn and the hover: hovering brings the one under the mouse round to face you by the short way, and leaving lets it join the others again without a jump
  CHECK: node checks/movement.cjs
  EXPECT: movement passed
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/prototypes/work-animations; path=b7ce9001d33a/16 entries; EXPECT=matched; output-sha256=b631178cdd8585b18c39e4b225d3b4d81fb772b76f41e96049caa27109af5270; output-bytes=787

- [x] G5: Every arrival still moves title, lines, cards and tags, ends as the real section looks and never shifts the page
  CHECK: node checks/arrivals.cjs
  EXPECT: arrivals passed
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/prototypes/work-animations; path=b7ce9001d33a/16 entries; EXPECT=matched; output-sha256=37433f990f6f2db4acd17b68723d8475f41af09ef43fe1c386231116aaa4a420; output-bytes=194

- [x] G6: Nothing draws when the cards are off screen or still; less motion holds everything facing you; a phone with no mouse gets the same turning
  CHECK: node checks/quiet.cjs
  EXPECT: quiet passed
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/prototypes/work-animations; path=b7ce9001d33a/16 entries; EXPECT=matched; output-sha256=cc42461918daf23569061466dfe39cda547bf226fb1c20caed9146c6b8ca7921; output-bytes=13

- [x] G7: Any laptop from the designer turns on the card without being cut off or running into the words
  CHECK: node checks/laptops.cjs
  EXPECT: laptops passed
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/prototypes/work-animations; path=b7ce9001d33a/16 entries; EXPECT=matched; output-sha256=035f136edd9edc63290abdf3cc1bd6403057238127f7e9329773a03172de07de; output-bytes=1027

- [x] G8: The page works at 1440, 768 and 390: every control, reload, hand back, films play
  CHECK: node checks/tool.cjs
  EXPECT: tool passed
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/prototypes/work-animations; path=b7ce9001d33a/16 entries; EXPECT=matched; output-sha256=76cf718994d02eb4d0d08490c86e723791f7dd8e2a1e3cb116c0424a6f273f54; output-bytes=40

- [x] G9: The live site, the laptop designer and the cursor are untouched
  CHECK: node checks/untouched.mjs
  EXPECT: untouched passed
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/prototypes/work-animations; path=b7ce9001d33a/16 entries; EXPECT=matched; output-sha256=260e21099ae4748240369da48eb4662f12aacd7f1cae72d16105a0048703e229; output-bytes=34

- [x] G10: MOVEMENT.md gives the same numbers as the code
  CHECK: node checks/rule-matches.mjs
  EXPECT: rule matches passed
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/prototypes/work-animations; path=b7ce9001d33a/16 entries; EXPECT=matched; output-sha256=416b8dca4464f87ad6b545edb9a12e506aea46b8f824f8e1196da7aa5e69b52e; output-bytes=20

- [x] G11: Frame strips at rest, mid turn and from behind were looked at, by the builder and by fresh eyes, and what was off was fixed (docs/motion/work-section/review_log.md)
  EVIDENCE: strips and films looked at at rest, mid turn and from behind; five faults from fresh eyes and four from testers fixed; what is open is in the review log, round 3

- [ ] G12: Chadwick felt it and picked or sent changes
  EVIDENCE: pending
