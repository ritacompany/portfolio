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

- [ ] G1: On the proposal page, at 1440x900, 1440x778, 1280x800, 1024x768 and 768x1024, no scroll position shows any part of CHDWCK and any part of the work section (title or cards) at once.
  CHECK: node reports/home-breathing-2026-12-03/check.mjs apart /dev/home-breathing/
  EXPECT: APART PASS
  EVIDENCE: pending

- [ ] G2: Positive control: the live Home today fails the same test (they share the screen).
  CHECK: node reports/home-breathing-2026-12-03/check.mjs together /
  EXPECT: TOGETHER CONFIRMED
  EVIDENCE: pending

- [ ] G3: The proposal shows a visible, centred "Selected works" title above the cards (centre within 1 px of the page centre) in his Heading/64 style from his earlier desktop master (6109:21845 history), at 768 and up; the phone keeps its existing title.
  CHECK: node reports/home-breathing-2026-12-03/check.mjs title /dev/home-breathing/
  EXPECT: TITLE PASS
  EVIDENCE: pending

- [ ] G4: No sideways scroll and no overlapping text on the proposal at 390, 768, 1024 and 1440.
  CHECK: node reports/home-breathing-2026-12-03/check.mjs fit /dev/home-breathing/
  EXPECT: FIT PASS
  EVIDENCE: pending

- [ ] G5: The shipped Home is unchanged until his yes (site/index.html and site/css/home.css match main on this branch).
  CHECK: node reports/home-breathing-2026-12-03/check.mjs untouched
  EXPECT: UNTOUCHED PASS
  EVIDENCE: pending

- [ ] G6: Swipe coding strategies list written: every row names its Swipe source file, whether the site already uses it, where it helps, effort and a recommendation, with a top 5.
  CHECK: node reports/home-breathing-2026-12-03/check.mjs strategies
  EXPECT: STRATEGIES PASS
  EVIDENCE: pending

- [ ] G7: Swipe transition review written: relevant items with their Swipe source, three structurally different directions and a pick.
  CHECK: node reports/home-breathing-2026-12-03/check.mjs transition
  EXPECT: TRANSITION PASS
  EVIDENCE: pending

- [ ] G8: Every Swipe source path cited in both reports exists in the Swipe repo (no invented sources).
  CHECK: node reports/home-breathing-2026-12-03/check.mjs sources
  EXPECT: SOURCES PASS
  EVIDENCE: pending

- [ ] G9: He has the proposal link and both reports in the chat, and the scroll moment (3) is recorded as open, not built.
  EVIDENCE: pending
