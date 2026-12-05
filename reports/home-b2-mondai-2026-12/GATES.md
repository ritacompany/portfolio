# Gates: Branch 2 Selected works, Mondai drift versions

OWNS: site/dev/home-b-mondai/**, scripts/check-home-b-mondai.mjs, docs/motion/home-b-mondai/**, reports/home-b2-mondai-2026-12/**

Scope: versions of the Mondai laptop and chair drift on Branch 2's Selected works, built as a proposal copy in
site/dev/home-b-mondai/ with the marquee taken out, on branch claude/home-b2-marquee (draft PR #98).

His asks, 5 Dec, his words: "the chair and the laptop ... moves down too much or something feels weird";
"give me versions"; "one where it's actually like overlapping ... the top of the UI like a laptop and the chair
... was like underneath the top of the image a little bit ... so like it moved into place but ... it wouldn't go as
low"; "make the chair ... slightly bigger"; "get rid of the rotating banner for now"; "was this the only effect
... was there also some kind of other parallax effect"; /unlazy.

- [x] G1: No marquee: the versions page loads no marquee file and its band sits exactly where today's Branch 2
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio; path=8360b2526e3d/16 entries; EXPECT=matched; output-sha256=8cf3f90b09b60edf22781590deb01c75eeedb1c4a366579128f6de5bcb4cc0ab; output-bytes=13
  page (/) has it and does not move.
  CHECK: node scripts/check-home-b-mondai.mjs nomarquee
  EXPECT: NOMARQUEE_OK

- [x] G2: Versions A, B and C at 1440, 768 and 390: the laptop's top starts above the frame's top (tucked
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio; path=8360b2526e3d/16 entries; EXPECT=matched; output-sha256=744eae70ee7f1a800b3220afd0c439e0405a7cce019a046c6a416e00bc9a1265; output-bytes=12
  under it), never sits lower than 4.5 percent of the frame's height below where it is drawn, A and B end
  exactly as drawn (B from mid screen on, held), C ends 4 percent lower, and today's proposal still drifts 19
  percent (positive control for the "not as low" measure).
  CHECK: node scripts/check-home-b-mondai.mjs versions
  EXPECT: VERSIONS_OK

- [x] G3: Bigger: at the versions' start size the laptop is 1.08 times today's width at three widths, grown
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio; path=8360b2526e3d/16 entries; EXPECT=matched; output-sha256=8b8bca900b63d8fc0538301590db1b3ba619cf2031570c91183fbf3deb4332c0; output-bytes=8
  from its top edge (the top lands on the drawn line), and the chair's foot is always cut by the frame's bottom.
  CHECK: node scripts/check-home-b-mondai.mjs size
  EXPECT: SIZE_OK

- [x] G4: Haven keeps the parallax spec when its switch is on (19 percent at the end) and holds still at its
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio; path=8360b2526e3d/16 entries; EXPECT=matched; output-sha256=8712f1eaafa5b198b35feeee124a071bdedaccb4dd2b032a1f41297391aacca4; output-bytes=9
  midpoint when off.
  CHECK: node scripts/check-home-b-mondai.mjs haven
  EXPECT: HAVEN_OK

- [x] G5: The tuner: picking a version loads its values, every key maps to MONDAI or PARALLAX in home-b.js,
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio; path=8360b2526e3d/16 entries; EXPECT=matched; output-sha256=b80d5388d4b60db5604582e3d10f67288d0864e4a0ed14e97fa93f042afe8d6d; output-bytes=9
  Copy values names each, and a changed value comes back after a reload.
  CHECK: node scripts/check-home-b-mondai.mjs tuner
  EXPECT: TUNER_OK

- [x] G6: Reduced motion: nothing moves and Mondai sits as drawn at the version size.
  CHECK: node scripts/check-home-b-mondai.mjs reduced
  EXPECT: REDUCED_OK
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio; path=8360b2526e3d/16 entries; EXPECT=matched; output-sha256=1f3824f88ef3dd2075e208db66e0aa7aa4f6bbc79c72e63e559328a63274d2fa; output-bytes=11

- [x] G7: No layout shift and no console errors at three widths, nothing under site/ outside site/dev changed
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio; path=8360b2526e3d/16 entries; EXPECT=matched; output-sha256=d58ce06c5a35e4660452a1658768a7aefd2a606cd860251fec1f3d126d3ce673; output-bytes=9
  against origin/claude/home-branch-2, and site/dev/home-b-parallax/ is untouched.
  CHECK: node scripts/check-home-b-mondai.mjs clean
  EXPECT: CLEAN_OK

- [x] G8: The page passes the tool-defaults checker (save finding only when a reload proves it).
  CHECK: node scripts/check-home-b-mondai.mjs toolcheck
  EXPECT: TOOLCHECK_OK
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio; path=8360b2526e3d/16 entries; EXPECT=matched; output-sha256=5ba4ba71b7e87e148cd2fe5472965fda02c93cc2a94daf6277ef846b8305d5d1; output-bytes=13

- [x] G9: live-capture on the served page finds no P0 except the drift's own travel on the motion runs (which
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio; path=8360b2526e3d/16 entries; EXPECT=matched; output-sha256=1ca79eb0682703e46c281f0bb78d0491d6bab385e2ed44fcd6de4946810bcf75; output-bytes=11
  the style guide declares and live-capture allows when declared), no layout shift, and the art never moves under
  reduced motion.
  CHECK: node scripts/check-home-b-mondai.mjs capture
  EXPECT: CAPTURE_OK

- [x] G10: The motion review loop passes with a fresh eyes entry and no open P0.
  CHECK: node scripts/motion-check.mjs log docs/motion/home-b-mondai/review_log.md
  EXPECT: has no open P0 and a fresh eyes entry
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio; path=8360b2526e3d/16 entries; EXPECT=matched; output-sha256=c5ec634edb9d2c651adc06b639ce9188edf70919aea5a557c3de9a05fe210808; output-bytes=93

- [x] G11: A review preview with the versions page at 390, 768 and 1440 and a recording of each version is
  published, link given to him, and the work is pushed to PR #98.
  EVIDENCE: https://claude.ai/artifact/LcbQkoShTzwBiUt5NGpLTc, version 1, published 5 Dec; opened locally first at 390, 768 and 1440 and Versions (side by side plus six clips play), no failed requests or page errors. Pushed to claude/home-b2-marquee, draft PR https://github.com/ritacompany/portfolio/pull/98.

- [ ] G12: He has picked a version or sent values back. Stays open until he answers.
  EVIDENCE: pending
