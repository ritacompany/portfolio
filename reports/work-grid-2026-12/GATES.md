# GATES

Task: his services grid reference rebuilt as the work section, in the portfolio's own tokens, on white,
three cards (Framework left, Design system middle, Haven right), grey placeholder squares for the art,
no footer. Page: `site/dev/work-grid/`.

- [x] G1: Three cards, Framework, Design system and Haven (by card id), placed, left to right (top to bottom on phone).
    CHECK: node check.mjs order
    EXPECT: order PASS
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/reports/work-grid-2026-12; path=e61cf655c59e/16 entries; EXPECT=matched; output-sha256=974c7b3e3fee2ada9137ef8c44275ae882a4f27999a6323cbd7b5ec7ee8bf842; output-bytes=11

- [x] G2: No sideways scroll and no card clips its text at 390, 768, 1024 and 1440.
    CHECK: node check.mjs fit
    EXPECT: fit PASS
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/reports/work-grid-2026-12; path=e61cf655c59e/16 entries; EXPECT=matched; output-sha256=9739a0765a6b4c06a390d401940ec0e25ff71ae698c7736172fcbbd05e884937; output-bytes=9

- [x] G3: White page, Satoshi type, a square grey placeholder in every card at every width.
    CHECK: node check.mjs look
    EXPECT: look PASS
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/reports/work-grid-2026-12; path=e61cf655c59e/16 entries; EXPECT=matched; output-sha256=018b14a246d02a9780481e948e67e7d2ab2a28938c5063b2d7aacc79c7808b47; output-bytes=10

- [x] G4: The stylesheet uses only tokens for colour and type: no hex values, no raw font shorthands.
    CHECK: node check.mjs tokens
    EXPECT: tokens PASS
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/reports/work-grid-2026-12; path=e61cf655c59e/16 entries; EXPECT=matched; output-sha256=7f46bbc440aabd4f2129b722a0522ae3d91ce86f58cc10c8c802722aba2c4977; output-bytes=12

- [x] G5: No dashes and no Oxford commas in the visible copy.
    CHECK: node check.mjs copy
    EXPECT: copy PASS
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/reports/work-grid-2026-12; path=e61cf655c59e/16 entries; EXPECT=matched; output-sha256=60a60b6deda6d139cc729365a115466e6beaa4f1287676d86ee9aa4d3b48d7fd; output-bytes=10

- [x] G7: Card text and the title sit on the site grid: at desktop the three cards start on columns 1, 5 and 9; on phone on the margin; at tablet (8 columns, which three cards cannot split evenly) the first card starts on the margin.
    CHECK: node check.mjs align
    EXPECT: align PASS
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/reports/work-grid-2026-12; path=e61cf655c59e/16 entries; EXPECT=matched; output-sha256=35a3e4a9972b11e133af09a4b84d4f955f4c82fa3f60322026896b29055e5e88; output-bytes=11

- [x] G8: Version C: every overview is three lines or fewer and no title is set in capitals, at every width.
    CHECK: WG_PAGE=/dev/work-grid/c/ node check.mjs lines
    EXPECT: lines PASS
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/reports/work-grid-2026-12; path=0f1dfa6cb585/16 entries; EXPECT=matched; output-sha256=35ad970fc7e034d8a3fd6e515ea83b98a008faf68870f22cfec6d41722ecd9c8; output-bytes=11

- [x] G6: A review preview at 390, 768, 1024, 1150 and 1440 is published and its link is in the reply.
    MANUAL: published artifact URL recorded here.
    EVIDENCE: https://claude.ai/artifact/CyWRt1pvuLFyhbGmjLtofU, version 1796862428-e3c9, 10 Dec.

- [x] G9: Dark version: black page, light type at rest; the hovered card turns light with black type; no hex in its stylesheet.
    CHECK: WG_PAGE=/dev/work-grid/c-dark/ node check.mjs dark
    EXPECT: dark PASS
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/reports/work-grid-2026-12; path=0f1dfa6cb585/16 entries; EXPECT=matched; output-sha256=d99e996a57bd0f64d10b1b8874f39ed987eef914d0cd082dd879df093bc48561; output-bytes=10

- [x] G10: Dark version: no card clips and nothing scrolls sideways at any width.
    CHECK: WG_PAGE=/dev/work-grid/c-dark/ node check.mjs fit
    EXPECT: fit PASS
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/reports/work-grid-2026-12; path=0f1dfa6cb585/16 entries; EXPECT=matched; output-sha256=9739a0765a6b4c06a390d401940ec0e25ff71ae698c7736172fcbbd05e884937; output-bytes=9

