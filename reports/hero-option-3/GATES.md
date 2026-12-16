# GATES

Task: build Hero option 3 (Portfolio Design, page VC, frame 5324:19620) as its own page, set up like the site,
without changing the homepage or anything else. Page: site/dev/hero-option-3/. Checks: scripts/verify-hero-option-3.mjs.

- [x] G1: At 1440 every element sits where the Figma frame puts it, within 1.5 px (27 measurements).
    CHECK: node scripts/verify-hero-option-3.mjs geometry
    EXPECT: GEOMETRY_OK 27/27
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio; path=4843e78dc137/16 entries; EXPECT=matched; output-sha256=e6d8042f1b3412a4d6766efbc81466e95f9d8ea6a8beb1b6af08a2e490634439; output-bytes=1149

- [x] G2: At 1440 the render matches the Figma export of the frame (mean difference under 1.6 levels, under 0.9 percent of pixels off).
    CHECK: node scripts/verify-hero-option-3.mjs pixels
    EXPECT: PIXELS_OK
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio; path=4843e78dc137/16 entries; EXPECT=matched; output-sha256=ddb09648dbae09be5d4518c4888e7d527bb5d69fe89b34f6c3638ef0f1d5ec30; output-bytes=32

- [x] G3: The two checks above can fail: a 6 px shift of the wordmark fails both.
    CHECK: node scripts/verify-hero-option-3.mjs selftest
    EXPECT: SELFTEST_OK
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio; path=4843e78dc137/16 entries; EXPECT=matched; output-sha256=5915f863db2b144e670fa9ab348e1f1a2c2498bd5bea335c6e626b5d31acbb37; output-bytes=56

- [x] G4: From 390 to 1920 nothing scrolls sideways, nothing overlaps, every image loads from the repo.
    CHECK: node scripts/verify-hero-option-3.mjs layout
    EXPECT: LAYOUT_OK 7/7
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio; path=4843e78dc137/16 entries; EXPECT=matched; output-sha256=3a1d5a97fdf3a43fea13c45dd5047b871e9de76f449088613bf50f5bc6665d6c; output-bytes=82

- [x] G5: The site check still passes (links, assets, no temporary Figma URLs).
    CHECK: node scripts/check-site.mjs
    EXPECT: site check OK
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio; path=4843e78dc137/16 entries; EXPECT=matched; output-sha256=5d46fd1268c17f28faab3424e1af37e341b17e9cf39552f768c3795ababbd829; output-bytes=27

- [x] G6: Nothing outside the hero page, its check script and this ledger changed against main.
    CHECK: node scripts/verify-hero-option-3.mjs scope
    EXPECT: SCOPE_OK
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio; path=4843e78dc137/16 entries; EXPECT=matched; output-sha256=7bdeb80b4995ea0227010ba4f6c660e9e108f5e78713fc5a61d488565f8869cc; output-bytes=18
