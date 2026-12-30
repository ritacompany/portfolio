# Fix: the trackpad scroll jumped and the flick was gone in the works section tool

Status: not verified

## Evidence
Bad output: `checks/feel.cjs` on the version Chadwick had, with the settings their browser holds: "the page is off by 535.8 px at most, the objects by 0.863 turns" and "at 1550: the mouse goes to the bar at the bottom 1550 to 710".
Expected: with a trackpad the page and the flick exactly as before 30 December's afternoon round, and a page that only moves when someone scrolls it.

## Chain
Input: yes. Chadwick had called the turntable with Flick "really good", and their video showed the trackpad moving the page evenly.
Instruction: `reports/work-section-2026-12-30/CHECKLIST.md` C4 says the turntable with Flick works as it does in the works section tool.
Loaded: yes, it was open during the round.
Conflict: their own line about the trackpad, "it goes really really fast and it looks funky", was read as a reason to cap both the trackpad and the spin.
Enforcement: nothing. No check compared the feel with the version they liked.
Check: none. `checks/scroll.cjs` measured that the objects got slower and called that a pass.

## Causes
- Cause 1: a top speed on the trackpad, saved at 1 screen a second in their browser | For: the page trails the fingers by up to 536 px and runs on after they stop | Against: none found
- Cause 2: the tool scrolls the page itself, back to the cards when the mouse leaves the page and during a demo | For: 1550 to 710 with nobody scrolling | Against: it was there in the version before too, but a mouse at the bar was rarer then
- Cause 3: a cap of 0.8 turns a second on the spin | For: the flick reaches 3.2 turns a second in the version they liked | Against: none
History: none for this.
Chosen cause: all three. The first is the lag and the fight on turning back, the second the snap back, the third the missing effect.

## Layer
Layer: 1
Why not earlier layers: it is the first. The added parts are removed.
Replaces: n/a

## Check
Check: `node prototypes/works-section/checks/feel.cjs`, gate G22
Result on bad output: FAIL, "feel FAILED: 2" for the feel and "feel FAILED: 4" for the page moving by itself

## Change
Files changed: `engine/page-scroll.js`, `src/settings.js`, `src/screen/plug.mjs`, `src/home-page.js`, `src/app.js` in `prototypes/works-section`
Instruction lines: +0 / -0
Net growth reason: n/a

## Verification
Fresh run: a new tester with only the built page, and the check
Before: off by 535.8 px and 0.863 turns; 1550 to 710
After: off by 0.0 px and 0.000 turns; stays where it is
Check result after: PASS, "feel passed"
Second case: scrolled to the top as well as the bottom, the mouse leaving by the bar and by the window's edge, the controls opening and a demo running
Enforcement test: n/a

## Report
Unverified: how it feels on Chadwick's own trackpad and mouse.
