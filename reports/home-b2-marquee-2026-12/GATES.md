# Gates: Branch 2 Selected works, marquee

OWNS: site/dev/home-b-marquee/**, scripts/check-home-b-marquee.mjs, docs/motion/home-b-marquee/**, reports/home-b2-marquee-2026-12/**

Scope: the SELECTED WORKS band (.wk__band in .wk-b2) on Branch 2's Home scrolls sideways as an endless
marquee, with a tuner for speed and spacing (direction too; pause on hover only if it earns its place).
Only the band. Built as a proposal copy in site/dev/home-b-marquee/ (the site gate holds site/ until his yes),
the parallax kept visible, on branch claude/home-b2-marquee with a draft PR against claude/home-branch-2.

Running list of what he asked for, his words: "make the selected works be like a marquee"; "a new session do
the marquee thing"; "create custom settings so I can play with the speed"; "maybe like spacing between like
horizontal elements or something"; /unlazy.

- [x] G1: One loop and no outside code: marquee.js has no requestAnimationFrame and no setInterval, moves the
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio; path=9bd20a8f7ef4/16 entries; EXPECT=matched; output-sha256=108546f276abef51975f9bead055e7a4a3f7a38caf286fc0c757077b19f5a4fb; output-bytes=12
  band from gsap.ticker, the page loads no script from a CDN and no second scroll library, and nothing in
  site/dev/home-b-parallax/ changed against origin/claude/home-b2-parallax.
  CHECK: node scripts/check-home-b-marquee.mjs plumbing
  EXPECT: PLUMBING_OK

- [x] G2: No seam: at 1440, 768 and 390 every item of each copy sits exactly one period after the same item in
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio; path=9bd20a8f7ef4/16 entries; EXPECT=matched; output-sha256=089861b34b3472796173341cbcda378c3b7db29ef9a2f31acaf1de3a074afb4c; output-bytes=8
  the copy before (within 0.05 px) with the seam gap equal to the inner gap; the band one period apart looks
  the same (under 0.5 percent of cells differ at quarter size, where sub pixel text smoothing washes out) while
  half a period apart it differs (positive control); and over
  two seconds of real frames the band never steps backwards and no step strays more than 50 percent from the
  speed times that frame's time.
  CHECK: node scripts/check-home-b-marquee.mjs seam
  EXPECT: SEAM_OK

- [x] G3: The band always fills the screen edge to edge while it moves, with no sideways page scroll and no
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio; path=9bd20a8f7ef4/16 entries; EXPECT=matched; output-sha256=fe2878f42b488969f025d83e306b666933db7fff55afcb6a86f5756fc1836bd4; output-bytes=10
  change to the band's height, at 390, 768, 1024, 1440 and 1920 and after resizing from 1440 to 390 and back.
  CHECK: node scripts/check-home-b-marquee.mjs widths
  EXPECT: WIDTHS_OK

- [x] G4: Speed and direction do what the tuner says: measured travel at 1440 matches the speed setting within
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio; path=9bd20a8f7ef4/16 entries; EXPECT=matched; output-sha256=93e662958fc208f010989a5f2205c95d9868912d9d0a9789ae6b2a7f6bebfed5; output-bytes=9
  5 percent at two speeds, 390 runs at the speed scaled by the type size (40 over 96), right reverses it, and
  off stops it.
  CHECK: node scripts/check-home-b-marquee.mjs speed
  EXPECT: SPEED_OK

- [x] G5: Spacing: the start value gives today's 65 px gap at 1440 and 24 px at 390, the spacing slider at 130
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio; path=9bd20a8f7ef4/16 entries; EXPECT=matched; output-sha256=62cddfe1669be42c5177ddc84d2c42a0f80cab257eef5af1156c90fce9380c3e; output-bytes=11
  doubles both and the seam gap with them, the copies still fit to 0.05 px and look the same one period
  apart, and the first frame of the marquee puts every word
  and asterisk where today's Branch 2 page (/) has them (within 1 px).
  CHECK: node scripts/check-home-b-marquee.mjs spacing
  EXPECT: SPACING_OK

- [x] G6: Reduced motion: the band does not move over two seconds, its words and asterisks sit where today's
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio; path=9bd20a8f7ef4/16 entries; EXPECT=matched; output-sha256=1f3824f88ef3dd2075e208db66e0aa7aa4f6bbc79c72e63e559328a63274d2fa; output-bytes=11
  Branch 2 page (/) has them, and the spacing control still applies.
  CHECK: node scripts/check-home-b-marquee.mjs reduced
  EXPECT: REDUCED_OK

- [x] G7: The tuner: every key in the panel group is a key of MARQUEE in marquee.js, Copy values names each
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio; path=9bd20a8f7ef4/16 entries; EXPECT=matched; output-sha256=b80d5388d4b60db5604582e3d10f67288d0864e4a0ed14e97fa93f042afe8d6d; output-bytes=9
  one, and a changed speed comes back after a reload.
  CHECK: node scripts/check-home-b-marquee.mjs tuner
  EXPECT: TUNER_OK

- [x] G8: No layout shift and no console errors on the proposal page at three widths while scrolling past the
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio; path=9bd20a8f7ef4/16 entries; EXPECT=matched; output-sha256=d58ce06c5a35e4660452a1658768a7aefd2a606cd860251fec1f3d126d3ce673; output-bytes=9
  band, and nothing under site/ outside site/dev changed against origin/claude/home-branch-2.
  CHECK: node scripts/check-home-b-marquee.mjs clean
  EXPECT: CLEAN_OK

- [x] G9: The tuner page passes the tool-defaults checker (the save finding counts only when a reload proves a
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio; path=9bd20a8f7ef4/16 entries; EXPECT=matched; output-sha256=5ba4ba71b7e87e148cd2fe5472965fda02c93cc2a94daf6277ef846b8305d5d1; output-bytes=13
  changed value comes back, as for the parallax).
  CHECK: node scripts/check-home-b-marquee.mjs toolcheck
  EXPECT: TOOLCHECK_OK

- [x] G10: live-capture on the served proposal page prints LIVE_CAPTURE_CLEAN.
  CHECK: node scripts/check-home-b-marquee.mjs capture
  EXPECT: CAPTURE_OK
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio; path=9bd20a8f7ef4/16 entries; EXPECT=matched; output-sha256=1ca79eb0682703e46c281f0bb78d0491d6bab385e2ed44fcd6de4946810bcf75; output-bytes=11

- [x] G11: The motion review loop passes: the last round of review_log.md has a fresh eyes entry and no open P0.
  CHECK: node scripts/motion-check.mjs log docs/motion/home-b-marquee/review_log.md
  EXPECT: has no open P0 and a fresh eyes entry
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio; path=9bd20a8f7ef4/16 entries; EXPECT=matched; output-sha256=0bc6b2a41472fdb42d50c5d7ac60745835010d52a267ea74d5266b87f30797f9; output-bytes=94

- [x] G12: A review preview of the proposal page is published at 390, 768 and 1440 with a short recording,
  link given to him.
  EVIDENCE: https://claude.ai/artifact/HDerjtbVEosZryceSeXyWZ, version 1, published 5 Dec. Opened locally before publish at 390, 768 and 1440 (marquee running, edit panel and its stylesheet loaded) and Recording (both clips play), no failed requests or page errors.

- [x] G13: The branch claude/home-b2-marquee is pushed and a draft PR against claude/home-branch-2 is open.
  EVIDENCE: branch claude/home-b2-marquee pushed; draft PR https://github.com/ritacompany/portfolio/pull/98 against claude/home-branch-2.

- [ ] G14: He has felt it on the preview and sent values back or said it feels right (motion rules,
  interactive pieces). Stays open until he answers.
  EVIDENCE: pending
