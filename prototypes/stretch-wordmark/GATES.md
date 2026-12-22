# Gates: wordmark stretch tuner

OWNS: prototypes/stretch-wordmark/**

Scope: a live tuner for the CDWK wordmark in Hero option 4 that exposes every dimension of the stretch animation.

His words, 22 Dec: "create a tool that exposes all dimensions of the animation and that is well designed".

- [x] G1: the word at rest, set to Figma's own right edge, is the Figma word: under 0.4 percent of its pixels differ from the exported frame
  CHECK: node check-ui.cjs rest
  EXPECT: rest check passed
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/prototypes/stretch-wordmark; path=96da8bc0bf28/16 entries; EXPECT=matched; output-sha256=1e368760a9862a2797115494224ff854fc04477ed2c595135c0798a96986f5c8; output-bytes=43

- [x] G2: the OMSE start point lands within 0.8 percent of the word's width of that site's own sum at five pointer places
  CHECK: node check-ui.cjs reference
  EXPECT: reference check passed
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/prototypes/stretch-wordmark; path=96da8bc0bf28/16 entries; EXPECT=matched; output-sha256=d8f942e38906c60701c9ce7d10943154ba78d507c17f9ef058fbd25c076293eb; output-bytes=118

- [x] G3: every control at both ends changes the picture, the word's total width never moves and the letters never fold over
  CHECK: node check-ui.cjs ends
  EXPECT: ends check passed
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/prototypes/stretch-wordmark; path=96da8bc0bf28/16 entries; EXPECT=matched; output-sha256=9bbb9382e2656bf349907271507c217374ee1eaed22f50f7f91bff33bb5487de; output-bytes=78

- [x] G4: the wide spot arrives in the time the control says, stops dead on when Goes past is 0 and never jumps when the pointer reverses
  CHECK: node check-ui.cjs follow
  EXPECT: follow check passed
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/prototypes/stretch-wordmark; path=96da8bc0bf28/16 entries; EXPECT=matched; output-sha256=3b7f41d56ce13277c331eb21095e2e8cfbfb1b8d7ab9b852fa1beb65bc621e53; output-bytes=407

- [x] G5: typing, sliders, both graphs, undo, start points, saved versions, compare, notes, reload, Send back, reset, panel drag and collapse, the played pass and page scroll all work
  CHECK: node check-ui.cjs state
  EXPECT: state check passed
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/prototypes/stretch-wordmark; path=96da8bc0bf28/16 entries; EXPECT=matched; output-sha256=96b01886f18fa3ed725ddc03c6d6d4c996c6891be1bdba236ef950cfbc0b3fc8; output-bytes=440

- [x] G6: the word is at rest when the device asks for less motion, touch works and the preview stays in view on a phone
  CHECK: node check-ui.cjs calm
  EXPECT: calm check passed
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/prototypes/stretch-wordmark; path=96da8bc0bf28/16 entries; EXPECT=matched; output-sha256=47404b69f116260fdfb93dfeda0ccd8999083836c9e3b205931459b0c89a9487; output-bytes=18

- [x] G7: targets are 24 px or more, text is 4.5 to 1 or more, every field has a label and nothing is cut off, at 1440 and 390
  CHECK: node check-ui.cjs taste
  EXPECT: taste check passed
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/prototypes/stretch-wordmark; path=96da8bc0bf28/16 entries; EXPECT=matched; output-sha256=1dfffd3cacd0524211ced72548daa1bd581adc59fa9e3a5c5a1c9c7db91db44e; output-bytes=82

- [x] G9: the word stops the same distance from both sides of the page, at rest and stretched, at desktop, tablet and phone width
  CHECK: node check-ui.cjs margins
  EXPECT: margins check passed
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/prototypes/stretch-wordmark; path=96da8bc0bf28/16 entries; EXPECT=matched; output-sha256=12c85aa3b5f0b2a57029bfd39c524cff5883cd4c75a5215120d9765f92e39432; output-bytes=311

- [x] G8: he has moved over the word and sent back his values or his verdict
  EVIDENCE: his Send back of 22 Dec (stretch 72, reach 29.7, catches up in 1480 ms and 11 more), now the starting values

His words, 22 Dec, round 3: "can u add some like liquify elements? id like it to like happen along the x axis where it like bloats slightly with controls obvi but the controls should be able to control for things like if i want to pinch as well or other type of liquify elements default it at the setting i just sent."

- [x] G10: the tuner opens on exactly the 40 values he sent, plus a slight bloat; his saved versions come back without liquify and his current values are kept
  CHECK: node check-ui.cjs sent
  EXPECT: sent check passed
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/prototypes/stretch-wordmark; path=96da8bc0bf28/16 entries; EXPECT=matched; output-sha256=874e941637ddb6789c7afaa0203bd3b6f9aa0cab9c64ec314a82470e84520df7; output-bytes=28

- [x] G11: measured on the drawn field, bloat grows the letters around the brush, pinch shrinks them, push follows the direction of travel, twirl turns both ways, ripple waves along x, and the brush travels across x with the pointer
  CHECK: node check-ui.cjs liquify
  EXPECT: liquify check passed
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/prototypes/stretch-wordmark; path=96da8bc0bf28/16 entries; EXPECT=matched; output-sha256=1f4fe84c940e277d39df582fc16d42b6914418d41734c51b5426ac6399aa87ac; output-bytes=359

- [x] G12: in the browser each brush pick and slider changes the drawn word, turning liquify off gives exactly the stretch alone, the mesh drags, adjusting a control shows its effect without the pointer on the word and a frame stays under 8 ms
  CHECK: node check-ui.cjs brush
  EXPECT: brush check passed
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/prototypes/stretch-wordmark; path=96da8bc0bf28/16 entries; EXPECT=matched; output-sha256=5fa29dfad74ff422bf3a339155b19686773ba73c9b205020ee4c65f793caf53f; output-bytes=48

- [ ] G13: he has felt the liquify and answered
  EVIDENCE: pending
