# Gates: Semplice showcase search

OWNS: prototypes/device-tilt/sources/found/semplice*, prototypes/device-tilt/sources/found/semplice/**

Scope: the Semplice showcase grid is screenshotted load by load up to the plan's stopping rule, every card showing a 3D object is opened and judged, and every candidate is sent to Chadwick and recorded with his answer in found/semplice.md, committed and pushed.

- [ ] G1: the grid is screenshotted after every load until 10 straight "Show more" loads (16 sites each, the plan's 5 loads of about 32) bring no candidate, or Chadwick says stop
  CHECK: node prototypes/device-tilt/sources/found/semplice-check.mjs grid
  EXPECT: grid check passed
  EVIDENCE: pending

- [ ] G2: every card that showed a 3D object was opened, judged and written to semplice.md
  CHECK: node prototypes/device-tilt/sources/found/semplice-check.mjs opened
  EXPECT: opened check passed
  EVIDENCE: pending

- [ ] G3: every candidate was sent with a desktop card shot and is in semplice.md with his answer or pending
  CHECK: node prototypes/device-tilt/sources/found/semplice-check.mjs presented
  EXPECT: presented check passed
  EVIDENCE: pending

- [ ] G4: found/ is committed and pushed
  CHECK: git -C prototypes/device-tilt/sources diff --quiet HEAD -- found && git -C prototypes/device-tilt/sources status --porcelain found | node -e "let s='';process.stdin.on('data',d=>s+=d).on('end',()=>{if(s.trim())process.exit(1);require('child_process').execSync('git fetch -q origin');const o=require('child_process').execSync('git rev-list --count @{u}..HEAD').toString().trim();if(o!=='0')process.exit(1);console.log('pushed clean')})"
  EXPECT: pushed clean
  EVIDENCE: pending
