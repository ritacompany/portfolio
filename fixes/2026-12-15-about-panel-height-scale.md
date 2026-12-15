# Fix: the About panel shrank to the screen height, so at his 1440 laptop it did not match his frame

Status: not verified

## Evidence
Bad output: at 1440 by 800 the chips ended 291 px from the panel's right edge (frame: 129), the portrait started 401 in
(frame: 466) and the lead was 55 px (frame: 64). He measured it on the live page: "it's 169 pixels from ... the right
bar" in his frame, and the page looked tighter and further from the right.
Expected: at 1440 wide the panel matches the frame across the width, whatever the window's height.

## Chain
Input: the frame was read correctly (Figma 6685:36941: badges at 974, 180 wide, in a 1283 panel).
Instruction: none on how to fit a frame taller than the screen; I chose to scale everything by min(width, height).
Loaded: n/a
Conflict: none found in: home-mvp.css, about-accordion.js, docs/motion/capabilities-accordion/HANDOFF.md
Enforcement: nothing; the first round's checks measured column and panel widths, never the content inside.
Check: a check of content positions at a laptop height (1440 by 800) would have caught it.

## Causes
- Cause 1: the content scale (the f variable) used min(width, height / 922), so any window shorter than 922 shrank the whole panel | For: f measured 0.86 at 1440 by 800, 0.97 at 900, 1 at 1000, and the gap followed it (291, 158, 129) | Against: none
- Cause 2: the first round's checks ran at 1440 by 900 and only measured outer widths | For: check.mjs "about" asserts column 117, panel 1283, never the chips or portrait | Against: this let it through but did not make it
History: no earlier fix on this.
Chosen cause: cause 1 made the wrong output; cause 2 let it reach him.

## Layer
Layer: 2
Why not earlier layers: 1, nothing conflicts; the source itself was wrong.
Replaces: n/a

## Check
Check: node reports/home-update-2026-12-15/check2.mjs fit (chips 129 x width/1440 from the panel edge, portrait 466 x width/1440, lead 64 x width/1440, content inside the row, at 1440 by 760, 800, 900 and 1920 by 1000)
Result on bad output: FAIL: "1440x900 chips to panel edge: 158.2 (want 129 +-2)", "1920x1000 chips to panel edge: 453.2 (want 172 +-2)"

## Change
Files changed: site/js/about-accordion.js (sizes follow the width; a new v variable tightens only the spacing up and down), site/css/home-mvp.css (tops use v)
Instruction lines: +0 / -0
Net growth reason: n/a

## Verification
Fresh run: not done. The check was rerun in this session after the change; no separate session rebuilt a section from a frame taller than its window.
Before: chips 291 from the edge at 1440 by 800
After: chips 129 from the edge at 1440 by 760, 800 and 900; 172 at 1920 by 1000
Check result after: PASS, "fit check passed"
Second case: 1920 by 1000, PASS
Enforcement test: n/a

## Report
Unverified: whether a future build of a frame taller than the window makes the same choice. check2.mjs fit guards this section only.
