# Gates: hero round 9 (6 Dec)

OWNS: prototypes/hero-sketch-reference/rounds/2026-12-06-round9/

Scope: his 6 Dec picks on round 8. One cup bloom, one ruffle bloom, one burst, a noodle puff and a pom puff; no braid and no plugs, stems go down into the spring; only in-between angles; drawn in grey. Two versions with different structures: A two sides lean in (C's layout), B one bouquet from the spring. A third would have been one of these reworded.
Render first with `sh render.sh a b c`. C (7 Dec) is his mix on B: cup bloom, two ruffle blooms, three bursts, the pom, no noodle.

- [x] G1: Stems are grown curves: no ruler lines, no loops, no kinks, and one clearly curving stem per version
  CHECK: node check.mjs natural
  EXPECT: NATURAL_OK
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/Users/chadwickfenner/Code/portfolio/prototypes/hero-sketch-reference/rounds/2026-12-06-round9; path=107572ec95e7/16 entries; EXPECT=matched; output-sha256=e8ba026415ed53bbe985b1b79073dcf458334692d2228543fdba535c03d16e53; output-bytes=11
- [x] G2: No parallel fans: neighbouring stems arrive at least 15 degrees apart, heads face both ways, puffs differ in height
  CHECK: node check.mjs variety
  EXPECT: VARIETY_OK
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/Users/chadwickfenner/Code/portfolio/prototypes/hero-sketch-reference/rounds/2026-12-06-round9; path=107572ec95e7/16 entries; EXPECT=matched; output-sha256=b628654f6fb708e5bd55378d441e0cb2bc833611cfb7eaf2d7db07e36925fe09; output-bytes=11
- [x] G3: In-between angles only: every bloom head sits 25 to 65 degrees off facing the viewer
  CHECK: node check.mjs angles
  EXPECT: ANGLES_OK
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/Users/chadwickfenner/Code/portfolio/prototypes/hero-sketch-reference/rounds/2026-12-06-round9; path=107572ec95e7/16 entries; EXPECT=matched; output-sha256=55cd423b4962dfa250c7c29edda80c4766ffb3632b9a694d67265b4b3ced28c8; output-bytes=10
- [x] G4: Stems go into the spring: at least three start inside the coil, and no braid or plugs
  CHECK: node check.mjs spring
  EXPECT: SPRING_OK
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/Users/chadwickfenner/Code/portfolio/prototypes/hero-sketch-reference/rounds/2026-12-06-round9; path=107572ec95e7/16 entries; EXPECT=matched; output-sha256=5c4936728d9155e0235eaba8aab577cf70f7872b62201040daf78f4e04c8c0d5; output-bytes=10
- [x] G5: Every head is at least half visible, and heads still overlap with something clearly behind
  CHECK: node check.mjs visible && node check.mjs depth
  EXPECT: DEPTH_OK
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/Users/chadwickfenner/Code/portfolio/prototypes/hero-sketch-reference/rounds/2026-12-06-round9; path=107572ec95e7/16 entries; EXPECT=matched; output-sha256=d3be5c7969f02b19c82cad9003fab6d145803325c235c8e02be5299428255d96; output-bytes=20
- [x] G6: Nothing cut off by the frame and one clear lead bloom
  CHECK: node check.mjs frame && node check.mjs lead
  EXPECT: LEAD_OK
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/Users/chadwickfenner/Code/portfolio/prototypes/hero-sketch-reference/rounds/2026-12-06-round9; path=107572ec95e7/16 entries; EXPECT=matched; output-sha256=1f31ce38eb37d4da02de76732a0b9ace3a5553c8a7a7761f98ea0f2055edf8c1; output-bytes=17
- [x] G7: His picks hold: exactly one cup bloom, ruffle bloom, burst, noodle puff and pom puff, nothing he marked out, grey, settled parts unchanged
  CHECK: node check.mjs rules
  EXPECT: RULES_OK
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/Users/chadwickfenner/Code/portfolio/prototypes/hero-sketch-reference/rounds/2026-12-06-round9; path=107572ec95e7/16 entries; EXPECT=matched; output-sha256=423d22565d78c9575a37fb8f241d8af97f653da15488da6b78fb66dc06365baf; output-bytes=9
- [x] G8: The new checks fail round 8 (angles, spring and picks)
  CHECK: node control.mjs
  EXPECT: CONTROL_FAILS_OK
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/Users/chadwickfenner/Code/portfolio/prototypes/hero-sketch-reference/rounds/2026-12-06-round9; path=107572ec95e7/16 entries; EXPECT=matched; output-sha256=5b670ae8da3770e2a7d4d4215f5a8a4a79f5b9d29cbd29286871a223e1331730; output-bytes=587
- [x] G9: An independent reviewer that did not draw the round answers the look questions in BRIEF.md for A and B with round 8 C beside them, and every no is fixed or shown to him
  EVIDENCE: 6 Dec, fresh Sonnet agent: A 6/7, B 4.5/7, A stronger. Full report in review-2026-12-06.md. Both weakest spots are shown to him on the review page; not fixed this round because weekly usage hit 95 percent.
- [x] G10: He has seen round 9 and picked or named what to change
  EVIDENCE: 8 Dec, he picked gap fill E (D plus a fourth ruffle) as the version to carry on with.
  EVIDENCE: pending

## Version D (7 Dec, grown stems)
- [x] G11: D passes every check, grown included: stems rise into their heads, no head turned off its stem, nothing sideways or twisted
  CHECK: node check.mjs all stats- d
  EXPECT: ALL_OK
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/Users/chadwickfenner/Code/portfolio/prototypes/hero-sketch-reference/rounds/2026-12-06-round9; path=107572ec95e7/16 entries; EXPECT=matched; output-sha256=640ca09bddf358cafa2ec750a110456130a4427b1630b7806846215b4c001c28; output-bytes=7
- [x] G12: The grown check still fails the old aimed stems of C
  CHECK: node check.mjs grown stats- c || echo GROWN_FAILS_C
  EXPECT: GROWN_FAILS_C
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/Users/chadwickfenner/Code/portfolio/prototypes/hero-sketch-reference/rounds/2026-12-06-round9; path=107572ec95e7/16 entries; EXPECT=matched; output-sha256=ad93bcb9c756579a8cfd8eebb2d6a93d0bf26eba83f5d9c175e8ef77a9107638; output-bytes=358
- [ ] G13: An independent reviewer that did not draw D checks it against his six confirmed points (7 Dec) and every no is fixed or shown to him
  EVIDENCE: four reviews in review-2026-12-07-d.md. The 7 Dec noes were fixed with new checks; the final review still says partly no on 4 and mostly no on 5. Shown to him 8 Dec, not settled.
