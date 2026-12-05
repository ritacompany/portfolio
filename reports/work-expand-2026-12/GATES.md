# Gates: Branch 2 Selected works, pictures bigger than their frames

OWNS: site/assets/home-b/haven-card*.webp, site/css/home-b.css, site/index.html, scripts/check-work-expand.mjs, reports/work-expand-2026-12/**

Scope: on Branch 2 only (the staggered cards with no strokes), each Selected works picture holds enough
picture beyond its frame for the animation his other account specified (swipe `code/parallax-images.md`: the picture is scaled 1.19
from the bottom centre and slides 0 to 19% of its height while the frame crosses the screen), with the
original pixels untouched and no visible seam, so the motion never crops the composition he framed.

Margin, worked from that code: the frame always shows 1/1.19 = 84% of the picture. Expanding the picture to
1.19 times its width and height, the original centred (9.5% added on each side), makes the frame show exactly
his original composition at the midpoint of the scroll and at its designed size, drifting 9.5% either way.

- [ ] G1: The Haven master keeps the original picture exactly in its centre (only the new margin is AI) and
  the master is at least 1.19 times the original's width and height, with the original centred.
  CHECK: node scripts/check-work-expand.mjs --centre
  EXPECT: centre untouched and margin covers the motion
  EVIDENCE: pending

- [ ] G2: The Haven file served on the site is sharp at 2x at its largest display size including the overflow
  (tablet, 420 wide frame, so 420 x 1.19 x 2 = 1000 px wide), measured from the file, not copied from this ledger.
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
