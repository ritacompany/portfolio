# Gates: The system, round 1 on the canvas (1 Dec)

- [x] G1: Canvas source holds only the Master and The system A, B and C
  CHECK: node -e "const j=require('./project/canvas.json');const k=Object.keys(j.boards).sort().join(',');console.log(k==='Main.dc.html,the-system-a.dc.html,the-system-b.dc.html,the-system-c.dc.html'&&j.boards['Main.dc.html'].title==='Master'?'G1_OK':'G1_BAD '+k)"
  EXPECT: G1_OK
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/reference/design-system-cs/design-canvas; path=0deb2229c070/16 entries; EXPECT=matched; output-sha256=12f841018a5fb79f124a27a4fae08421644bf1e3d94346a382aff5761ae59efb; output-bytes=6
- [x] G2: Master keeps his edited hero title
  CHECK: node -e "console.log(require('fs').readFileSync('project/Main.dc.html','utf8').includes('>Design System CS</h1>')?'G2_OK':'G2_BAD')"
  EXPECT: G2_OK
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/reference/design-system-cs/design-canvas; path=0deb2229c070/16 entries; EXPECT=matched; output-sha256=e08b6024499f7063fc7e93eefd5be0951553d7144840d659c4857e5c5c167691; output-bytes=6
- [x] G3: No version calls an action item a task
  CHECK: node -e "const fs=require('fs');const bad=['a','b','c'].filter(v=>/\btasks?\b/i.test(fs.readFileSync('project/the-system-'+v+'.dc.html','utf8')));console.log(bad.length?'G3_BAD '+bad:'G3_OK')"
  EXPECT: G3_OK
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/reference/design-system-cs/design-canvas; path=0deb2229c070/16 entries; EXPECT=matched; output-sha256=0bfc4273b320f03e14e34bfa2b5ef6d79dc9a76d7611258d18443e32b2bd1c80; output-bytes=6
- [x] G4: Published copy passes the copy check
  CHECK: node -e "const r=require('child_process').spawnSync('node',['../../cs2/check-copy.mjs','-'+'-fragments','../reader-check/2026-12-01c/copy.txt']);console.log(String(r.stdout))"
  EXPECT: CS2COPY_PASS
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/reference/design-system-cs/design-canvas; path=0deb2229c070/16 entries; EXPECT=matched; output-sha256=bccc06761cdf98858d07e2afb70297f21f3e3b4d5b6fc563a690cd4bef021767; output-bytes=51
- [x] G5: The round is pushed
  CHECK: node -e "const c=require('child_process');const a=c.execSync('git rev-parse HEAD').toString().trim();const b=c.execSync('git rev-parse origin/claude/busy-hawking-pf14c4').toString().trim();console.log(a===b?'G5_OK':'G5_BAD')"
  EXPECT: G5_OK
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/reference/design-system-cs/design-canvas; path=0deb2229c070/16 entries; EXPECT=matched; output-sha256=3d5b7ab8be7a5a18bf0bc2e395bb5828a8970dd3f5f4f8278dc6353d48e84023; output-bytes=6
