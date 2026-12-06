# Gates: final-framework audit (wave 1)

OWNS: reports/final-framework-2026-11-28/**, site/dev/final-framework/**

Scope: an audit of the framework piece that reports only; no edits under site/ outside site/dev/final-framework/.
Copied from `reports/final-pass-2026-11-28/gates/leaf-framework.md` on `claude/final-pass-lead`; G5 to G8 added for
this piece. Evidence recorded 28 to 29 Nov on branch `claude/final-framework` from main `06fbb24`, Chromium from the
preinstalled Playwright 1.63.0, server `PORT=4403 node scripts/serve.mjs site`.

- [x] G1: FINDINGS.md in reports/final-framework-2026-11-28/ lists every finding with page, width, element, what is wrong, what it should be and its source (Figma node id or written rule); each finding has a before picture
  EVIDENCE: FINDINGS.md, F1 to F12. Each names page, width, element, the difference, what it should be and its source (frame node ids from 6464:58063 and 6340:30057, the 21 Nov tablet rule, the 18 Nov taste rule, the 20 Nov approved ending). Before pictures in img/ for F1 to F10 and F12; F11 is a repo pointer finding with no picture to take.

- [x] G2: the four standing checks still pass on the branch
  CHECK: node scripts/check-site.mjs
  EXPECT: site check OK
  EVIDENCE: 29 Nov: `npm run check` site check OK (23 pages: 21 plus the two proposal pages); `node scripts/check-images.mjs all` IMAGES_OK 221; `node scripts/verify-responsive.mjs health all` RESPONSIVE_HEALTH_OK 20 page widths; `node scripts/verify-hover-still.mjs site` HOVER_STILL_OK 50 hovers.

- [x] G3: nothing under site/ changed outside site/dev/
  CHECK: node reports/final-framework-2026-11-28/scripts/site-untouched.mjs
  EXPECT: SITE_UNTOUCHED
  EVIDENCE: SITE_UNTOUCHED, run on the pushed branch against origin/main, 29 Nov.

- [x] G4: branch claude/final-framework pushed with a draft PR into main and the lead told with send_message
  EVIDENCE: pushed to origin claude/final-framework; draft PR #64 into main; no PR subscription; lead told with send_message on 29 Nov.

- [x] G5: the two known items each have a cause, his frame, before and after pictures and a recommendation
  EVIDENCE: F1 (cause: text ranges ignore text-box-trim; frame 6464:63177; img/test-stats-*; the check patch passes on main with RESPONSIVE_OVERLAP_OK 20 page widths and fails on a positive control that pulls the numeral 6 px into the label). F2 (cause: under 1 px renderer difference, 448.92 against 448; frame 6464:61867; img/rescheduling-1440-before-mac-sim.png reproduces his 21 Nov break, -after-mac-sim.png holds the frame's break).

- [x] G6: every proposal changes only what its finding says, at every width
  EVIDENCE: scripts/breaks.cjs, main against /dev/final-framework/fixes/ at 390, 768, 834, 1024, 1150, 1200, 1366, 1440: 390 the twelve F8 blocks only, same line counts, no height change; 768 the two F9 blocks; 834 one F9 block; 1024 and 1150 the F9 paragraph; 1200, 1366 and 1440 the F6 headline and the F7 Linear body, Competitive analysis height the only section change. F2 page: no line moves in the block at any of those widths. F12 page (29 Nov): changes only 390 (39 blocks rebreak, page +109 px), nothing at 768 to 1440; on the combined page no block ends on one word at 390 or 768, every element starts at x 24, none passes x 366, no sideways scroll.

- [x] G7: fit and overlap counts not raised by this branch
  EVIDENCE: 29 Nov on the branch: `verify-responsive.mjs fit all` 20 problems, `overlap all` 15 problems, the same as main 06fbb24 (the Start of week side cards and F1).

- [x] G8: Figma read only, within the View seat limit
  EVIDENCE: one Figma session, ten read calls (use_figma scripts read only, get_screenshot, get_metadata), no write call, no limit hit.
