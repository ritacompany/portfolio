# Gates: About section research and directions

- [x] G1: At least 40 product designer portfolios from the wall had their About content captured
  CHECK: node check.mjs captured
  EXPECT: CAPTURED_OK
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/reports/about-columns-2026-12-11; path=99b0da0aa0f9/16 entries; EXPECT=matched; output-sha256=a8772a0c6e6240bdc6e07b4e41b9f922f5bb340e00df5a44e09b0df6b1ac9d7d; output-bytes=24
- [x] G2: Pattern catalog in the deliverable names at least 8 patterns, each citing at least one real portfolio URL from the capture
  CHECK: node check.mjs patterns
  EXPECT: PATTERNS_OK
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/reports/about-columns-2026-12-11; path=99b0da0aa0f9/16 entries; EXPECT=matched; output-sha256=8ce5ef5ff65f69b49e291386bf9722dbdf316b33d616c66d5880757aba0721f1; output-bytes=38
- [x] G3: At least 6 directions, each giving its columns and what kind of content fills each one
  CHECK: node check.mjs directions
  EXPECT: DIRECTIONS_OK
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/reports/about-columns-2026-12-11; path=99b0da0aa0f9/16 entries; EXPECT=matched; output-sha256=59614ac5bac05538000044a636ec3dd237eb9790cce21e1b6cd9b4ce5e1e527f; output-bytes=39
- [x] G4: Deliverable has no em or en dashes, no double hyphens
  CHECK: node check.mjs dashes
  EXPECT: DASHES_OK
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/reports/about-columns-2026-12-11; path=99b0da0aa0f9/16 entries; EXPECT=matched; output-sha256=86b24c6843c9b3947336e12b9d9e7c26c1eb5d337d60c58afdcb086141c05e03; output-bytes=22
- [x] G6: The report uses none of his existing About copy or claims (he did not ask for them)
  CHECK: node check.mjs clean
  EXPECT: CLEAN_OK
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/reports/about-columns-2026-12-11; path=99b0da0aa0f9/16 entries; EXPECT=matched; output-sha256=6c88ade33a87841169a2a231203bdfcdee14902f462fdf058dd6ee7b8988a24e; output-bytes=26
- [x] G5: Humanizer pass and Oxford comma read done on the report copy (manual)
  EVIDENCE: three Oxford commas removed; two unmeasured claims rewritten; remaining list comma on line 82 is a verbatim quote
