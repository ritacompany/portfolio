# Gates: the works section in one tool

OWNS: prototypes/works-section/**, docs/motion/card-text/**, reports/work-section-2026-12-30/**

Scope: every line of reports/work-section-2026-12-30/CHECKLIST.md. Written before the build, 30 December. Each check prints its passing line only after every assertion holds.

- [x] G1: T1. With the tool's starting settings the mouse stays a dot over all three cards, whatever is played, and no label is ever drawn there
  CHECK: node checks/mouse-stays.cjs
  EXPECT: mouse stays passed
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/prototypes/works-section; path=8af66c1eaf3a/16 entries; EXPECT=matched; output-sha256=4f08171ae7f997ef8845ce62c0bccbbd98ad0e0f14e40c4902148a378fbf2f96; output-bytes=40
- [x] G2: T2, T3, T4. In every direction the words come in on all three cards when they turn white, under the arrow, start and settle within the time set, end as plain readable text and leave nothing behind
  CHECK: node checks/words.cjs
  EXPECT: words passed
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/prototypes/works-section; path=8af66c1eaf3a/16 entries; EXPECT=matched; output-sha256=936dfd1a1edf82c2aea956a2d34cb850b293dad31a14087ac426c524d8cb1916; output-bytes=32
- [x] G3: T6. Racing across the cards, turning back halfway and coming straight back end right in every direction and way of leaving, with no jump backwards in what is shown
  CHECK: node checks/interrupt.cjs
  EXPECT: interrupt passed
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/prototypes/works-section; path=8af66c1eaf3a/16 entries; EXPECT=matched; output-sha256=3b0cdce92d5596eeb18a8c159a8eaca7dee36bd3ed317ce9540a4a7546ae3a0f; output-bytes=59
- [x] G4: The card never moves: every other thing on it stays in exactly the same place with and without the words, in every direction, at four widths, and the words touch nothing else on the card
  CHECK: node checks/still.cjs
  EXPECT: still passed
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/prototypes/works-section; path=8af66c1eaf3a/16 entries; EXPECT=matched; output-sha256=97668ead7c949cbf9483c845a65e00149b7157e85b17591b234069b502e2ee10; output-bytes=35
- [x] G5: A screen reader gets the whole words once on every card, never the scrambled ones; with less motion set the words are there at once; on a touch screen they come in once in view
  CHECK: node checks/readers.cjs
  EXPECT: readers passed
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/prototypes/works-section; path=8af66c1eaf3a/16 entries; EXPECT=matched; output-sha256=89fc3ffddc334f652909829388035afc43ed1dd7fa70f32f178238ef8a8bc5d1; output-bytes=15
- [x] G6: T5. Every control of the card text changes what is on the card, at both ends of its range, with no script error
  CHECK: node checks/text-controls.cjs
  EXPECT: text controls passed
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/prototypes/works-section; path=8af66c1eaf3a/16 entries; EXPECT=matched; output-sha256=7354ab5bc93aa81d6e8c58c378f9b48cbba0c292aa924b8e3062768852be41ca; output-bytes=51
- [x] G7: C3. Every control of the mouse from the mouse tool is still here and does what it did
  CHECK: node checks/mouse-controls.cjs
  EXPECT: mouse controls passed
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/prototypes/works-section; path=8af66c1eaf3a/16 entries; EXPECT=matched; output-sha256=d43772eba3fb378e671b7bd88586941f05aeeae2513cfc2523e94b1530f78100; output-bytes=479
- [x] G8: C4. The turntable with Flick and its sliders do the same as in the works section tool, and every one is felt on the page
  CHECK: node checks/turning.cjs
  EXPECT: turning passed
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/prototypes/works-section; path=8af66c1eaf3a/16 entries; EXPECT=matched; output-sha256=400629238c11955009a18a94a1b913e0a8987d0a8e1bd676245422d56315e6a3; output-bytes=15
- [x] G9: C1, C2, C5. All parts run at once on the real page in full screen at true size; only the part in hand shows its controls; presets, undo, redo, compare, saving, reload, Send back and opening it again work
  CHECK: node checks/tool.cjs
  EXPECT: tool passed
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/prototypes/works-section; path=8af66c1eaf3a/16 entries; EXPECT=matched; output-sha256=64192e7108b09b242b53a305b65fc7f7943f8f88051ccfaa7d4e4449c3bed01a; output-bytes=12
- [x] G10: The way Chadwick works: side panel folded on an earlier visit, reloaded, full screen, wide window, their own saved settings from the old tools. Every tab shows the same as with the panel open
  CHECK: node checks/folded.cjs
  EXPECT: folded passed
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/prototypes/works-section; path=8af66c1eaf3a/16 entries; EXPECT=matched; output-sha256=b4c6ffdf60de67654f5d31281f30a454715fc7aed9ac22b15f9b041b7232edd5; output-bytes=31
- [x] G11: A mouse wheel and a trackpad, with today's scroll and with the new wheel scroll of claude/wheel-scroll: the objects spin, settle and keep turning, the words and the mouse stay right
  CHECK: node checks/wheel.cjs
  EXPECT: wheel passed
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/prototypes/works-section; path=8af66c1eaf3a/16 entries; EXPECT=matched; output-sha256=b328c7f4086fc850921e9924ca235072ae1d298e7872cc83049b99688ce0908e; output-bytes=13
- [x] G12: The shipped cursor and today's cards are exact where nothing is changed
  CHECK: node ../mouse-tool/checks/same-as-site.cjs
  EXPECT: same as the site passed
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/prototypes/works-section; path=8af66c1eaf3a/16 entries; EXPECT=matched; output-sha256=677481ffe55256388e4255ab195b0c0f84449fad29cf9b74cc8a6bc382aab3cb; output-bytes=55
- [x] G13: The tool meets the standing defaults for a tool (five widths, folding sides, saving, plain words)
  CHECK: node checks/tool-check.mjs page/index.html
  EXPECT: tool-check passed
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/prototypes/works-section; path=8af66c1eaf3a/16 entries; EXPECT=matched; output-sha256=0c31bb9940f36541e9c951e333a1318b0e11bc2058a8675401b7163a9dfda00a; output-bytes=94
- [x] G14: Nothing under site/, the laptop designer or the three tools before this one is changed, and nothing private is in the repo
  CHECK: node checks/untouched.mjs
  EXPECT: untouched passed
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/prototypes/works-section; path=8af66c1eaf3a/16 entries; EXPECT=matched; output-sha256=7231a0ce444b5b96ee89c2f314a88e5546396026cff478ad7b924509686851fa; output-bytes=17
- [x] G15: P1, R1, R2, R3. The 21st.dev search went past text animation, previews were watched moving, and the list says what was taken from each (docs/motion/card-text/21ST.md)
  EVIDENCE: 30 Dec, fourteen searches with the 21st tools, 22 previews downloaded and looked at frame by frame, the list is in 21ST.md. No code copied
- [x] G16: Every direction was filmed frame by frame on the real card and looked at, and what was off was fixed (docs/motion/card-text/review_log.md)
  EVIDENCE: 30 Dec, all seven filmed at 17 moments in and out on the real card, twice; eight findings logged, seven fixed and one left on purpose. Builder's own eyes only
- [x] G17: Two fresh testers used the tool in a real browser, and what they found is fixed or named
  EVIDENCE: 30 Dec, two Sonnet testers in a real browser on copies of the page, 103 and 82 steps. Seven findings, two of them shared; all fixed but a duplicate preset name, which is named in the log
- [x] G18: C6. What Chadwick saved in the tools before came along or is named as left behind
  EVIDENCE: 30 Dec, both stores read. The mouse in tool/state is the same as the pick this tool starts from; state4 and sent4 of the works tool gave the turning. Left behind is named in README.md
- [ ] G19: C1. The laptop's screen is in the tool with the look Chadwick picked (B, the week on green): the M until the card is highlighted and again after, the whole window always in view, every control felt, still with less motion
  CHECK: node checks/screen.cjs
  EXPECT: screen passed
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/prototypes/works-section; path=8af66c1eaf3a/16 entries; EXPECT=matched; output-sha256=f7931f56735df03726fc389d51234df10e140f942de2c6cfb25a37e0811ec748; output-bytes=120
- [ ] G21: F2, F3, F4, F5. A flick of their own mouse goes as far as before and moves the page like their trackpad, up and down; the objects start softly and have a fastest spin; each object has its size; the cats are even above and below
  CHECK: node checks/scroll.cjs
  EXPECT: scroll passed
  EVIDENCE: pending
- [ ] G20: Chadwick has felt it and answered. Theirs to close
  EVIDENCE: pending
