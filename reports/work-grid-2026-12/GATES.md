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
