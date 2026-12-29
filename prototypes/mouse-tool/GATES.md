# Gates: mouse tool

OWNS: prototypes/mouse-tool/**, docs/motion/mouse-tool/**

Scope: part M of reports/work-section-2026-12-29/CHECKLIST.md. A tool where Chadwick plays with every setting of the site cursor and its hover label, over a copy of the real home page, driving the code that would ship.

Written before the build, 29 December. Each check prints its passing line only after every assertion holds.

- [ ] G1: M1. The tool's cursor code at its starting values is today's cursor: the same element sizes, places and colours at every sampled moment, and the same pixels, for the dot, a press, opening over each card, card to card, press on a card, held after a click and leaving, compared with the untouched site
  CHECK: node checks/same-as-site.cjs
  EXPECT: same as the site passed
  EVIDENCE: pending

- [ ] G1c: Control for G1: the same comparison fails when one value is off by a little (dot 25 instead of 24, stiffness 380 instead of 400)
  CHECK: node checks/same-as-site.cjs control
  EXPECT: control passed
  EVIDENCE: pending

- [ ] G2: M2. Every control in the tool changes what the cursor over the page does or looks like, at both ends of its range, with no script error
  CHECK: node checks/controls.cjs
  EXPECT: controls passed
  EVIDENCE: pending

- [ ] G3: M3, M4. The label's words change for each card on their own, and every open, close, arrive, card to card and press choice ends in the right words, at rest, with nothing left behind, also when interrupted halfway
  CHECK: node checks/label.cjs
  EXPECT: label passed
  EVIDENCE: pending

- [ ] G4: M6. Every shape works for the dot and for the label, and in every one the words stay inside the shape and centred, for the shortest and longest words, one line and two
  CHECK: node checks/shapes.cjs
  EXPECT: shapes passed
  EVIDENCE: pending

- [ ] G5: M7. An SVG pasted or dropped is cleaned, named, joins the lists chosen, is there after a reload, and can be removed; scripts, links, outside files, pictures and typed letters never get through, and each refusal says why in plain words
  CHECK: node checks/own-shapes.cjs
  EXPECT: own shapes passed
  EVIDENCE: pending

- [ ] G6: M5. Presets save in one click, rename, switch, delete with undo, survive a reload; undo, redo and compare with today work; Send back gives text that rebuilds the same cursor
  CHECK: node checks/presets.cjs
  EXPECT: presets passed
  EVIDENCE: pending

- [ ] G7: M8. The main view is the real home page's work section with the edited cursor live on the real cards at desktop, tablet and phone width; the play button walks the pointer through every state on a touch screen too; less motion is respected
  CHECK: node checks/on-page.cjs
  EXPECT: on page passed
  EVIDENCE: pending

- [ ] G8: The tool meets the standing defaults for a tool (five widths, folding sides, saving, plain words)
  CHECK: node checks/tool-check.mjs page/index.html
  EXPECT: tool-check passed
  EVIDENCE: pending

- [ ] G9: Nothing under site/ or prototypes/laptop-designer/ is changed
  CHECK: node checks/site-untouched.mjs
  EXPECT: site untouched passed
  EVIDENCE: pending

- [ ] G10: Frame strips of every state for at least four shapes were looked at, compared with what was meant, and what was off was fixed (docs/motion/mouse-tool/review_log.md)
  EVIDENCE: pending

- [ ] G11: Two fresh testers used the tool in a real browser, and what they found is fixed or named
  EVIDENCE: pending

- [ ] G12: Chadwick has felt it and sent settings back or said it feels right. Stays open until Chadwick answers
  EVIDENCE: pending

