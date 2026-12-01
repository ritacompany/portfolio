# Fix: case study canvas method has one home and is enforced (his ask, 1 Dec)

- [ ] G1: The shared case-study-canvas skill exists and holds the canvas method and the block anatomy
  CHECK: cd .. && node -e "const t=require('fs').readFileSync('.claude/skills/case-study-canvas/SKILL.md','utf8');const need=['name: case-study-canvas','Master','one block at a time','A, B and C','Eyebrow','three lines','Points','humanizer','reader check','versions/'];const m=need.filter(x=>!t.toLowerCase().includes(x.toLowerCase()));console.log(m.length?'MISSING '+m.join('|'):'SKILL_OK')"
  EXPECT: SKILL_OK
- [ ] G2: The guard refuses the bad 1 Dec canvas (caps eyebrows, twelve blocks at once, no skill loaded)
  CHECK: cd .. && node .claude/hooks/tests/case-study-canvas-guard-cases.mjs
  EXPECT: CASES_OK
- [ ] G3: The guard is wired into PreToolUse for Artifact publishes
  CHECK: cd .. && node -e "const s=JSON.parse(require('fs').readFileSync('.claude/settings.json','utf8'));console.log(JSON.stringify(s.hooks.PreToolUse).includes('case-study-canvas-guard.mjs')?'WIRED_OK':'NOT_WIRED')"
  EXPECT: WIRED_OK
- [ ] G4: CLAUDE.md and both case study loops point to the skill
  CHECK: cd .. && node -e "const fs=require('fs');const f=['CLAUDE.md','reference/design-system-cs/WORKING_LOOP.md','reference/cs2/WORKING_LOOP.md','.claude/case-study-rules.md'];const m=f.filter(x=>!fs.readFileSync(x,'utf8').includes('case-study-canvas skill'));console.log(m.length?'MISSING '+m.join(','):'POINTERS_OK')"
  EXPECT: POINTERS_OK
- [ ] G5: The fix record is complete
  CHECK: cd .. && node .claude/skills/fix-the-process/scripts/check-fix-record.mjs fixes/2026-12-01-case-study-canvas-method.md
  EXPECT: fix record complete
