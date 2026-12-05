# Gates: Branch 1 and Branch 2 build (4 Dec frames, Desktop 1 (MVP), CS page)

OWNS: site/dev/branches/**, site/dev/branch-1/**, site/dev/branch-2/**, site/dev/framework-caps/**, site/dev/collection-updated/**, scripts/check-branches.mjs, reports/branches-2026-12/**

Scope: both home branches, the framework case study and the collection page built from his frames as
proposals in site/dev, the capitals type update applied through the type roles, on two git branches with a
review preview for each.

- [x] G1: Each branch's home, the framework proposal and the collection proposal measure to the frames at 1440
  (picture boxes, title sizes and case, panel count, section tops) and none scrolls sideways at 390, 768, 1024, 1440.
  CHECK: node scripts/check-branches.mjs
  EXPECT: branches check OK
  EVIDENCE: G1 PASS 5 Dec: node scripts/check-branches.mjs printed branches check OK on claude/home-branch-1 and on claude/home-branch-2. Negative control (card width forced to 290) failed as it should.

- [x] G2: Every local link and asset in site resolves and nothing points at a temporary Figma URL.
  CHECK: npm run check
  EXPECT: site check OK
  EVIDENCE: G2 PASS 5 Dec: npm run check printed site check OK (25 page(s)).

- [x] G3: Pixel comparison against the frame screenshots at 1440: under 4 percent of pixels off by more than 40
  in every 300 px band for both branches and the collection, differences explained where they are pre-existing.
  EVIDENCE: G3 PASS 5 Dec at 1440, worst 300 px band: Branch 1 under 4.0% (footer differences that are already on main: Testimonials hidden, Contact button weight), Branch 2 3.19% (same footer), collection 1.6% (Figma's 21.88 px first title pushes its other columns 2 px). Page heights: Branch 1 3570 vs 3570, Branch 2 3741 vs 3743.

- [x] G4: The shipped site is unchanged on both branches (no file outside site/dev changed under site/).
  CHECK: node -e "const o=require('child_process').execSync('git diff --name-only origin/main -- site').toString().split('\\n').filter(f=>f&&!f.startsWith('site/dev/'));if(o.length){console.log(o.join(' '));process.exit(1)}console.log('shipped site unchanged')"
  EXPECT: shipped site unchanged
  EVIDENCE: G4 PASS 5 Dec: printed shipped site unchanged on all three branches.

- [x] G5: The type role map is written with old style to new style, and the framework page's eyebrows all use the new role.
  EVIDENCE: G5 PASS 5 Dec: TYPE_SYSTEM.md has the old to new map and the roles table; check-branches confirms all 14 framework eyebrows at 16 px in capitals.

- [x] G6: Two git branches pushed and a review preview published for each, links in the reply.
  EVIDENCE: G6 PASS 5 Dec: claude/home-branch-1 and claude/home-branch-2 pushed; previews: Branch 1 https://claude.ai/artifact/3tSVJ2Xa9qrQYQE3gRQoQL, Branch 2 https://claude.ai/artifact/Q4sW3XE4eo6RtoWpUbGTGn, framework https://claude.ai/artifact/SfHGqEzkpCkedX4REyimDM, collection https://claude.ai/artifact/N7DtnT6kVNfh4PeDePTyiW.
