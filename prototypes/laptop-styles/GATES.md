# Gates: six laptop styles for the Framework card

OWNS: prototypes/laptop-styles/**

Scope: the six styles in his two screenshots (soft low-poly, soft voxel, dithered 3D, retro 3D, grainy clay render, hybrid voxel) built as live 3D laptops in the Framework card of the work section as it stands on main, with the current laptop beside them, on one page he can open on phone or desktop. The site itself is not changed.

Running list (his words, 27 Dec): try some different styles for the laptop; the screenshots are suggestions; build these variations. From the screenshot of his own question to the other tool: something with a digital aspect that is not perfect line work or too realistic.

- [x] G1: all six styles and the current laptop draw in the card with no page error, and any two of them differ clearly in pixels
  CHECK: node check.cjs draw
  EXPECT: draw check passed
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/prototypes/laptop-styles; path=bbc009b23c87/16 entries; EXPECT=matched; output-sha256=54b182837b1d19a2bbeeeddd677bf74081d421886418d0b79f35007e2fe48951; output-bytes=18

- [x] G2: at 1440, 768 and 390 every laptop stays inside its art area, clear of the heading and the tags, and at 1440 its longer side is within 8 percent of the current laptop's
  CHECK: node check.cjs fit
  EXPECT: fit check passed
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/prototypes/laptop-styles; path=bbc009b23c87/16 entries; EXPECT=matched; output-sha256=5dcd890c87cbf5841965b39c4251c44347afcd99a4941ed46c79d671073dc2e8; output-bytes=400

- [x] G3: hovering turns the card light and moves the laptop, leaving brings both back, a tap does the same on touch, and reduced motion keeps the laptop still
  CHECK: node check.cjs hover
  EXPECT: hover check passed
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/prototypes/laptop-styles; path=bbc009b23c87/16 entries; EXPECT=matched; output-sha256=fe16ac78b179e98445581f25f34e1ebccf6db149ec9110f1e4f4ff9d91eda9d7; output-bytes=19

- [x] G4: every control of every style visibly changes the laptop between its two ends
  CHECK: node check.cjs controls
  EXPECT: controls check passed
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/prototypes/laptop-styles; path=bbc009b23c87/16 entries; EXPECT=matched; output-sha256=d4f01e9e72947d5ff3bb80cf0403ad4881e775db066a4378380e838df8a707de; output-bytes=663

- [x] G5: values, notes, the keep switch and the open style survive a reload, Send back lists them in words and Reset restores the style
  CHECK: node check.cjs state
  EXPECT: state check passed
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/prototypes/laptop-styles; path=bbc009b23c87/16 entries; EXPECT=matched; output-sha256=4987e1a6e8816c18e388fa28143d9ad7489d5c86d1ffcaee45fb7afc82f2bc9c; output-bytes=151

- [x] G6: the tool-defaults checker reports no failure on the built page
  CHECK: node check.cjs tool
  EXPECT: tool check passed
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/prototypes/laptop-styles; path=bbc009b23c87/16 entries; EXPECT=matched; output-sha256=335ab6b75486808d3e6a49f23f2e810fa5902a33e6b458647116b808811b6e17; output-bytes=87

- [x] G7: nothing under site/ differs from main
  CHECK: node check.cjs site
  EXPECT: site check passed
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/prototypes/laptop-styles; path=bbc009b23c87/16 entries; EXPECT=matched; output-sha256=cc0b286a8dfa58cb468196413dfad7bf66b5123beeedc6c9a662ab64e09c34c0; output-bytes=18

- [x] G8: each style looked at large, at rest and hovered, beside its picture in his screenshots, and reads as that style
  EVIDENCE: photographed at rest and hovered at 960 px and compared with both screenshots, 28 Dec. A, D, E and F follow picture and words. B follows the words (pixel-like, not strictly cubic); its picture shows a smooth grey laptop. C has no laptop in its picture, so it follows the words.

- [x] G9: published as one private page and opened once from its link's files
  EVIDENCE: https://claude.ai/artifact/LZnBtNW4gC1QZgHnWoUo52, private; all 37 live files match the build by sha256, and that build draws all six in a sandboxed frame under a strict content policy. The claude.ai page itself cannot be opened from this container.
