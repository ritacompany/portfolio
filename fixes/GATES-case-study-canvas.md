# Fix: case study canvas method has one home and is enforced (his ask, 1 Dec)

- [x] G1: The shared case-study-canvas skill exists and holds the canvas method and the block anatomy
  CHECK: cd .. && node -e "const t=require('fs').readFileSync('.claude/skills/case-study-canvas/SKILL.md','utf8');const need=['name: case-study-canvas','Master','one block at a time','A, B and C','Eyebrow','three lines','Points','humanizer','reader check','versions/'];const m=need.filter(x=>!t.toLowerCase().includes(x.toLowerCase()));console.log(m.length?'MISSING '+m.join('|'):'SKILL_OK')"
  EXPECT: SKILL_OK
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/loopwt/fixes; path=d60fcf0c65ee/16 entries; EXPECT=matched; output-sha256=3938d97c65e323cb99033235fa3623a24dfb255a4043cbf4edbbef2a7c04a6c8; output-bytes=9
- [x] G2: The guard refuses the bad 1 Dec canvas (caps eyebrows, twelve blocks at once, no skill loaded)
  CHECK: cd .. && node .claude/hooks/tests/case-study-canvas-guard-cases.mjs
  EXPECT: CASES_OK
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/loopwt/fixes; path=d60fcf0c65ee/16 entries; EXPECT=matched; output-sha256=b379130ffd69d7d0e7629ab6ea524671c98d909f0e3afdfdbf6f90ae06998414; output-bytes=1549
- [x] G3: The guard is wired into PreToolUse for Artifact publishes
  CHECK: cd .. && node -e "const s=JSON.parse(require('fs').readFileSync('.claude/settings.json','utf8'));console.log(JSON.stringify(s.hooks.PreToolUse).includes('case-study-canvas-guard.mjs')?'WIRED_OK':'NOT_WIRED')"
  EXPECT: WIRED_OK
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/loopwt/fixes; path=d60fcf0c65ee/16 entries; EXPECT=matched; output-sha256=a48693aa318211144dab555298a47583b7503a5734d848494f7de1db81c9d5cc; output-bytes=9
- [x] G4: CLAUDE.md and both case study loops point to the skill
  CHECK: cd .. && node -e "const fs=require('fs');const f=['CLAUDE.md','reference/design-system-cs/WORKING_LOOP.md','reference/cs2/WORKING_LOOP.md','.claude/case-study-rules.md'];const m=f.filter(x=>!fs.readFileSync(x,'utf8').includes('case-study-canvas skill'));console.log(m.length?'MISSING '+m.join(','):'POINTERS_OK')"
  EXPECT: POINTERS_OK
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/loopwt/fixes; path=d60fcf0c65ee/16 entries; EXPECT=matched; output-sha256=e54198e61ad4b64cd378603b3b157726241a8db16cb77e7e8338844caf314011; output-bytes=12
- [x] G5: The fix record is complete
  CHECK: cd .. && node .claude/skills/fix-the-process/scripts/check-fix-record.mjs fixes/2026-12-01-case-study-canvas-method.md
  EXPECT: fix record complete
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/loopwt/fixes; path=d60fcf0c65ee/16 entries; EXPECT=matched; output-sha256=3b3cee959eb9c56f2abdb0f0671479c6b61e056eaba0354add80e5ff6348b5c8; output-bytes=52
