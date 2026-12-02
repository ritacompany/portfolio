# Gates: Haven fixes A16 to A21 (session: Haven scroll and spacing)

OWNS: site/haven/**, reports/site-fixes-2026-12-02/GATES-haven.md, reports/site-fixes-2026-12-02/check-haven.mjs

Scope: the six Haven fixes from his 2 Dec site notes, built on branch claude/haven-fixes-dec2 after his Yes to
the [site change] plan card (2 Dec), tried by him on the preview, merged to main in two rounds.

Plan he approved (2 Dec): static round A16, A17, A21; motion round A18 with A19, then A20.
A19 cause, measured 2 Dec at 1440, corrected the same day. Three findings:
1. The quiz phone held still about 220 px, then left at 1.9 times page speed. Fixed in A18.
2. The scroll setting. Against the browser's own scroll, Lenis slows the page. But the live site runs lerp 0.1,
   wheel 1, while the review preview defaults to the 7 Oct values (lerp 0.075, wheel 0.9), and the in-app browser
   had 0.045 and 0.55 saved (docs/motion/smooth-scroll-research.md). Measured peaks, one wheel notch: 546 px/s
   live, 402 preview default, 169 saved; trackpad flick: 854, 655, 357. So live moves about 35 percent faster at
   its peak than the preview he reviews on. The setting is shared by Home, Haven and the Mondai pages: his call.
3. The profile phone's screen scrolls up inside the phone at up to 1.6 times page speed on screen. Waiting on
   his call; re-measured once the scroll setting is decided, because it is driven by the scroll.
His pick on 2 (card, 2 Dec): the preview speed, every page. Haven in G5; Home and the Mondai pages asked of their sessions. 3 is G10.

Every check below failed on main before the fix (positive control, 2 Dec), except chat-lands, which is a
regression guard that passes on main and must keep passing.

- [x] G1: A16 testing arrows back to their grey (#36363C), still centred 12 px from each label
  CHECK: node reports/site-fixes-2026-12-02/check-haven.mjs A16
  EXPECT: A16_OK
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio; path=cbe6c74b1d7b/16 entries; EXPECT=matched; output-sha256=64c487db949d1175f333e317fda98c80145a6bd79eb29c577647bbd45dcd4777; output-bytes=7

- [x] G2: A17 Confidante gap 40 px shorter from 1160 up (281 to 241), section 40 px shorter so the cut is not moved below the image; tablet 96 and phone 64 unchanged
  CHECK: node reports/site-fixes-2026-12-02/check-haven.mjs A17
  EXPECT: A17_OK
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio; path=cbe6c74b1d7b/16 entries; EXPECT=matched; output-sha256=013eb3dc1591ecb174604a6e80f755c2429078537c537471cfc7aa7ff78473a0; output-bytes=7

- [x] G3: A21 chips rest a shade darker and turn Neutral/100 text with a Neutral/100 outline on hover, so hover reads lighter
  CHECK: node reports/site-fixes-2026-12-02/check-haven.mjs A21
  EXPECT: A21_OK
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio; path=cbe6c74b1d7b/16 entries; EXPECT=matched; output-sha256=d51c7965dce71dcbd5b5415a7ded0043d2d9eefa91a67230139f3dfa211457b1; output-bytes=7

- [x] G4: A18 quiz phone moves exactly with the page at 1440 and 1024 (within 2% of page speed at every step), no hold and no fast exit
  CHECK: node reports/site-fixes-2026-12-02/check-haven.mjs A18
  EXPECT: A18_OK
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio; path=cbe6c74b1d7b/16 entries; EXPECT=matched; output-sha256=7a8b257a3b4a280f289fe1a657177d0a150a5bbdee80d39e13dd001528d5f379; output-bytes=7

- [x] G5: A19 Haven's smooth scroll at his pick (2 Dec): lerp 0.075, wheel 0.9; one wheel notch travels 90 px and peaks clearly below the old setting
  CHECK: node reports/site-fixes-2026-12-02/check-haven.mjs scroll
  EXPECT: scroll_OK
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio; path=cbe6c74b1d7b/16 entries; EXPECT=matched; output-sha256=0529837273a7bc0e74c90efa6d719e1bc14a18bac3b6a9f6ba85c5039bf04d5a; output-bytes=10

- [ ] G10: A19 profile phone screen: his call on its in-phone scroll, which reaches up to 1.6 times page speed on screen (diagnostic: check-haven.mjs A19 sweeps the whole page and names anything over 1.15)
  EVIDENCE: pending

- [x] G6: A20 no dead scroll in the chat section at 1440, 1024 and 390: every 20 px of scroll moves something in it by at least 4 px
  CHECK: node reports/site-fixes-2026-12-02/check-haven.mjs A20
  EXPECT: A20_OK
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio; path=cbe6c74b1d7b/16 entries; EXPECT=matched; output-sha256=c7dfe220b0afa4cf87e131ec1d9442f8992247e7fbd910406ca5ffdbc68a4e71; output-bytes=7

- [x] G7: chat phone still turns to face the reader and lands beside the paragraph after the A20 change (regression guard)
  CHECK: node reports/site-fixes-2026-12-02/check-haven.mjs chat-lands
  EXPECT: chat-lands_OK
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio; path=cbe6c74b1d7b/16 entries; EXPECT=matched; output-sha256=4f9fa04b83fca8b99cc820df2acda17d663d0b57f2437c8dfb6ef3503f22933e; output-bytes=14

- [ ] G8: his yes on the preview for the static round (A16, A17, A21), then merged to main and the pages.dev link sent
  EVIDENCE: pending

- [ ] G9: his yes on the preview for the motion round (A18, A19, A20), then merged to main and the pages.dev link sent
  EVIDENCE: pending
