# Gates: wheel scroll

OWNS: prototypes/wheel-scroll/**, docs/motion/wheel-scroll/**, docs/motion/smooth-scroll-research.md, .claude/motion-rules.md

Scope: find why a mouse wheel makes the page and its motion race, recommend one shared scroll setting and let Chadwick feel it.
Nothing under site/ changes until their yes. Run from the repo root.

- [ ] G1: the cause is shown on the real pages: the same flick on the site's own scroll passes the limit, and the new scroll holds it on Home, Haven and Framework
  CHECK: node prototypes/wheel-scroll/checks/speed.mjs
  EXPECT: SPEED_OK
  EVIDENCE: pending
- [ ] G2: a trackpad moves the page the same as today, frame for frame, in the new scroll
  CHECK: node prototypes/wheel-scroll/checks/trackpad.mjs
  EXPECT: TRACKPAD_SAME
  EVIDENCE: pending
- [ ] G3: links, the about panel, the week carousel, the phone menu lock, touch, zoom and reduced motion all still work with the new scroll
  CHECK: node prototypes/wheel-scroll/checks/still-works.mjs
  EXPECT: STILL_WORKS
  EVIDENCE: pending
- [ ] G4: the page they feel it on works: switching while scrolling, every control, saving, full screen and side panels folded, at phone, laptop and desktop sizes
  CHECK: node prototypes/wheel-scroll/checks/tool.mjs
  EXPECT: TOOL_OK
  EVIDENCE: pending
- [ ] G5: nothing under site/ differs from main
  CHECK: node prototypes/wheel-scroll/checks/site-untouched.mjs
  EXPECT: SITE_UNTOUCHED
  EVIDENCE: pending
- [ ] G6: every outside claim in the research was checked again by someone who did not collect it
- [ ] G7: Chadwick has felt it with their own mouse and said yes, or sent settings back
