# Gates: scroll animation process research

OWNS: reports/scroll-animation-process/**

Scope: find the real problem in how the harness scroll piece is made, whether it is already solved, and recommend one process, as a page he can open plus saved research.

- [x] G1: The problem is stated from repo evidence (files, commits, his words), each point with a file or commit reference
  EVIDENCE: REPORT.md, What the repo shows: every point carries a file, gate or commit; counts run from the tool's own code
- [x] G2: The seven installed skills most likely to matter were opened and judged for fit before outside options
  EVIDENCE: all eight installed skills named in the brief opened except resource-sourcing's method, judged in REPORT.md before the outside table
- [x] G3: Editors, skills and repos are compared with licence, upkeep and what each can and cannot do with a code driven SVG
  EVIDENCE: REPORT.md tables and the page: licence, date, can and cannot for each
- [ ] G4: Every research claim on the page passed an independent claim check against its source; failures were cut or corrected
  EVIDENCE: 42 quotes in claims.json refetched and found by check-claims.mjs. PARTIAL: no fresh agent could run, the cost guard had used its three. Told to him
- [x] G5: The page answers all six questions in the brief, including text with motion, the size of the piece and who does what
  EVIDENCE: read back against the brief: process, text, editors, skills, size of piece, who does what
- [x] G6: The page has no dashes, no Oxford commas, no sideways scroll at 390, 768 and 1440 and no page errors
  CHECK: node check-page.mjs
  EXPECT: PAGE_CHECK_CLEAN
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/reports/scroll-animation-process; path=959b33f9b1e6/16 entries; EXPECT=matched; output-sha256=e0a0e3e907fb83dda8b1ca305c5daa014da4e4a6905877ba30f977fa10d6144b; output-bytes=17
- [x] G7: The page was looked at in screenshots at 390 and 1440, passes the tool-defaults check and had the humanizer pass
  EVIDENCE: screenshots at 1440 and 390 viewed twice, tool-check passed, copy rewritten under the humanizer rules
- [x] G8: Published privately, research pushed to claude/scroll-animation-process-research only, parent session told once
  EVIDENCE: private page made, branch pushed, one message to the session that asked (this turn)

ABANDON: G4 the independent reader could not run this turn; quotes were checked by script instead, and he is told
