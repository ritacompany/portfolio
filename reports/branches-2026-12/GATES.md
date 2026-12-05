# Gates: Branch 1 and Branch 2 build (4 Dec frames, Desktop 1 (MVP), CS page)

OWNS: site/index.html, site/mondai/index.html, site/mondai/framework/index.html, site/css/{tokens,framework,collection,home-b}.css, site/js/home-b.js, site/assets/{home-b,collection}/**, scripts/check-branches.mjs, reports/branches-2026-12/**

Scope: both home branches, the framework case study and the collection page built from his frames into the
real pages on each branch (his yes, 5 Dec; main untouched until he merges one), the capitals type update applied through the type roles, on two git branches with a
review preview for each.

- [x] G1: Each branch's home, the framework proposal and the collection proposal measure to the frames at 1440
  (picture boxes, title sizes and case, panel count, section tops) and none scrolls sideways at 390, 768, 1024, 1440.
  CHECK: node scripts/check-branches.mjs
  EXPECT: branches check OK
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio; path=52b35d491604/16 entries; EXPECT=matched; output-sha256=19d0db8371a769ddf20c29665c11e5c1809ea12a79266361a7efd651b066aa40; output-bytes=18

- [x] G2: Every local link and asset in site resolves and nothing points at a temporary Figma URL.
  CHECK: npm run check
  EXPECT: site check OK
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio; path=52b35d491604/16 entries; EXPECT=matched; output-sha256=9ef54d0ddac6eec40abb224c77bc6d3c1a28979e71fb1566d758994f470d4dbf; output-bytes=67

- [x] G3: Pixel comparison against the frame screenshots at 1440: under 4 percent of pixels off by more than 40
  in every 300 px band for both branches and the collection, differences explained where they are pre-existing.
  EVIDENCE: G3 PASS 5 Dec at 1440, worst 300 px band: Branch 1 under 4.0% (footer differences that are already on main: Testimonials hidden, Contact button weight), Branch 2 3.19% (same footer), collection 1.6% (Figma's 21.88 px first title pushes its other columns 2 px). Page heights: Branch 1 3570 vs 3570, Branch 2 3741 vs 3743.

- [x] G4: No page, stylesheet or script in site still points at the old site/dev proposal paths.
  CHECK: node -e "const r=require('child_process').spawnSync('git',['grep','-n','-E','dev/branches|framework-caps|collection-updated','--','site',':!site/dev',':!site/motion-lab'],{encoding:'utf8'});if(r.stdout.trim()){console.log(r.stdout);process.exit(1)}console.log('no proposal paths left')"
  EXPECT: no proposal paths left
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio; path=52b35d491604/16 entries; EXPECT=matched; output-sha256=a5906c2171f4a715d642a7205399df3005c1423f645078fdf8a63472b9f5ac12; output-bytes=23

- [x] G5: The type role map is written with old style to new style, and the framework page's eyebrows all use the new role.
  EVIDENCE: G5 PASS 5 Dec: TYPE_SYSTEM.md has the old to new map and the roles table; check-branches confirms all 14 framework eyebrows at 16 px in capitals.

- [x] G6: Two git branches pushed and a review preview published for each, links in the reply.
  EVIDENCE: G6 PASS 5 Dec: claude/home-branch-1 and claude/home-branch-2 pushed; previews: Branch 1 https://claude.ai/artifact/3tSVJ2Xa9qrQYQE3gRQoQL, Branch 2 https://claude.ai/artifact/Q4sW3XE4eo6RtoWpUbGTGn, framework https://claude.ai/artifact/SfHGqEzkpCkedX4REyimDM, collection https://claude.ai/artifact/N7DtnT6kVNfh4PeDePTyiW.
