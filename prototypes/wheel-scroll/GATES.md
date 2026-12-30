# Gates: wheel scroll

OWNS: prototypes/wheel-scroll/**, docs/motion/wheel-scroll/**, docs/motion/smooth-scroll-research.md, .claude/motion-rules.md

Scope: find why a mouse wheel makes the page and its motion race, recommend one shared scroll setting and let Chadwick feel it.
Nothing under site/ changes until their yes. Checks run from this folder; build the page first (node build.mjs).

- [x] G1: the cause is shown on the real pages: the same flick on the site's own scroll passes the limit, and the new scroll holds it on Home, Haven and Framework
  CHECK: node checks/speed.mjs
  EXPECT: SPEED_OK
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/prototypes/wheel-scroll; path=2f44c5f3c38e/16 entries; EXPECT=matched; output-sha256=bc7d577cbda5ab1778b8dd5e16fc5d78b4b0639bed1c9611251f39e836a9c067; output-bytes=459
- [x] G2: a trackpad moves the page the same as today, frame for frame, in the new scroll
  CHECK: node checks/trackpad.mjs
  EXPECT: TRACKPAD_SAME
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/prototypes/wheel-scroll; path=2f44c5f3c38e/16 entries; EXPECT=matched; output-sha256=aaa0395e6dac1a533215a9a93a50a1183a44245050518130c7b30f11321189cf; output-bytes=1096
- [x] G3: links, the about panel, the week carousel, the phone menu lock, touch, zoom and reduced motion all still work with the new scroll
  CHECK: node checks/still-works.mjs
  EXPECT: STILL_WORKS
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/prototypes/wheel-scroll; path=2f44c5f3c38e/16 entries; EXPECT=matched; output-sha256=a2d3073b3934166e955318eb0f995e21136134f09309c8e57d7d23757281ea0b; output-bytes=921
- [x] G4: the page they feel it on works: switching while scrolling, every control, saving, full screen and side panels folded, at phone, laptop and desktop sizes
  CHECK: node checks/tool.mjs
  EXPECT: TOOL_OK
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/prototypes/wheel-scroll; path=2f44c5f3c38e/16 entries; EXPECT=matched; output-sha256=358ff78b8d5075f900cea0432fcf24e3b09a4ecc8bdcc7bd2c97af14722c646c; output-bytes=8
- [x] G5: nothing under site/ differs from main
  CHECK: node checks/site-untouched.mjs
  EXPECT: SITE_UNTOUCHED
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/prototypes/wheel-scroll; path=2f44c5f3c38e/16 entries; EXPECT=matched; output-sha256=60f889bc2f3384f50362430f020fcdceaeff11811b520cf5e1f132cbaa890087; output-bytes=15
- [x] G8: Top speed and Weight change how long Chadwick's own recorded flicks take and never how far they go (their words, 30 Dec: "It's just adjusting like how far a scroll goes")
  CHECK: node checks/distance.mjs
  EXPECT: DISTANCE_KEPT
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/prototypes/wheel-scroll; path=2f44c5f3c38e/16 entries; EXPECT=matched; output-sha256=5be4f734795282917e5be22868ee40cce4d3310e987be22d6a8292cd5ad90a20; output-bytes=1329
- [ ] G6: every outside claim in the research was checked again by someone who did not collect it
- [ ] G7: Chadwick has felt it with their own mouse and said yes, or sent settings back
