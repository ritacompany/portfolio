# Fix: parts of the works section were missing when Chadwick opened the tool

Status: not verified

Follow up, the same evening: Chadwick saw no difference in version 9. The missing part was the objects coming in and leaving, off since 29 December, 23:30. See 2026-12-30-works-arrival-lost.md.

## Evidence
Bad output: Chadwick, about the update of 19:11: "this only has one of our animations now it only has the velocity part", "each time this opens up it's different".
Expected: everything agreed, every time it opens.

## Chain
Input: yes, the settings and the engines were right. The same build in a clean browser has every part, beside the one from 03:10.
Instruction: none about how a new version reaches the live page.
Loaded: n/a
Conflict: none found in the README, GATES.md and the checklist
Enforcement: nothing. Files were replaced at the same addresses.
Check: none. Every check opened a clean browser with one version in it.

## Causes
- Cause 1: a browser that kept files of the version before mixes them with the new ones | For: with page.html from an hour before and the rest new, the words lose their settings, the mouse its weight and the cards their waiting, with two script errors, and the flick stays | Against: not seen in Chadwick's own browser
- Cause 2: a frame that fails stops the drawing, so the objects only move while someone scrolls | For: it would look just like "everything is attached to the velocity" | Against: 52,000 random moments without one failure, though a graphics card was not part of that
- Cause 3: stored settings from earlier versions | For: their store still has pPad 1 and wTop 0.8 | Against: both are ignored, checked
History: 2026-12-30-works-scroll-jump.md, the same tool, another cause
Chosen cause: the first is the likeliest. The second is closed off as well.

## Layer
Layer: 2
Why not earlier layers: nothing conflicted, so there was nothing to remove
Replaces: n/a

## Check
Check: `node prototypes/works-section/checks/live.cjs`, gate G24
Result on bad output: FAIL, sent the old way with files kept, the waiting cards were off

## Change
Files changed: `release.mjs`, `src/home-page.js`, `src/app.js`, `src/screen/plug.mjs`, `checks/live.cjs`, `README.md` in `prototypes/works-section`
Instruction lines: +24 / -0
Net growth reason: what was agreed was spread over the checklist and three logs. It is one list now.

## Verification
Fresh run: the version that went live, opened in a browser that held the one before
Before: {"words":true,"weight":true,"wait":false,"soft":true,"dot":true}
After: every part on, the soft turn, the flick, the hold and the laptop measured
Check result after: PASS, "live passed" twice
Second case: a drawing made to fail for 0.9 seconds, and the turning went on
Enforcement test: n/a

## Report
Unverified: whether this is what happened in Chadwick's browser. The tool now says which version is open and names any part that did not load.
