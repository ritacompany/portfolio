# Gates: Branch 1 and Branch 2 build (4 Dec frames, Desktop 1 (MVP), CS page)

OWNS: site/dev/branches/**, site/dev/branch-1/**, site/dev/branch-2/**, site/dev/framework-caps/**, site/dev/collection-updated/**, scripts/check-branches.mjs, reports/branches-2026-12/**

Scope: both home branches, the framework case study and the collection page built from his frames as
proposals in site/dev, the capitals type update applied through the type roles, on two git branches with a
review preview for each.

- [ ] G1: Each branch's home, the framework proposal and the collection proposal measure to the frames at 1440
  (picture boxes, title sizes and case, panel count, section tops) and none scrolls sideways at 390, 768, 1024, 1440.
  CHECK: node scripts/check-branches.mjs
  EXPECT: branches check OK
  EVIDENCE: pending

- [ ] G2: Every local link and asset in site resolves and nothing points at a temporary Figma URL.
  CHECK: npm run check
  EXPECT: site check OK
  EVIDENCE: pending

- [ ] G3: Pixel comparison against the frame screenshots at 1440: under 4 percent of pixels off by more than 40
  in every 300 px band for both branches and the collection, differences explained where they are pre-existing.
  EVIDENCE: pending

- [ ] G4: The shipped site is unchanged on both branches (no file outside site/dev changed under site/).
  CHECK: node -e "const o=require('child_process').execSync('git diff --name-only origin/main -- site').toString().split('\\n').filter(f=>f&&!f.startsWith('site/dev/'));if(o.length){console.log(o.join(' '));process.exit(1)}console.log('shipped site unchanged')"
  EXPECT: shipped site unchanged
  EVIDENCE: pending

- [ ] G5: The type role map is written with old style to new style, and the framework page's eyebrows all use the new role.
  EVIDENCE: pending

- [ ] G6: Two git branches pushed and a review preview published for each, links in the reply.
  EVIDENCE: pending
