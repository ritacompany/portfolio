# Gates: framework case study fixes A6 to A15 (session: Framework scroll and spacing)

Owner: this session. Page: site/mondai/framework/. Asks: reports/site-fixes-2026-12-02/ASKS.md (branch claude/site-fixes-dec2).
Approved plan: his Yes to the [site change] card, 2 Dec ("Yes, framework only"). Timing changes run on the framework page only;
the Mondai collection page keeps Haven's timing.

Measured 2 Dec at 1440 by 900 before any change (reports/site-fixes-2026-12-02/framework-checks):
- Every text reveal finished with its top about 200 px above the screen at 700 px a second; product screens finished
  with their top 4 to 9 percent down the screen; the five Pathways diagram finished with its top 621 px above the screen.
- Pathways paragraph to the diagram: 34 px. Focus Areas label to body: 20 px edge to edge, 34 px top to top, the same
  34 px every other label and body pair on the page uses (Pathways, Hierarchy).
- Target and pace heading: three lines, 860, 828 and 135 px wide.
- Start of week: 132 px from the heading to the carousel, 40 px from the cards to the dots, 18 px from a template title
  to its text; carousel top to the end of the text is 713 px for every template.

Reading of the spacing asks: "add 24 px" and "remove 4 px" change the gap by that amount (A7's gap is already 34 px, so
"add" cannot mean set it to 24).

All checks run from the repo root. Timing checks drive the real page through Lenis with the mouse wheel.

- [ ] G1: A15: at a normal pace every reveal on the page finishes before its top passes the middle of the screen
  CHECK: node reports/site-fixes-2026-12-02/framework-checks/reveal-timing.mjs normal
  CWD: ../..
  EXPECT: REVEALS_OK
- [ ] G2: A15: at a fast pace every reveal on the page finishes before its top passes the middle of the screen
  CHECK: node reports/site-fixes-2026-12-02/framework-checks/reveal-timing.mjs fast
  CWD: ../..
  EXPECT: REVEALS_OK
- [ ] G3: A15: the Mondai collection page keeps Haven's timing and the reduced motion page hides nothing
  CHECK: node reports/site-fixes-2026-12-02/framework-checks/regress.mjs
  CWD: ../..
  EXPECT: REGRESS_OK
- [ ] G4: A6: the five Pathways diagram starts before it is fully on screen and finishes before its top passes the middle, at both paces
  CHECK: node reports/site-fixes-2026-12-02/framework-checks/foundation.mjs
  CWD: ../..
  EXPECT: FOUNDATION_OK
- [ ] G5: A9: every Action Item text finishes before its top passes the middle, at both paces
  CHECK: node reports/site-fixes-2026-12-02/framework-checks/section-both.mjs "Action item"
  CWD: ../..
  EXPECT: SECTION_OK
- [ ] G6: A10: the capacity demo starts with no extra wait once half the card is on screen (today: fully on screen plus 0.3 s)
  CHECK: node reports/site-fixes-2026-12-02/framework-checks/capacity-start.mjs
  CWD: ../..
  EXPECT: CAPACITY_OK
- [ ] G7: A7: 58 px (34 plus 24) from the Pathways paragraph to the diagram at 1440, with nothing below it overlapping
  CHECK: node reports/site-fixes-2026-12-02/framework-checks/spacing.mjs A7
  CWD: ../..
  EXPECT: A7_OK
- [ ] G8: A8: his pick on the Focus Areas label and gap is built, and the body no longer opens with the label's words
  CHECK: node reports/site-fixes-2026-12-02/framework-checks/spacing.mjs A8
  CWD: ../..
  EXPECT: A8_OK
- [ ] G9: A11: no line of the Target and pace heading holds fewer than three words, at 1440 and 1200, and he has seen it
  CHECK: node reports/site-fixes-2026-12-02/framework-checks/spacing.mjs A11
  CWD: ../..
  EXPECT: A11_OK
- [ ] G10: A12: the gap from the Start of week heading to the carousel drops from 132 px to 84 px at 1440
  CHECK: node reports/site-fixes-2026-12-02/framework-checks/spacing.mjs A12
  CWD: ../..
  EXPECT: A12_OK
- [ ] G11: A13: 42 px (18 plus 24) from each template title to its text, all five templates
  CHECK: node reports/site-fixes-2026-12-02/framework-checks/spacing.mjs A13
  CWD: ../..
  EXPECT: A13_OK
- [ ] G12: A14: 36 px (40 less 4) from the cards to the five dots
  CHECK: node reports/site-fixes-2026-12-02/framework-checks/spacing.mjs A14
  CWD: ../..
  EXPECT: A14_OK
- [ ] G13: A6 A9 A10 A15: the motion review loop passes for the new timing (live capture clean, review log passes)
  CHECK: node scripts/motion-check.mjs log docs/motion/mondai-motion/review_log.md
  CWD: ../..
  EXPECT: has no open P0 and a fresh eyes entry
- [ ] G14: A6 to A15: his yes on the preview link, written next to the piece in docs/SITE_BUILD_PLAN.md
  MANUAL: his message approving the built page after he tries it
