# Gates: concept animator, the base editor

OWNS: tools/concept-animator/**

Scope: a working editor where Chadwick makes and tunes animated concept diagrams in the step by step style of the
reference page, one concept per tab, with every aspect on a control, autosave, a send back and a copy out as HTML and CSS.

- [ ] G1: the published single file passes the tool-defaults checker at five widths
  CHECK: node check/tool-check.mjs
  EXPECT: tool-check passed
  CWD: tools/concept-animator
  EVIDENCE: pending

- [ ] G2: every control is clicked or moved at 390 and 1440 wide, each one changes the preview or the saved state, and no script error fires
  CHECK: node check/click-all.mjs dist/concept-animator.html
  EXPECT: click-all passed
  CWD: tools/concept-animator
  EVIDENCE: pending

- [ ] G3: concepts can be added (each animation type), renamed, duplicated and deleted; node labels edit; presets save and open; values survive a reload
  CHECK: node check/flows.mjs dist/concept-animator.html
  EXPECT: flows passed
  CWD: tools/concept-animator
  EVIDENCE: pending

- [ ] G4: play, replay, step and scrub move the timeline; scrubbing to the end equals the finished state
  CHECK: node check/flows.mjs dist/concept-animator.html timeline
  EXPECT: flows passed
  CWD: tools/concept-animator
  EVIDENCE: pending

- [ ] G5: with reduced motion on, the editor and the exported snippet both show the finished state with nothing moving
  CHECK: node check/flows.mjs dist/concept-animator.html reduced
  EXPECT: flows passed
  CWD: tools/concept-animator
  EVIDENCE: pending

- [ ] G6: the exported snippet runs on its own page: it plays when scrolled into view, ends in the same state as the editor and carries its tokens as CSS custom properties
  CHECK: node check/flows.mjs dist/concept-animator.html export
  EXPECT: flows passed
  CWD: tools/concept-animator
  EVIDENCE: pending

- [ ] G7: the measured preset lines up with the reference diagram: every card edge within 4 px at the reference's own 1040 wide scale
  CHECK: node check/measure.mjs
  EXPECT: measure passed
  CWD: tools/concept-animator
  EVIDENCE: pending

- [ ] G8: nothing of hers is in the repo: no copied source, text, image or screenshot of her page
  CHECK: node check/clean-room.mjs
  EXPECT: clean-room passed
  CWD: tools/concept-animator
  EVIDENCE: pending

- [ ] G9: I looked at the screenshots at phone and desktop width and they read as designed, not stacked or cramped
  EVIDENCE: pending
