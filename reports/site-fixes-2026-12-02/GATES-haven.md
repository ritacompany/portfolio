# Gates: Haven fixes A16 to A21 (session: Haven scroll and spacing)

OWNS: site/haven/**, reports/site-fixes-2026-12-02/GATES-haven.md, reports/site-fixes-2026-12-02/check-haven.mjs

Scope: the six Haven fixes from his 2 Dec site notes, built on branch claude/haven-fixes-dec2 after his Yes to
the [site change] plan card (2 Dec), tried by him on the preview, merged to main in two rounds.

Plan he approved (2 Dec): static round A16, A17, A21; motion round A18 with A19, then A20.
A19 cause, measured 2 Dec at 1440 before any change: the smooth scroll (Lenis, lerp 0.1) slows the page rather
than speeding it (one wheel notch peaks at 559 px/s against the browser's instant jump; a trackpad flick peaks at
778 px/s against 3529); text reveals only fade. The one element faster than the page was the quiz phone: held
still about 220 px, then left at 1.9 times page speed. A19 is fixed at that cause, in A18.

Every check below failed on main before the fix (positive control, 2 Dec), except chat-lands, which is a
regression guard that passes on main and must keep passing.

- [ ] G1: A16 testing arrows back to their grey (#36363C), still centred 12 px from each label
  CHECK: node reports/site-fixes-2026-12-02/check-haven.mjs A16
  EXPECT: A16_OK
  EVIDENCE: pending

- [ ] G2: A17 Confidante gap 40 px shorter from 1160 up (281 to 241), section 40 px shorter so the cut is not moved below the image; tablet 96 and phone 64 unchanged
  CHECK: node reports/site-fixes-2026-12-02/check-haven.mjs A17
  EXPECT: A17_OK
  EVIDENCE: pending

- [ ] G3: A21 chips rest a shade darker and turn Neutral/100 text with a Neutral/100 outline on hover, so hover reads lighter
  CHECK: node reports/site-fixes-2026-12-02/check-haven.mjs A21
  EXPECT: A21_OK
  EVIDENCE: pending

- [ ] G4: A18 quiz phone moves exactly with the page at 1440 and 1024 (within 2% of page speed at every step), no hold and no fast exit
  CHECK: node reports/site-fixes-2026-12-02/check-haven.mjs A18
  EXPECT: A18_OK
  EVIDENCE: pending

- [ ] G5: A19 nothing on Haven rises faster than the page scrolls (no tracked element over 1.15 times page speed, whole page at 1440)
  CHECK: node reports/site-fixes-2026-12-02/check-haven.mjs A19
  EXPECT: A19_OK
  EVIDENCE: pending

- [ ] G6: A20 no dead scroll in the chat section at 1440, 1024 and 390: every 20 px of scroll moves something in it by at least 4 px
  CHECK: node reports/site-fixes-2026-12-02/check-haven.mjs A20
  EXPECT: A20_OK
  EVIDENCE: pending

- [ ] G7: chat phone still turns to face the reader and lands beside the paragraph after the A20 change (regression guard)
  CHECK: node reports/site-fixes-2026-12-02/check-haven.mjs chat-lands
  EXPECT: chat-lands_OK
  EVIDENCE: pending

- [ ] G8: his yes on the preview for the static round (A16, A17, A21), then merged to main and the pages.dev link sent
  EVIDENCE: pending

- [ ] G9: his yes on the preview for the motion round (A18, A19, A20), then merged to main and the pages.dev link sent
  EVIDENCE: pending
