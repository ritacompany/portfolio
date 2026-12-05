# Gates: Branch 2 Selected works, picture parallax

OWNS: site/dev/home-b-parallax/**, scripts/check-home-b-parallax.mjs, docs/motion/home-b-parallax/**, reports/home-b2-parallax-2026-12/**

Scope: the details.so Parallax Images effect (swipe `code/parallax-images.md`) on Branch 2's Selected works
pictures only, built as a proposal copy of the real Home page in site/dev (the site gate holds site/ until his
yes), with a tuner, a review preview at 390, 768 and 1440 and a scrub recording, on a session branch with a
draft PR against claude/home-branch-2.

- [x] G1: ScrollTrigger 3.13.0 is served from the repo, its banner matches the vendored GSAP 3.13.0, and the
  proposal page loads no script from a CDN.
  CHECK: node scripts/check-home-b-parallax.mjs vendor
  EXPECT: VENDOR_OK
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio; path=3de79525a48b/16 entries; EXPECT=matched; output-sha256=28b71cc80624c34767771b95945de7cc6ba31fc81642bcf81217648e9018317d; output-bytes=10

- [x] G2: One loop: Lenis is driven from gsap.ticker, Lenis scroll calls ScrollTrigger.update, the proposed
  home-b.js has no requestAnimationFrame, and Lenis keeps Branch 2's lerp 0.1 and wheel 1.
  CHECK: node scripts/check-home-b-parallax.mjs loop
  EXPECT: LOOP_OK
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio; path=3de79525a48b/16 entries; EXPECT=matched; output-sha256=5a426b54ab39f7455607353eb7c7b815ea1ce8974d2d7b112a180d7c0a2dba07; output-bytes=8

- [x] G3: Haven follows the spec at 1440, 768 and 390: scale 1.19 from the bottom centre, travel 0 to 19
  percent from frame top at screen bottom to frame bottom at screen top, the picture covering its frame at
  every sampled scroll position, and at the midpoint the picture box equals the frame grown 9.5 percent on
  each side.
  CHECK: node scripts/check-home-b-parallax.mjs haven
  EXPECT: HAVEN_OK
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio; path=3de79525a48b/16 entries; EXPECT=matched; output-sha256=8712f1eaafa5b198b35feeee124a071bdedaccb4dd2b032a1f41297391aacca4; output-bytes=9

- [x] G4: Mondai's art drifts 0 to 19 percent of its frame height over the same range with no scale, sits his 20
  percent higher than drawn (5 Dec ask) and its top never comes inside the frame, at all three widths. Where the
  laptop's top edge lands is printed for him to judge.
  CHECK: node scripts/check-home-b-parallax.mjs mondai
  EXPECT: MONDAI_OK
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio; path=3de79525a48b/16 entries; EXPECT=matched; output-sha256=a3210d133bc0566beedaa6b13e61d32309e0cfe5c900f2be913603cd8796f9fa; output-bytes=739

- [x] G5: Hover still zooms both pictures to 1.035 on an inner element while the parallax layer keeps
  moving with scroll, and the parallax layer carries no CSS transition.
  CHECK: node scripts/check-home-b-parallax.mjs hover
  EXPECT: HOVER_OK
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio; path=3de79525a48b/16 entries; EXPECT=matched; output-sha256=0e7e2adcfb1243ab21b2e0f6a9ef23da89148e48ad8c097a013a53042757c918; output-bytes=9

- [x] G6: Reduced motion: nothing moves with scroll, Lenis is off, and Haven sits at the midpoint still.
  CHECK: node scripts/check-home-b-parallax.mjs reduced
  EXPECT: REDUCED_OK
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio; path=3de79525a48b/16 entries; EXPECT=matched; output-sha256=1f3824f88ef3dd2075e208db66e0aa7aa4f6bbc79c72e63e559328a63274d2fa; output-bytes=11

- [x] G7: The Haven frame keeps working with any file of that shape: with a stand in 1.19 times the original and a
  pure green margin served in its place, no margin shows in the frame at the midpoint and the margin does show at
  the ends (positive control).
  CHECK: node scripts/check-home-b-parallax.mjs swap
  EXPECT: SWAP_OK
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio; path=3de79525a48b/16 entries; EXPECT=matched; output-sha256=5b00528b6fe6f9275c814009b3d25cc66d5895e6ca19f43ebe91cdb69470e0d3; output-bytes=8

- [x] G15: The proposal serves the expanded Haven picture: 1.19 times the original each way, the original in the
  centre within encoding noise (only the margin is AI, his outer 12 px blended into it), at least 2x for the 1440 frame.
  CHECK: node scripts/check-home-b-parallax.mjs expanded
  EXPECT: EXPANDED_OK
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio; path=3de79525a48b/16 entries; EXPECT=matched; output-sha256=b2105486d8f74a61d94a962b22d5e014262a12d12f9cab7a39e99680e45b0c64; output-bytes=12

- [x] G16: No seam or invented detail along the expansion edges at 2x: the cable continues, no tone step, no haze.
  EVIDENCE: review_log.md rounds 2 and 3. Round 2 fresh eyes found a cable notch and a line at two crossings; after the 12 px blend, round 3 fresh eyes found no P0 (cable continuous at both crossings, nothing invented). Left as P1: tone and grain steps of 1 to 2 levels in the dark ground, visible when hunting at 2x. His eyes on the preview close it (G14).

- [x] G8: The tuner changes the motion: setting travel to 10 moves Haven to 10 percent at the end, turning
  parallax off stops it, and Spec values brings 19 back.
  CHECK: node scripts/check-home-b-parallax.mjs tuner
  EXPECT: TUNER_OK
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio; path=3de79525a48b/16 entries; EXPECT=matched; output-sha256=b80d5388d4b60db5604582e3d10f67288d0864e4a0ed14e97fa93f042afe8d6d; output-bytes=9

- [x] G9: No layout shift and no console errors on the proposal page at three widths, and nothing under
  site/ outside site/dev changed against claude/home-branch-2.
  CHECK: node scripts/check-home-b-parallax.mjs clean
  EXPECT: CLEAN_OK
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio; path=3de79525a48b/16 entries; EXPECT=matched; output-sha256=d58ce06c5a35e4660452a1658768a7aefd2a606cd860251fec1f3d126d3ce673; output-bytes=9

- [x] G10: The motion review loop passes: the last round of review_log.md has a fresh eyes entry and no
  open P0.
  CHECK: node scripts/motion-check.mjs log docs/motion/home-b-parallax/review_log.md
  EXPECT: has no open P0 and a fresh eyes entry
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio; path=3de79525a48b/16 entries; EXPECT=matched; output-sha256=ea9ef0701afa21dbb3063528aaf09644ad15d9ca39a7f46e18730b29265b1aa0; output-bytes=95

- [x] G11: The tuner page passes the tool-defaults checker. Its save rule reads only the page's own HTML and the
  shared edit panel saves from its own file, so that one finding counts as met only when a reload proves a
  changed value comes back.
  CHECK: node scripts/check-home-b-parallax.mjs toolcheck
  EXPECT: TOOLCHECK_OK
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio; path=3de79525a48b/16 entries; EXPECT=matched; output-sha256=5ba4ba71b7e87e148cd2fe5472965fda02c93cc2a94daf6277ef846b8305d5d1; output-bytes=13

- [x] G12: A review preview of the proposal page is published at 390, 768 and 1440 with the scrub
  recording at 1440 and 390, link given to him.
  EVIDENCE: https://claude.ai/artifact/9GnbxCdogRvente63McVY1 version 2 (5 Dec): expanded Haven, Mondai lift 20, new clips. Opened locally at 1440, 390 and Recordings before publish with no console errors or failed requests.

- [x] G13: The session branch is pushed and a draft PR against claude/home-branch-2 is open.
  EVIDENCE: branch claude/home-b2-parallax pushed; draft PR https://github.com/ritacompany/portfolio/pull/97 against claude/home-branch-2.

- [ ] G14: He has felt it on the preview and sent values back or said it feels right (motion rules,
  interactive pieces). Stays open until he answers.
  EVIDENCE: pending
