# Gates: final-motion audit (wave 1)

Copied from `reports/final-pass-2026-11-28/gates/leaf-motion.md` on the lead branch; G5 to G8 added for this piece.

OWNS: reports/final-motion-2026-11-28/**, docs/motion/final-pass/**, site/dev/final-motion/**

Scope: an audit of the motion piece that reports only; no edits under site/ outside site/dev/final-motion/.

- [x] G1: FINDINGS.md in reports/final-motion-2026-11-28/ lists every finding with page, width, element, what is wrong, what it should be and its source (Figma node id or written rule); each finding has a before picture
  CHECK: node reports/final-motion-2026-11-28/tools/findings-check.mjs
  EXPECT: FINDINGS_OK 7 findings
  EVIDENCE: FINDINGS.md, findings 1 to 7, each with page, width, element, wrong, should be and a quoted source. Pictures in img/ for 1, 2, 3 and 5. Findings 4 and 6 are timing and code with no visible still (said in each); 7 is tooling, not the site.

- [x] G2: the four standing checks still pass on the branch
  CHECK: node scripts/check-site.mjs
  EXPECT: site check OK
  EVIDENCE: site check OK (23 pages: the tuner and its Haven copy added), IMAGES_OK 221, RESPONSIVE_HEALTH_OK 20, HOVER_STILL_OK 50 (checks.txt, rerun after the tuner fix). Fit 20 and overlap 15, same framework items as main.

- [x] G3: nothing under site/ changed outside site/dev/
  CHECK: node reports/final-motion-2026-11-28/tools/site-untouched.mjs
  EXPECT: SITE_UNTOUCHED
  EVIDENCE: SITE_UNTOUCHED, run before commit with untracked files included.

- [x] G4: branch claude/final-motion pushed with a draft PR into main and the lead told with send_message
  EVIDENCE: draft PR #63 into main; lead messaged with send_message after this commit; PR activity unsubscribed.

- [x] G5: the Haven phone flow measured on 390 by 844 at a steady scroll, with a proposed trigger and before and after captures
  CHECK: node reports/final-motion-2026-11-28/tools/findings-check.mjs
  EXPECT: FINDINGS_OK
  EVIDENCE: tools/flow-timing.mjs at 150, 250, 400 and 800 px a second; finding 1 table; img/flow-phone-before-150.png, after-150, before-400, after-400.

- [x] G6: one table of every entrance per page with duration, ease, delay and stagger, differences flagged
  EVIDENCE: FINDINGS.md, table 1 (17 rows); differences without a reason are findings 2, 4 and 5.

- [x] G7: review loop: captures at 1440, 768 and 390 with motion and reduced motion, own P0 to P2 list, a Sonnet fresh eyes pass on images and rules only, logged
  CHECK: node scripts/motion-check.mjs log docs/motion/final-pass/review_log.md
  EXPECT: round 1 has no open P0 and a fresh eyes entry
  EVIDENCE: PASS, round 1 has no open P0 and a fresh eyes entry. Fresh eyes P0 claims checked on the real clock and rejected with pictures (review_log.md).

- [ ] G8: (manual) he has felt the phone flow trigger on the tuner (site/dev/final-motion/flow-timing/) and sent values or said it feels right
  EVIDENCE: open until he answers (motion rules, interactive pieces). Tuner built on the shared edit panel; the harness tool-check reports one item, "nothing that saves" the controls, which is the edit panel's own localStorage save that the checker cannot see; checked by hand at 1440 and 390, both phones play and report their start.
