# Gates: wordmark stretch tuner

OWNS: prototypes/stretch-wordmark/**

Scope: a live tuner for the CDWK wordmark in Hero option 4 that exposes every dimension of the stretch animation.

His words, 22 Dec: "create a tool that exposes all dimensions of the animation and that is well designed".

- [x] G1: the word at rest, set to Figma's own right edge, is the Figma word: under 0.4 percent of its pixels differ from the exported frame
  CHECK: node check-ui.cjs rest
  EXPECT: rest check passed
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/prototypes/stretch-wordmark; path=c845e649538b/16 entries; EXPECT=matched; output-sha256=1e368760a9862a2797115494224ff854fc04477ed2c595135c0798a96986f5c8; output-bytes=43

- [x] G2: the OMSE start point lands within 0.8 percent of the word's width of that site's own sum at five pointer places
  CHECK: node check-ui.cjs reference
  EXPECT: reference check passed
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/prototypes/stretch-wordmark; path=c845e649538b/16 entries; EXPECT=matched; output-sha256=d8f942e38906c60701c9ce7d10943154ba78d507c17f9ef058fbd25c076293eb; output-bytes=118

- [x] G3: every control at both ends changes the picture, the word's total width never moves and the letters never fold over
  CHECK: node check-ui.cjs ends
  EXPECT: ends check passed
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/prototypes/stretch-wordmark; path=c845e649538b/16 entries; EXPECT=matched; output-sha256=9bbb9382e2656bf349907271507c217374ee1eaed22f50f7f91bff33bb5487de; output-bytes=78

- [x] G4: the wide spot arrives in the time the control says, stops dead on when Goes past is 0 and never jumps when the pointer reverses
  CHECK: node check-ui.cjs follow
  EXPECT: follow check passed
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/prototypes/stretch-wordmark; path=c845e649538b/16 entries; EXPECT=matched; output-sha256=532aad161aad777451d1aa0456f829d7ebda46fa92dbad5ae7a9648aecac0602; output-bytes=376

- [x] G5: typing, sliders, both graphs, undo, start points, saved versions, compare, notes, reload, Send back, reset, panel drag and collapse, the played pass and page scroll all work
  CHECK: node check-ui.cjs state
  EXPECT: state check passed
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/prototypes/stretch-wordmark; path=c845e649538b/16 entries; EXPECT=matched; output-sha256=b8c4846e69092c885880540cff067445b09a6c1dde8cdf0e4c09a7b4a2cdbd40; output-bytes=440

- [x] G6: the word is at rest when the device asks for less motion, touch works and the preview stays in view on a phone
  CHECK: node check-ui.cjs calm
  EXPECT: calm check passed
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/prototypes/stretch-wordmark; path=c845e649538b/16 entries; EXPECT=matched; output-sha256=47404b69f116260fdfb93dfeda0ccd8999083836c9e3b205931459b0c89a9487; output-bytes=18

- [x] G7: targets are 24 px or more, text is 4.5 to 1 or more, every field has a label and nothing is cut off, at 1440 and 390
  CHECK: node check-ui.cjs taste
  EXPECT: taste check passed
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/prototypes/stretch-wordmark; path=c845e649538b/16 entries; EXPECT=matched; output-sha256=1dfffd3cacd0524211ced72548daa1bd581adc59fa9e3a5c5a1c9c7db91db44e; output-bytes=82

- [x] G9: the word stops the same distance from both sides of the page, at rest and stretched, at desktop, tablet and phone width
  CHECK: node check-ui.cjs margins
  EXPECT: margins check passed
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/prototypes/stretch-wordmark; path=c845e649538b/16 entries; EXPECT=matched; output-sha256=f0c0fa3ece6f2cdf38cbd63caa0b16b7f98daa94893fb906c8faa92bf298090f; output-bytes=309

- [ ] G8: he has moved over the word and sent back his values or his verdict
  EVIDENCE: pending
