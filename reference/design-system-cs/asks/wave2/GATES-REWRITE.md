# Gates: rewrite of the three structures for the reader (3 Dec)

Retired 4 Dec: G1 made the cold reader pass the stop condition, against RUN-LOOP ("a reader PASS is an input to the judge, never the verdict"). The order is now wave3/LOOP.md; see fixes/2026-12-04-cs3-copy-before-outline.md.

His ask, 3 Dec: do it again with humanizer, section by section, with the tactics bank and the reader in mind, and a
reader pass. Before copies: `wave2/before/`. Run from `reference/design-system-cs/asks`.

- [ ] G1 Each structure passed a cold reader pass (2 of 3 readers PASS) after its last revision; results in wave2/reader-pass/<k>-round<n>.md.
  CHECK: node -e "const fs=require('fs');for(const k of 'abc'){const f=fs.readdirSync('wave2/reader-pass').filter(x=>x.startsWith(k+'-round')).sort().pop();if(!f||!/AGGREGATE: PASS/.test(fs.readFileSync('wave2/reader-pass/'+f,'utf8'))){console.log('FAIL '+k);process.exit(1)}}console.log('READERS_PASS')"
  EXPECT: READERS_PASS
- [ ] G2 Every section of every structure names its reader question and its tactic from the two banks in wave2/plan-<k>.md.
  CHECK: node -e "const fs=require('fs');for(const k of 'abc'){const p=fs.readFileSync('wave2/plan-'+k+'.md','utf8');const s=fs.readFileSync('wave2/structure-'+k+'.md','utf8').split('## The page')[1].split(/\n### /).length-2;const n=(p.match(/^Tactic:/gm)||[]).length;if(n<s){console.log('FAIL '+k+' '+n+'<'+s);process.exit(1)}}console.log('PLANS_OK')"
  EXPECT: PLANS_OK
- [ ] G3 A humanizer pass separate from the writer, with draft, audit and final, ran on each structure's final copy.
  CHECK: node -e "const fs=require('fs');for(const k of 'abc'){const t=fs.readFileSync('wave2/HUMANIZER-'+k+'.md','utf8');if(!/## Rewrite pass/.test(t)||!/Audit/.test(t)){console.log('FAIL '+k);process.exit(1)}}console.log('HUMANIZER_OK')"
  EXPECT: HUMANIZER_OK
- [ ] G4 The structures still pass the safety net checks.
  CHECK: node loop/check.mjs structures wave2/structure-a.md wave2/structure-b.md wave2/structure-c.md
  EXPECT: STRUCTURES OK
- [ ] G5 The frozen core and title are untouched.
  CHECK: node loop/check.mjs frozen
  EXPECT: FROZEN OK
- [ ] G6 The page copy passes the copy check.
  CHECK: node ../../cs2/check-copy.mjs wave2/canvas-copy.txt --fragments
  EXPECT: CS2COPY_PASS
- [ ] G7 A fresh reviewer confirmed each section's tactic is visible in its copy and every fact holds against its source (manual: wave2/REVIEW-REWRITE.md, read by the lead).
