# Gates: record-before-asking fix

- [x] G1: the three called-out questions block and two new ones pass
  CHECK: python3 ../.claude/hooks/tests/record-before-asking-cases.py
  EXPECT: CASES OK
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/fixes; path=78a60dd98783/16 entries; EXPECT=matched; output-sha256=61b3c09ae7a0d519ba796a314986df345c4c28f0f94721e050f6302d5adf3209; output-bytes=454
- [x] G2: the fix record is complete and honest about its status
  CHECK: node ../.claude/skills/fix-the-process/scripts/check-fix-record.mjs 2026-12-22-asking-what-the-record-answers.md
  EXPECT: fix record complete (status: not verified
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/fixes; path=78a60dd98783/16 entries; EXPECT=matched; output-sha256=3b3cee959eb9c56f2abdb0f0671479c6b61e056eaba0354add80e5ff6348b5c8; output-bytes=52
- [x] G3: both hook entries are wired in settings
  CHECK: node -e "const s=require('../.claude/settings.json');const h=JSON.stringify(s.hooks);const n=(h.match(/record-before-asking/g)||[]).length;if(n>=2&&JSON.stringify(s.hooks.PreToolUse).includes('AskUserQuestion'))console.log('WIRED '+n);else process.exit(1)"
  EXPECT: WIRED 2
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/fixes; path=78a60dd98783/16 entries; EXPECT=matched; output-sha256=fd50ac785ae1ce96efa286e365fcd7cdf47016ba1844292c6e6053cdbf976522; output-bytes=8
- [x] G4: the work is pushed
  CHECK: git fetch -q origin claude/busy-hawking-pf14c4 && test "$(git rev-parse HEAD)" = "$(git rev-parse FETCH_HEAD)" && echo PUSHED
  EXPECT: PUSHED
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/fixes; path=78a60dd98783/16 entries; EXPECT=matched; output-sha256=742582d3f1e9d409694c540874784341ab3783d2fd0192c8a8a11a3a87becd28; output-bytes=7
