# Gates: works section motion

OWNS: prototypes/work-animations/**, docs/motion/work-section/**

Scope: directions Chadwick can compare for what happens on the laptop's screen, how the whole works section arrives and one shared way of moving for all three cards, on a copy of the real home page, plus the rule written down.

- [ ] G1: Each screen idea really changes the picture inside the laptop's frame, each idea differently, and at rest it is Chadwick's own picture again
  CHECK: node checks/screens.cjs
  EXPECT: screens passed
  EVIDENCE: pending

- [ ] G2: When the picture changes the light on the keys changes with it, with the other parts of the picture held still
  CHECK: node checks/glow.cjs
  EXPECT: glow passed
  EVIDENCE: pending

- [ ] G3: Laptop, square and phone turn by the same angle and grow by the same amount at the same moments, in every arrival, and turn back from wherever they are
  CHECK: node checks/movement.cjs
  EXPECT: movement passed
  EVIDENCE: pending

- [ ] G4: Every arrival moves title, lines, cards and tags, ends as the real section looks, and never shifts the page
  CHECK: node checks/arrivals.cjs
  EXPECT: arrivals passed
  EVIDENCE: pending

- [ ] G5: Nothing draws when nothing moves; reduced motion shows everything at rest; touch gets the idea without a mouse
  CHECK: node checks/quiet.cjs
  EXPECT: quiet passed
  EVIDENCE: pending

- [ ] G6: Any laptop from the designer works: every preset, Chadwick's saved ones and a pasted settings file
  CHECK: node checks/laptops.cjs
  EXPECT: laptops passed
  EVIDENCE: pending

- [ ] G7: The page works at 1440, 768 and 390: every control, reload, hand back, films play
  CHECK: node checks/tool.cjs
  EXPECT: tool passed
  EVIDENCE: pending

- [ ] G8: The live site, the laptop designer and the cursor are untouched
  CHECK: node checks/untouched.mjs
  EXPECT: untouched passed
  EVIDENCE: pending

- [ ] G9: MOVEMENT.md gives the same numbers as the code
  CHECK: node checks/rule-matches.mjs
  EXPECT: rule matches passed
  EVIDENCE: pending

- [ ] G10: Frame strips at 1440, 768 and 390 were looked at against what each idea is meant to do, by the builder and by fresh eyes, and what was off was fixed (docs/motion/work-section/review_log.md)
  EVIDENCE: pending

- [ ] G11: Chadwick felt it and picked or sent changes
  EVIDENCE: pending