- [x] G12: Dark version: every overview is three lines or fewer and no title is in capitals.
    CHECK: WG_PAGE=/dev/work-grid/c-dark/ node check.mjs lines
    EXPECT: lines PASS
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/reports/work-grid-2026-12; path=0f1dfa6cb585/16 entries; EXPECT=matched; output-sha256=35ad970fc7e034d8a3fd6e515ea83b98a008faf68870f22cfec6d41722ecd9c8; output-bytes=11

- [x] G13: Dark version: cards and title sit on the site grid.
    CHECK: WG_PAGE=/dev/work-grid/c-dark/ node check.mjs align
    EXPECT: align PASS
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/reports/work-grid-2026-12; path=0f1dfa6cb585/16 entries; EXPECT=matched; output-sha256=35a3e4a9972b11e133af09a4b84d4f955f4c82fa3f60322026896b29055e5e88; output-bytes=11

- [x] G14: Light version C has no grid dots above the title, under the title or under the cards.
    CHECK: WG_PAGE=/dev/work-grid/c/ node check.mjs dots
    EXPECT: dots PASS
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/reports/work-grid-2026-12; path=d84d01c9cfba/16 entries; EXPECT=matched; output-sha256=d6dcd1790a589bda8a9a55858a603591fcf4276ee542637119e0606c68b56f74; output-bytes=10

- [x] G15: Dark version C has no grid dots either.
    CHECK: WG_PAGE=/dev/work-grid/c-dark/ node check.mjs dots
    EXPECT: dots PASS
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/reports/work-grid-2026-12; path=d84d01c9cfba/16 entries; EXPECT=matched; output-sha256=d6dcd1790a589bda8a9a55858a603591fcf4276ee542637119e0606c68b56f74; output-bytes=10

- [x] G11: The dark review preview is published and its link is in the reply.
    MANUAL: published artifact URL recorded here.
    EVIDENCE: https://claude.ai/artifact/Mhh3wxMaUqCsm4P3s2L7YQ, version 1796871607-2fc1, 10 Dec.

## Version D: his Figma frame "new work section" (12 Dec)

Source: Desktop 1 (MVP), page CS, frame 6640:27637. Page: `site/dev/work-grid/d/`.

- [x] G16: At 1440 the page matches the frame: three cards 480 by 507, a 187 square placeholder centred in each, title cap 166 px, borders in Neutral/700.
    CHECK: node check-d.mjs match
    EXPECT: match PASS
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/reports/work-grid-2026-12; path=30e2e7ccad5e/16 entries; EXPECT=matched; output-sha256=26b719c21213603c6b642311b866b636ddf653d38eeddf5eed969cca0fc3bd88; output-bytes=11

- [x] G17: The copy is the frame's copy: WRK, the three head lines and the three tag rows with separators.
    CHECK: node check-d.mjs copy
    EXPECT: copy PASS
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/reports/work-grid-2026-12; path=30e2e7ccad5e/16 entries; EXPECT=matched; output-sha256=60a60b6deda6d139cc729365a115466e6beaa4f1287676d86ee9aa4d3b48d7fd; output-bytes=10

- [x] G18: Hover reverses the card: light ground, dark type, placeholder lightens; at rest dark ground and light type.
    CHECK: node check-d.mjs hover
    EXPECT: hover PASS
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/reports/work-grid-2026-12; path=30e2e7ccad5e/16 entries; EXPECT=matched; output-sha256=421f70d71e8977231be2e6cffcee63264bf956343c8141e2557f87f6a5ef7fce; output-bytes=11

- [x] G19: Nothing clips or scrolls sideways at 390, 768, 1024, 1200, 1440 and 1920; tags stay on one row.
    CHECK: node check-d.mjs fit
    EXPECT: fit PASS
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/reports/work-grid-2026-12; path=30e2e7ccad5e/16 entries; EXPECT=matched; output-sha256=9739a0765a6b4c06a390d401940ec0e25ff71ae698c7736172fcbbd05e884937; output-bytes=9

- [x] G20: The stylesheet uses tokens only: no hex values, no raw font shorthand.
    CHECK: node check-d.mjs tokens
    EXPECT: tokens PASS
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/reports/work-grid-2026-12; path=30e2e7ccad5e/16 entries; EXPECT=matched; output-sha256=7f46bbc440aabd4f2129b722a0522ae3d91ce86f58cc10c8c802722aba2c4977; output-bytes=12

- [x] G21: The version D review preview is published and its link is in the reply.
    MANUAL: published artifact URL recorded here.
    EVIDENCE: https://claude.ai/artifact/Fhk7cXuAi91FQBSZZf28rJ, version 1797104406-3e5d, 12 Dec.
