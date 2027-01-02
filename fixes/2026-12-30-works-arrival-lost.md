# Fix: the objects no longer came in and left with the scroll

Status: not verified

## Evidence
Bad output: Chadwick: "the acceleration part where it's like leaving or it's like loading in that's the part that's completely broken now". Measured on version 9: standing up 1.00 and size 1.00 at every scroll position, where the version of 29 December goes from 0.00 and 0.86 to 1.00 and back.
Expected: "How the section arrives: Opens up", from what they sent back on 29 December at 23:11.

## Chain
Input: yes, their Send back was in the store and was read when this session started.
Instruction: checklist C4 says the turntable works as it does in the works section tool.
Loaded: yes
Conflict: MOVEMENT.md said "The section is simply there [...] Chadwick turned the opening down". Their words were only about the laptop: "i dont think we need to open the laptop in the begining".
Enforcement: the wrong way round. checks/turning.cjs asserted that the arrival was off.
Check: checks/feel.cjs compared with the wrong starting point, a version in which it was already off.

## Causes
- Cause 1: the whole arrival was switched off when only the laptop's lid was turned down | For: commit 158a5d0 sets arrive to none; their message names only the laptop | Against: none
- Cause 2: in the tool the arrival counts as done for good once the small window has shown the cards | For: with it on again, standing up stayed 1.00 in full screen | Against: none
History: 2026-12-30-works-scroll-jump.md and 2026-12-30-works-parts-missing.md, which fixed other things and missed this
Chosen cause: both

## Layer
Layer: 2
Why not earlier layers: the stale line in MOVEMENT.md is corrected too, but the setting itself had to change
Replaces: n/a

## Check
Check: `checks/feel.cjs same` reads their Send back line by line and compares with that evening's version; `checks/live.cjs` scrolls in and out of the released version in full screen
Result on bad output: FAIL, arrive is none and not Opens up

## Change
Files changed: `src/settings.js`, `src/screen/plug.mjs`, `checks/turning.cjs`, `checks/feel.cjs`, `checks/live.cjs`, `docs/motion/work-section/MOVEMENT.md`
Instruction lines: +1 / -1
Net growth reason: n/a

## Verification
Fresh run: version 10, released and opened as a returning browser would
Before: 1.00 everywhere
After: 0.00 at the top, on the way at 260, 1.00 at the cards, 0.00 again; off by 0.000 from that evening
Check result after: PASS, "feel passed" and "live passed"
Second case: scrolling back out
Enforcement test: n/a

## Report
Unverified: how it feels to Chadwick.
