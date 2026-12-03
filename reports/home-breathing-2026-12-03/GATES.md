# Gates: Home, room between CHDWCK and the work, a "Selected works" title, Swipe reviews (3 Dec)

OWNS: reports/home-breathing-2026-12-03/**, reports/swipe-review-2026-12-03/**, site/dev/home-breathing/**, site/css/home.css (works section only), site/index.html (works title only)

His ask, 3 Dec, in order:
1. More space between CHDWCK (and the text above) and the work section, so the two are never on screen together; "it's way too close... I need more space for it to breathe."
2. A "Selected works" title, centred, in a header style he used before.
3. Something happens to CHDWCK and the text above as you scroll down: to be figured out later. Not built in this round.
4. A review of Swipe for coding strategies the site can use (his example: text wrapping the right way).
5. A review of Swipe for ideas for the transition in 3.
New sessions could not be started from this one (platform limit), so 4 and 5 run as background agents in this session.

Needs the dev server: PORT=4318 node scripts/serve.mjs

- [x] G1: On the proposal page, at 1440x900, 1440x778, 1280x800, 1024x768 and 768x1024, no scroll position shows any part of CHDWCK and any part of the work section (title or cards) at once.
  CHECK: node reports/home-breathing-2026-12-03/check.mjs apart /
  EXPECT: APART PASS
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio; path=a55835112b1a/16 entries; EXPECT=matched; output-sha256=d91845cd6054ae2b1c894b18ee393effc32cc12bb8029383ef897b1437bd4a1f; output-bytes=419

- [x] G2: Positive control: the live Home today fails the same test (they share the screen).
  CHECK: node reports/home-breathing-2026-12-03/check.mjs together /dev/home-breathing-control/
  EXPECT: TOGETHER CONFIRMED
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio; path=a55835112b1a/16 entries; EXPECT=matched; output-sha256=65b226d9b667503b4e3eda2705f5f917e9cfc408a09b8dc02f3905c9c9e8e145; output-bytes=433

- [x] G3: The proposal shows a visible, centred "Selected works" title above the cards (centre within 1 px of the page centre) in his Heading/64 style from his earlier desktop master (6109:21845 history), at 768 and up; the phone keeps its existing title.
  CHECK: node reports/home-breathing-2026-12-03/check.mjs title /
  EXPECT: TITLE PASS
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio; path=a55835112b1a/16 entries; EXPECT=matched; output-sha256=c9fd08a7cf2f6f1010b57b6ce5d1f18a04e0d73a28b034344e4af16b4bdba8c3; output-bytes=203

- [x] G4: No sideways scroll and no overlapping text on the proposal at 390, 768, 1024 and 1440.
  CHECK: node reports/home-breathing-2026-12-03/check.mjs fit /
  EXPECT: FIT PASS
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio; path=a55835112b1a/16 entries; EXPECT=matched; output-sha256=137ba1b85e7ba40cd3afee6e182b9ffa6200dc1b041022b26ab88c32235ce089; output-bytes=9

- [x] G5: The shipped Home is unchanged until his yes (site/index.html and site/css/home.css match main on this branch).
  CHECK: node reports/home-breathing-2026-12-03/check.mjs untouched
  EXPECT: UNTOUCHED PASS
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio; path=a55835112b1a/16 entries; EXPECT=matched; output-sha256=6f2fcea776f7f64c80f6d252c49cff24bc3b9fcb78f319f33b5b039bf105d966; output-bytes=15

- [x] G6: Swipe coding strategies list written: every row names its Swipe source file, whether the site already uses it, where it helps, effort and a recommendation, with a top 5.
  CHECK: node reports/home-breathing-2026-12-03/check.mjs strategies
  EXPECT: STRATEGIES PASS
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio; path=a55835112b1a/16 entries; EXPECT=matched; output-sha256=697068599415c2c55a19c98cb94970db8c37f7ff326d690714cdf87b4a72454f; output-bytes=24

- [x] G7: Swipe transition review written: relevant items with their Swipe source, three structurally different directions and a pick.
  CHECK: node reports/home-breathing-2026-12-03/check.mjs transition
  EXPECT: TRANSITION PASS
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio; path=a55835112b1a/16 entries; EXPECT=matched; output-sha256=d840f9cfb3cad4ceae69ed7fcf9e1fe0a203882fbc4aca39238716940821e11e; output-bytes=16

- [x] G8: Every Swipe source path cited in both reports exists in the Swipe repo (no invented sources).
  CHECK: node reports/home-breathing-2026-12-03/check.mjs sources
  EXPECT: SOURCES PASS
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio; path=a55835112b1a/16 entries; EXPECT=matched; output-sha256=31eb16b64f083bcdd25d0c54d1b310f5dd7695bcd4fe5f66a911439d8521637c; output-bytes=38

- [ ] G9: He has the proposal link and both reports in the chat, and the scroll moment (3) is recorded as open, not built.
  EVIDENCE: scroll moment open: three directions in reports/swipe-review-2026-12-03/TRANSITION.md, nothing built. Proposal https://claude-home-hero-breathing.chadwick-portfolio.pages.dev/dev/home-breathing/ (200, 3 Dec). Sent to him 3 Dec; his read: pending

- [x] G10: On the built Home, at five desktop and tablet sizes, no scroll position (every 4 px) shows CHDWCK while the title is on screen; reduced motion leaves the hero unmoved and the title static.
  CHECK: node reports/home-breathing-2026-12-03/check.mjs sweep /
  EXPECT: SWEEP PASS
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio; path=f61872629153/16 entries; EXPECT=matched; output-sha256=64e52d71ad7422fe955fd713fdef2054ad08106038f79b76be98bb9783b210f1; output-bytes=11

- [ ] G11: His yes on the preview link, then merged to main and the pages.dev link sent.
  EVIDENCE: pending
