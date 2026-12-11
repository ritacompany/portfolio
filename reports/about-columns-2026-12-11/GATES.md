# Gates: About section research and directions

- [x] G1: At least 40 product designer portfolios from the wall had their About content captured
  CHECK: node check.mjs captured
  EXPECT: CAPTURED_OK
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/reports/about-columns-2026-12-11; path=3cf0e60d41ec/16 entries; EXPECT=matched; output-sha256=a8772a0c6e6240bdc6e07b4e41b9f922f5bb340e00df5a44e09b0df6b1ac9d7d; output-bytes=24
- [x] G2: Pattern catalog in the deliverable names at least 8 patterns, each citing at least one real portfolio URL from the capture
  CHECK: node check.mjs patterns
  EXPECT: PATTERNS_OK
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/reports/about-columns-2026-12-11; path=3cf0e60d41ec/16 entries; EXPECT=matched; output-sha256=8ce5ef5ff65f69b49e291386bf9722dbdf316b33d616c66d5880757aba0721f1; output-bytes=38
- [x] G3: At least 6 directions, each giving 2 or 3 column labels and what goes in each, mapped to his locked lines or usable claims
  CHECK: node check.mjs directions
  EXPECT: DIRECTIONS_OK
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/reports/about-columns-2026-12-11; path=3cf0e60d41ec/16 entries; EXPECT=matched; output-sha256=4cab7362db6d1a59f0b835a2589006ca331326eca5ea683eee3e618d19528734; output-bytes=39
- [x] G4: Deliverable has no em or en dashes, no double hyphens
  CHECK: node check.mjs dashes
  EXPECT: DASHES_OK
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/reports/about-columns-2026-12-11; path=3cf0e60d41ec/16 entries; EXPECT=matched; output-sha256=86b24c6843c9b3947336e12b9d9e7c26c1eb5d337d60c58afdcb086141c05e03; output-bytes=22
- [x] G5: Humanizer pass and Oxford comma read done on the report copy (manual)
  EVIDENCE: three Oxford commas removed; two unmeasured claims rewritten; remaining list comma on line 82 is a verbatim quote
