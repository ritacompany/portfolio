# Gates: works section motion, the objects

OWNS: prototypes/work-animations/**, docs/motion/work-section/**, reports/work-section-2026-12-29/CHECKLIST.md

Scope: directions Chadwick can compare for how the laptop and the objects on the other two cards turn in space and what scrolling does to that, with one shared way of moving. Their correction, 29 December: "the work section animations were for the object itself nott he screen i already have plans for the screen. i am talking about things like the laptop automatically rotating on its x axis in a circle fr instance but then this also has to do with scrolling behavior as well potentialy." The round before this one, about the screen, is in git history.

- [ ] G1: The picture on the laptop's screen never changes, and no screen idea is offered any more
  CHECK: node checks/screen-left-alone.cjs
  EXPECT: screen left alone passed
  EVIDENCE: pending

- [ ] G2: By itself the laptop goes all the way round, end over end in one option and like a turntable in another, and sways without going round in the third, measured on the drawn object, with its middle staying in one place
  CHECK: node checks/turning.cjs
  EXPECT: turning passed
  EVIDENCE: pending

- [ ] G3: The four scroll behaviours differ as described: nothing, drives it, pushes it on and back, settles it facing you in the middle
  CHECK: node checks/scrolling.cjs
  EXPECT: scrolling passed
  EVIDENCE: pending

- [ ] G4: Laptop, square and phone share the turn and the hover: hovering brings the one under the mouse round to face you by the short way, and leaving lets it join the others again without a jump
  CHECK: node checks/movement.cjs
  EXPECT: movement passed
  EVIDENCE: pending

- [ ] G5: Every arrival still moves title, lines, cards and tags, ends as the real section looks and never shifts the page
  CHECK: node checks/arrivals.cjs
  EXPECT: arrivals passed
  EVIDENCE: pending

- [ ] G6: Nothing draws when the cards are off screen or still; less motion holds everything facing you; a phone with no mouse gets the same turning
  CHECK: node checks/quiet.cjs
  EXPECT: quiet passed
  EVIDENCE: pending

- [ ] G7: Any laptop from the designer turns on the card without being cut off or running into the words
  CHECK: node checks/laptops.cjs
  EXPECT: laptops passed
  EVIDENCE: pending

- [ ] G8: The page works at 1440, 768 and 390: every control, reload, hand back, films play
  CHECK: node checks/tool.cjs
  EXPECT: tool passed
  EVIDENCE: pending

- [ ] G9: The live site, the laptop designer and the cursor are untouched
  CHECK: node checks/untouched.mjs
  EXPECT: untouched passed
  EVIDENCE: pending

- [ ] G10: MOVEMENT.md gives the same numbers as the code
  CHECK: node checks/rule-matches.mjs
  EXPECT: rule matches passed
  EVIDENCE: pending

- [ ] G11: Frame strips at rest, mid turn and from behind were looked at, by the builder and by fresh eyes, and what was off was fixed (docs/motion/work-section/review_log.md)
  EVIDENCE: pending

- [ ] G12: Chadwick felt it and picked or sent changes
  EVIDENCE: pending
