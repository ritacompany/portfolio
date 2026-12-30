# Gates: the works section in one tool

OWNS: prototypes/works-section/**, docs/motion/card-text/**, reports/work-section-2026-12-30/**

Scope: every line of reports/work-section-2026-12-30/CHECKLIST.md. Written before the build, 30 December. Each check prints its passing line only after every assertion holds.

- [ ] G1: T1. With the tool's starting settings the mouse stays a dot over all three cards, whatever is played, and no label is ever drawn there
  CHECK: node checks/mouse-stays.cjs
  EXPECT: mouse stays passed
- [ ] G2: T2, T3, T4. In every direction the words come in on all three cards when they turn white, under the arrow, start and settle within the time set, end as plain readable text and leave nothing behind
  CHECK: node checks/words.cjs
  EXPECT: words passed
- [ ] G3: T6. Racing across the cards, turning back halfway and coming straight back end right in every direction and way of leaving, with no jump backwards in what is shown
  CHECK: node checks/interrupt.cjs
  EXPECT: interrupt passed
- [ ] G4: The card never moves: every other thing on it stays in exactly the same place with and without the words, in every direction, at four widths, and the words touch nothing else on the card
  CHECK: node checks/still.cjs
  EXPECT: still passed
- [ ] G5: A screen reader gets the whole words once on every card, never the scrambled ones; with less motion set the words are there at once; on a touch screen they come in once in view
  CHECK: node checks/readers.cjs
  EXPECT: readers passed
- [ ] G6: T5. Every control of the card text changes what is on the card, at both ends of its range, with no script error
  CHECK: node checks/text-controls.cjs
  EXPECT: text controls passed
- [ ] G7: C3. Every control of the mouse from the mouse tool is still here and does what it did
  CHECK: node checks/mouse-controls.cjs
  EXPECT: mouse controls passed
- [ ] G8: C4. The turntable with Flick and its sliders do the same as in the works section tool, and every one is felt on the page
  CHECK: node checks/turning.cjs
  EXPECT: turning passed
- [ ] G9: C1, C2, C5. All parts run at once on the real page in full screen at true size; only the part in hand shows its controls; presets, undo, redo, compare, saving, reload, Send back and opening it again work
  CHECK: node checks/tool.cjs
  EXPECT: tool passed
- [ ] G10: The way Chadwick works: side panel folded on an earlier visit, reloaded, full screen, wide window, their own saved settings from the old tools. Every tab shows the same as with the panel open
  CHECK: node checks/folded.cjs
  EXPECT: folded passed
- [ ] G11: A mouse wheel and a trackpad, with today's scroll and with the new wheel scroll of claude/wheel-scroll: the objects spin, settle and keep turning, the words and the mouse stay right
  CHECK: node checks/wheel.cjs
  EXPECT: wheel passed
- [ ] G12: The shipped cursor and today's cards are exact where nothing is changed
  CHECK: node ../mouse-tool/checks/same-as-site.cjs
  EXPECT: same as the site passed
- [ ] G13: The tool meets the standing defaults for a tool (five widths, folding sides, saving, plain words)
  CHECK: node checks/tool-check.mjs page/index.html
  EXPECT: tool-check passed
- [ ] G14: Nothing under site/, the laptop designer or the three tools before this one is changed, and nothing private is in the repo
  CHECK: node checks/untouched.mjs
  EXPECT: untouched passed
- [ ] G15: P1, R1, R2, R3. The 21st.dev search went past text animation, previews were watched moving, and the list says what was taken from each (docs/motion/card-text/21ST.md)
- [ ] G16: Every direction was filmed frame by frame on the real card and looked at, and what was off was fixed (docs/motion/card-text/review_log.md)
- [ ] G17: Two fresh testers used the tool in a real browser, and what they found is fixed or named
- [ ] G18: C6. What Chadwick saved in the tools before came along or is named as left behind
- [ ] G19: C1. The laptop's screen is in the tool with the look Chadwick picked. Waits for the pick
- [ ] G20: Chadwick has felt it and answered. Theirs to close
