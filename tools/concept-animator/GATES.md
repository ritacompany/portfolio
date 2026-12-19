# Gates: concept animator, the base editor

OWNS: tools/concept-animator/**

Scope: a working editor where Chadwick makes and tunes animated concept diagrams in the step by step style of the
reference page, one concept per tab, with every aspect on a control, autosave, a send back and a copy out as HTML and CSS.

- [x] G1: the published single file passes the tool-defaults checker at five widths
  CHECK: node check/tool-check.mjs
  EXPECT: tool-check passed
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/tools/concept-animator; path=e87250d9062e/16 entries; EXPECT=matched; output-sha256=85206e846cfbc32f324496628d2c107a0989c243f34742a602de2e647d8d3f48; output-bytes=64

- [x] G2: every control is clicked or moved at 390 and 1440 wide, each one changes the preview or the saved state, and no script error fires
  CHECK: node check/click-all.mjs dist/concept-animator.html
  EXPECT: click-all passed
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/tools/concept-animator; path=e87250d9062e/16 entries; EXPECT=matched; output-sha256=04239c00555abba52538ed3e07a8705586430bbe036e67957f311d7ef2126b75; output-bytes=43

- [x] G3: concepts can be added (each animation type), renamed, duplicated and deleted; node labels edit; presets save and open; values survive a reload
  CHECK: node check/flows.mjs dist/concept-animator.html
  EXPECT: flows passed
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/tools/concept-animator; path=e87250d9062e/16 entries; EXPECT=matched; output-sha256=743dae7e83ff10b25b7197592cc020b5dac2511194df435ff6941591511bfde3; output-bytes=24

- [x] G4: play, replay, step and scrub move the timeline; scrubbing to the end equals the finished state
  CHECK: node check/flows.mjs dist/concept-animator.html timeline
  EXPECT: flows passed
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/tools/concept-animator; path=e87250d9062e/16 entries; EXPECT=matched; output-sha256=06eae96d372d585fe1bc4be64e8349ec38f9ce8ddb6fa705f5b56f8060c241ea; output-bytes=24

- [x] G5: with reduced motion on, the editor and the exported snippet both show the finished state with nothing moving
  CHECK: node check/flows.mjs dist/concept-animator.html reduced
  EXPECT: flows passed
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/tools/concept-animator; path=e87250d9062e/16 entries; EXPECT=matched; output-sha256=cad76617d21c93a9b0323c895c99b08761fd46251d8546163f78e8fcaed75d96; output-bytes=23

- [x] G6: the exported snippet runs on its own page: it plays when scrolled into view, ends in the same state as the editor and carries its tokens as CSS custom properties
  CHECK: node check/flows.mjs dist/concept-animator.html export
  EXPECT: flows passed
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/tools/concept-animator; path=e87250d9062e/16 entries; EXPECT=matched; output-sha256=fc565bb4703bdbb58800b2a00436647b7f4eb06cf6f3a604efcc8907e9e992af; output-bytes=22

- [x] G7: the measured preset lines up with the reference diagram: every card edge within 4 px at the reference's own 1040 wide scale
  CHECK: node check/measure.mjs
  EXPECT: measure passed
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/tools/concept-animator; path=e87250d9062e/16 entries; EXPECT=matched; output-sha256=cb207cccbc5e66dd9dad705c5bb7b0acc91a576b082fa3563ddf24f0d8de6660; output-bytes=72

- [x] G8: nothing of hers is in the repo: no copied source, text, image or screenshot of her page
  CHECK: node check/clean-room.mjs
  EXPECT: clean-room passed
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/tools/concept-animator; path=e87250d9062e/16 entries; EXPECT=matched; output-sha256=375eaa3aeab61215950a6732a64b2960bee8ae5a7810eedeff570ccaad307d56; output-bytes=18

- [x] G10: each of the ten storytelling devices can be added as a beat with its own controls, adds its step to the bar, shows during the play and ends the same in the export; the three story style presets open and play
  CHECK: node check/flows.mjs dist/concept-animator.html story
  EXPECT: flows passed
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/tools/concept-animator; path=e87250d9062e/16 entries; EXPECT=matched; output-sha256=60d863bcbdda4d19638bc39995e83d1ea8ad8c97122b32c203e323f4fc03ed31; output-bytes=21

- [x] G11: every concept and preset opens on the page black with Mondai's colours by default (his pick, 19 Dec), its colours carry Mondai role names from the repo's generated roles, the reference light theme still switches in, and the export loads Satoshi with titles in capitals
  CHECK: node check/flows.mjs dist/concept-animator.html theme
  EXPECT: flows passed
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/tools/concept-animator; path=e87250d9062e/16 entries; EXPECT=matched; output-sha256=0ac1c75ee092670b532356cc7fbd37a26bbcd3de43d15aa06cbf25b94af325af; output-bytes=21

- [x] G12: the two dark versions (page black, the default, and Mondai green black) switch in as themes and play side by side, both shown on the case study page colour
  CHECK: node check/flows.mjs dist/concept-animator.html theme
  EXPECT: flows passed (theme)
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/home/user/portfolio/tools/concept-animator; path=e87250d9062e/16 entries; EXPECT=matched; output-sha256=0ac1c75ee092670b532356cc7fbd37a26bbcd3de43d15aa06cbf25b94af325af; output-bytes=21

- [x] G9: I looked at the screenshots at phone and desktop width and they read as designed, not stacked or cramped
  EVIDENCE: 19 Dec, rechecked after Satoshi and the second dark version: both dark versions side by side on the page black at 1680 (five step and the check preset), titles, flags and counter in Satoshi capitals, the earlier Mondai sheets for every preset, checker shots at five widths.
