# Gates: the exact old versions beside each other

OWNS: prototypes/works-section/versions/**

Written before the build, 30 December, for lines Z1 and Z2 of `reports/work-section-2026-12-30/CHECKLIST.md`. Whether one of them is the setup Chadwick means is theirs to say, so no gate claims it.

- [x] V1: Each old version on the page is the build of its own commit: every file is the same, apart from the recorder's one line in page.html
  CHECK: node exact.mjs
  EXPECT: exact passed
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/prototypes/works-section/versions; path=d5a5b262ab37/16 entries; EXPECT=matched; output-sha256=6e86718176900747fc9467f31acff79bd406c592ee056293a6136f126906348d; output-bytes=32
- [x] V2: The hold. With the mouse resting on a card, the old versions and the new one keep its object still while the page scrolls, and version 10 does not (control)
  CHECK: node hold.cjs
  EXPECT: hold passed
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/prototypes/works-section/versions; path=d5a5b262ab37/16 entries; EXPECT=matched; output-sha256=da9b2cba319bdd50146e6942c66a66e82697d9d159bc3c2bf757e626b85cb93b; output-bytes=410
- [x] V3: The new one: in view a scroll up or down leaves the soft turn alone, coming in and leaving speed it up, it never turns back, and no card turns white on the way past
  CHECK: node steady.cjs
  EXPECT: steady passed
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/prototypes/works-section/versions; path=d5a5b262ab37/16 entries; EXPECT=matched; output-sha256=72ae6885f54082baf62b3ce9c909cd24edfbbffa9e46dcf2da776c8e849f9f77; output-bytes=210
- [x] V4: The page: all four open and turn in a real browser, the place in the page is kept, keys and buttons work, a pick and the recording are saved, and nothing spills at 390, 768, 1440 and 1920
  CHECK: node page.cjs
  EXPECT: page passed
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/prototypes/works-section/versions; path=d5a5b262ab37/16 entries; EXPECT=matched; output-sha256=f8b76475f44f4f23296c85e399a1d82217f1065cd7e1b519d923f4d42c0e4095; output-bytes=12
