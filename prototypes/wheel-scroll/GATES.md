# Gates: wheel scroll

OWNS: prototypes/wheel-scroll/**, docs/motion/wheel-scroll/**, docs/motion/smooth-scroll-research.md, .claude/motion-rules.md

Scope: find why a mouse wheel makes the page and its motion race, recommend one shared scroll setting and let Chadwick feel it.
Nothing under site/ changes until their yes. Checks run from this folder; build the page first (node build.mjs).

- [x] G1: the cause is shown on the real pages: the same flick on the site's own scroll passes the limit, and the new scroll holds it on Home, Haven and Framework
  CHECK: node checks/speed.mjs
  EXPECT: SPEED_OK
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/prototypes/wheel-scroll; path=5c1b4ac56807/16 entries; EXPECT=matched; output-sha256=74aa084f9d872e5f9ce6d3882c740565bfb763044d318d057bc16992597e2613; output-bytes=459
- [x] G2: a trackpad moves the page the same as today, frame for frame, in the new scroll
  CHECK: node checks/trackpad.mjs
  EXPECT: TRACKPAD_SAME
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/prototypes/wheel-scroll; path=5c1b4ac56807/16 entries; EXPECT=matched; output-sha256=aea6f675314892d7ce6651d76fe3f478a66a4f5a30aad859e5b007204856ba9a; output-bytes=1093
- [x] G3: links, the about panel, the week carousel, the phone menu lock, touch, zoom and reduced motion all still work with the new scroll
  CHECK: node checks/still-works.mjs
  EXPECT: STILL_WORKS
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/prototypes/wheel-scroll; path=5c1b4ac56807/16 entries; EXPECT=matched; output-sha256=a4592c84a4dfc17840ba36652b46ff38576aacb818b7fddc068506e109faac4a; output-bytes=921
- [x] G4: the page they feel it on works: switching while scrolling, every control, saving, full screen and side panels folded, at phone, laptop and desktop sizes
  CHECK: node checks/tool.mjs
  EXPECT: TOOL_OK
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/prototypes/wheel-scroll; path=5c1b4ac56807/16 entries; EXPECT=matched; output-sha256=358ff78b8d5075f900cea0432fcf24e3b09a4ecc8bdcc7bd2c97af14722c646c; output-bytes=8
- [x] G5: nothing under site/ differs from main
  CHECK: node checks/site-untouched.mjs
  EXPECT: SITE_UNTOUCHED
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/prototypes/wheel-scroll; path=5c1b4ac56807/16 entries; EXPECT=matched; output-sha256=60f889bc2f3384f50362430f020fcdceaeff11811b520cf5e1f132cbaa890087; output-bytes=15
- [ ] G6: every outside claim in the research was checked again by someone who did not collect it
- [ ] G7: Chadwick has felt it with their own mouse and said yes, or sent settings back
