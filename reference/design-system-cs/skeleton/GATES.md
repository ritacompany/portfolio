# CS3 first session gates (WORKING_LOOP, the first session)

- [x] G1: The skeleton page builds from sections.json with all six sections and the pick
  CHECK: python3 -I build.py | node -e "let s=require('fs').readFileSync(0,'utf8');console.log(/^7 items dashes: \[\]/.test(s)?'BUILD_OK':'BAD')"
  EXPECT: BUILD_OK
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/reference/design-system-cs/skeleton; path=79f797818d51/16 entries; EXPECT=matched; output-sha256=f1442cb880a74e4b1de1d178c5fd94b9f63149191c757d5cd429d653fead95f7; output-bytes=9
- [x] G2: The published page passes the CS3 canvas copy guard
  CHECK: cd ../../.. && echo '{"tool_name":"Artifact","tool_input":{"file_path":"reference/design-system-cs/skeleton/cs3-skeleton.html"}}' | node .claude/hooks/canvas-copy-guard.mjs && echo GUARD_OK
  EXPECT: GUARD_OK
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/reference/design-system-cs/skeleton; path=79f797818d51/16 entries; EXPECT=matched; output-sha256=0ed9449383258be34ceb00ef8f3067c081d55ff74342234f81e2f5edfd6822d4; output-bytes=9
- [x] G3: The handoff carries his rulings since 20 Nov, the colour rejection and the skeleton link
  CHECK: node -e "const t=require('fs').readFileSync('../draft/HANDOFF.md','utf8');const ok=['23 Nov, rejecting colour round 1','28 Nov: \"yes\" to CS3 taking','X2P5ierJGjUsZwvuCkhyeB','20 Nov, on starting from an outline'].every(s=>t.includes(s));console.log(ok?'HANDOFF_OK':'MISSING')"
  EXPECT: HANDOFF_OK
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/reference/design-system-cs/skeleton; path=79f797818d51/16 entries; EXPECT=matched; output-sha256=e2388b8d14353115e43877567cd77d1dd82492f9a98737fa7b81b862966f5311; output-bytes=11
- [x] G4: The work is on the remote branch
  CHECK: cd ../../.. && git fetch -q origin claude/busy-hawking-pf14c4 && test "$(git rev-parse HEAD:reference/design-system-cs/draft/HANDOFF.md)" = "$(git rev-parse origin/claude/busy-hawking-pf14c4:reference/design-system-cs/draft/HANDOFF.md)" && test "$(git rev-parse HEAD:reference/design-system-cs/skeleton/sections.json)" = "$(git rev-parse origin/claude/busy-hawking-pf14c4:reference/design-system-cs/skeleton/sections.json)" && echo PUSHED_OK
  EXPECT: PUSHED_OK
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/reference/design-system-cs/skeleton; path=79f797818d51/16 entries; EXPECT=matched; output-sha256=e495d43a6efbc67041a8c877da1066334801d1f74ebf999085b82e6be0d3bd52; output-bytes=10
