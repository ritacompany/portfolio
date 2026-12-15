# Gates: the new work section on the home page

OWNS: site/index.html, site/css/work-grid.css, site/js/work-grid.js, site/js/work-devices.js, site/js/site-cursor.js, site/dev/work-section/**, site/vendor/three-0.170/**, site/assets/work/**, reports/work-section-2026-12-14/**

Scope (corrected 15 Dec, his yes: layout exactly the frame and the prototype's own screens, as fixed on main in PR 111): his finished "new work section" (prototypes/device-tilt/work-grid, his final values of 14 Dec) replaces the old works section on the home page: the WRK band and three cards (Framework with the 3D laptop, Design system coming soon on a plain square, Haven with the 3D phone), tuner code stripped, three.js and the models self hosted and loaded lazily, merged to main once the site checks pass. His yes to merge: 14 Dec.

- [x] G1: every local link and file on the site resolves
  CHECK: npm run check
  EXPECT: site check OK
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/reports/work-section-2026-12-14; path=ab0b817fb1c8/16 entries; EXPECT=matched; output-sha256=9ef54d0ddac6eec40abb224c77bc6d3c1a28979e71fb1566d758994f470d4dbf; output-bytes=67

- [x] G2: every picture is sharp on a 2x screen and not too heavy, on every page
  CHECK: node scripts/check-images.mjs all
  EXPECT: IMAGES_OK
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio; path=ab0b817fb1c8/16 entries; EXPECT=matched; output-sha256=69e8cffc5859c6fdea33b92cf4285047dd6eb7fc03bca64086f7bdefdbe79373; output-bytes=94

- [x] G3: no sideways scroll, failed request, console error or unrendered image on any page at 390 to 1366
  CHECK: node scripts/verify-responsive.mjs health all
  EXPECT: RESPONSIVE_HEALTH_OK
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio; path=ab0b817fb1c8/16 entries; EXPECT=matched; output-sha256=3b1dfe4adbc1d3f8a1bba687655975d9145612ba5cf9c220340f25a6e892a705; output-bytes=36

- [x] G4: at 1440 the home page section is the Figma frame (6640:27637, Work 6652:27802): WRK 164 in Neutral/050 with a 176 band, cards 480 by 507, headings, second lines, arrows 12 at the right, the Design system square 187.28 at the frame's place and tag rows within 2 px of the frame's positions at the starting values with no reset, space above 111.5 and below 136.5 (his call 14 Dec: exactly the frame), the device cards' hidden anchor squares 1.16 times and 23 lower, and the frame's colours; the section keeps id work and the three cards read Framework, Design system, LGBTQIA + teen app
  CHECK: node reports/work-section-2026-12-14/check.mjs figma
  EXPECT: figma check passed
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio; path=ab0b817fb1c8/16 entries; EXPECT=matched; output-sha256=295c327e99f5e2def87566fcb1bcb713956c09d9032241d1548f2a17a8862e35; output-bytes=251

- [x] G5: with WebGL the laptop draws in the Framework card and the phone in the Haven card (both canvases have drawn pixels; the laptop keeps the model's screen and the phone shows the Haven welcome screen, the prototype's own, his call 15 Dec), the Design system card keeps its plain square, each drawn bottom sits within 2 px of its square's bottom edge (his own height offset taken off), and no console error
  CHECK: node reports/work-section-2026-12-14/check.mjs devices
  EXPECT: devices check passed
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio; path=ab0b817fb1c8/16 entries; EXPECT=matched; output-sha256=93a7bb09e8c97718f8859c40f5939da84cc209e4f34375c2b2129d551de50e5b; output-bytes=134

- [x] G6: hover colour and device motion share one clock: entering and leaving the Haven and Framework cards, the card colour's progress and the device's hover progress stay within 8 percent at three moments in and out, and the run reaches 0 and 1
  CHECK: node reports/work-section-2026-12-14/check.mjs clock
  EXPECT: clock check passed
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio; path=ab0b817fb1c8/16 entries; EXPECT=matched; output-sha256=5f037923a15ef7330985c83c08bf6164f48e890e8dacff4618b51697566d36ae; output-bytes=373

- [x] G7: the site cursor pill names the hovered card going straight from card to card (View case study, Coming soon, View case study, in both directions), in site/js/site-cursor.js
  CHECK: node reports/work-section-2026-12-14/check.mjs cursor
  EXPECT: cursor check passed
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio; path=ab0b817fb1c8/16 entries; EXPECT=matched; output-sha256=9eafb30b9bce115fb4c43e2726c0dd9166f7e8ea2d5a7aaf5cfab1d68e5067c3; output-bytes=238

- [x] G8: three.js and the models are not requested while the section is far below the screen and are requested once it nears; without WebGL nothing is requested, the squares stay, the layout matches and there is no console error
  CHECK: node reports/work-section-2026-12-14/check.mjs lazy
  EXPECT: lazy check passed
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio; path=ab0b817fb1c8/16 entries; EXPECT=matched; output-sha256=090d30205aac16ab581543567abc8b2f367bbdc4c17ab0af43528b27582a57cf; output-bytes=517

- [x] G9: reduced motion: hovering a card moves no device (hover progress stays 0) and the devices still draw
  CHECK: node reports/work-section-2026-12-14/check.mjs reduced
  EXPECT: reduced check passed
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio; path=ab0b817fb1c8/16 entries; EXPECT=matched; output-sha256=0ec62276d59e3227d667c045189a9cf1464323fb5ad2204c4bcff2b3d23986aa; output-bytes=135

- [x] G10: touch: a tap on Framework goes to /mondai/framework/ and a tap on Haven to /haven/, no card takes the hover state, the Design system card is not a link
  CHECK: node reports/work-section-2026-12-14/check.mjs touch
  EXPECT: touch check passed
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio; path=ab0b817fb1c8/16 entries; EXPECT=matched; output-sha256=0fc4f0eb91a825268fa80ca4da1dc2ce513b698395ff5dee52e0db4615748e8f; output-bytes=150

- [x] G11: fully responsive like the prototype: from 320 to 2560 wide no sideways scroll, every card keeps heading, square and tags inside it and in order, a tag row never wraps, sizes follow the window
  CHECK: node reports/work-section-2026-12-14/check.mjs responsive
  EXPECT: responsive check passed
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio; path=ab0b817fb1c8/16 entries; EXPECT=matched; output-sha256=911e84ee0613d60813d12464979367ebcbbb5b8248260f28052ca03cf7e38f36; output-bytes=396

- [x] G12: tuner code is gone from the shipped files (no postMessage, localStorage, IndexedDB, upload, gaps reporting or drag to twist), his uploaded screen pictures are not shipped, and the old works markup is gone from the home page; its styles, script and pictures stay because site/dev/home-tablet and site/dev/cursor still use them
  CHECK: node reports/work-section-2026-12-14/check.mjs strip
  EXPECT: strip check passed
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio; path=ab0b817fb1c8/16 entries; EXPECT=matched; output-sha256=e27462fff484a190ffa48006fc94be185bbb7460ecb50f859e0ac57a1580c474; output-bytes=39

- [x] G13: screenshots at 390, 768 and 1440 (2x) and the real page at each width published for him as one review page
  EVIDENCE: manual, 15 Dec, after the frame correction: https://claude.ai/artifact/7v1YoCXNyrHvBXbZf7avhq (version 3), built with scripts/review-preview/build.mjs; a Screenshots button opens the section at 390 (780 by 2932), 768 (1536 by 1044) and 1440 (2880 by 1866), deviceScaleFactor 2; looked at 1440: frame square on Design system, laptop with its own screen, phone with the Haven welcome screen. The models load from the artifact's asset store (the host serves no .glb files); same sha256 as site/assets/work/.

- [ ] G14: the Site checks workflow passes on the PR, then the PR is squash merged to main
  EVIDENCE: pending
