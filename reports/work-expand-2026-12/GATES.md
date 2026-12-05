# Gates: Branch 2 Selected works, pictures bigger than their frames

OWNS: site/assets/home-b/haven-card*.webp, site/css/home-b.css, site/index.html, scripts/check-work-expand.mjs, reports/work-expand-2026-12/**

Scope: on Branch 2 only (the staggered cards with no strokes), each Selected works picture holds enough
picture beyond its frame for the animation his other account specified, with the original pixels untouched
and no visible seam, so the motion never shows an edge.

- [ ] G1: The Haven master keeps the original picture exactly in its centre (only the new margin is AI) and
  the margin on every side is at least the overflow the motion spec needs.
  CHECK: node scripts/check-work-expand.mjs --centre
  EXPECT: centre untouched and margin covers the motion
  EVIDENCE: pending

- [ ] G2: The Haven file served on the site is sharp at 2x at its largest display size including the overflow
  (tablet, 420 wide), measured from the file, not copied from this ledger.
  CHECK: node scripts/check-work-expand.mjs --resolution
  EXPECT: resolution covers 2x at every breakpoint
  EVIDENCE: pending

- [ ] G3: Mondai needs no expansion: its laptop is a cutout over the CSS gradient, so the box can extend
  without new pixels; the check confirms the cutout still has transparent edges and the art covers the motion.
  CHECK: node scripts/check-work-expand.mjs --mondai
  EXPECT: mondai cutout covers the motion
  EVIDENCE: pending

- [ ] G4: Nothing outside Branch 2's Selected works changed, and the site check still passes.
  CHECK: npm run check
  EXPECT: site check OK
  EVIDENCE: pending

- [ ] G5: No seam or invented detail at 2x zoom along the expansion edges (the cable continues believably),
  reviewed by me on the picture and then by him on the review preview.
  EVIDENCE: pending
