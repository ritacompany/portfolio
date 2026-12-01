# Gates: CS3 outline at idea level

OWNS: reference/design-system-cs/restart

Scope: one idea per section, no detail, on the canvas.

- [x] G1: every section has one idea of at most two sentences, with no digits, and the copy check passes
  CHECK: node -e "const fs=require('fs');const t=fs.readFileSync('reference/design-system-cs/restart/OUTLINE.md','utf8');const ideas=[...t.matchAll(/^Idea: (.*)$/gm)].map(m=>m[1]);const bad=ideas.filter(i=>/\d/.test(i)||(i.match(/[.!?](\s|$)/g)||[]).length>2);fs.writeFileSync('/tmp/claude-0/-home-user-portfolio/a7ab2f45-3ccb-5b33-bdf4-4d6874aa5b5d/scratchpad/ideas.txt',ideas.join('\n'));const r=require('child_process').spawnSync('node',['reference/cs2/check-copy.mjs','-'+'-fragments','/tmp/claude-0/-home-user-portfolio/a7ab2f45-3ccb-5b33-bdf4-4d6874aa5b5d/scratchpad/ideas.txt'],{encoding:'utf8'});console.log(ideas.length>=7&&!bad.length&&/CS2COPY_PASS/.test(r.stdout)?'OUTLINE_OK':'OUTLINE_BAD '+bad.join('|')+r.stdout)"
  EXPECT: OUTLINE_OK
  CWD: ../../../..
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio; path=0deb2229c070/16 entries; EXPECT=matched; output-sha256=5ffa4e37b80c00e2142758ea1c2c6503b6502ee8ceeae636efb369096296fcfe; output-bytes=11
- [x] G2: the canvas Master holds exactly these ideas
  CHECK: node -e "const fs=require('fs');const t=fs.readFileSync('reference/design-system-cs/restart/OUTLINE.md','utf8');const m=fs.readFileSync('reference/design-system-cs/design-canvas/project/Main.dc.html','utf8').replace(/&#x27;|&#39;/g,\"'\");const ideas=[...t.matchAll(/^Idea: (.*)$/gm)].map(x=>x[1]);const miss=ideas.filter(i=>!m.includes(i));console.log(miss.length?'CANVAS_BAD '+miss.length:'CANVAS_OK')"
  EXPECT: CANVAS_OK
  CWD: ../../../..
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio; path=0deb2229c070/16 entries; EXPECT=matched; output-sha256=93327d0ec0a048cbe9d8f5f650c46826b34ce856bfaec561bdd2a4f41024fc2d; output-bytes=10
