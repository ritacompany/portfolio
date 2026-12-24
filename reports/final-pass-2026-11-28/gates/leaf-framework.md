# Gates: final-framework audit (wave 1)

OWNS: reports/final-framework-2026-11-28/**, site/dev/final-framework/**

Scope: an audit of the framework piece that reports only; no edits under site/ outside site/dev/final-framework/.

- [ ] G1: FINDINGS.md in reports/final-framework-2026-11-28/ lists every finding with page, width, element, what is wrong, what it should be and its source (Figma node id or written rule); each finding has a before picture
  EVIDENCE: pending

- [ ] G2: the four standing checks still pass on the branch
  CHECK: node scripts/check-site.mjs
  EXPECT: site check OK
  EVIDENCE: pending

- [ ] G3: nothing under site/ changed outside site/dev/
  CHECK: node -e "const o=require('child_process').execSync('git diff --name-only origin/main...HEAD').toString().split('\n').filter(f=>f.startsWith('site/')&&!f.startsWith('site/dev/'));if(o.length){console.log(o.join('\n'));process.exit(1)}console.log('SITE_UNTOUCHED')"
  EXPECT: SITE_UNTOUCHED
  EVIDENCE: pending

- [ ] G4: branch claude/final-framework pushed with a draft PR into main and the lead told with send_message
  EVIDENCE: pending
