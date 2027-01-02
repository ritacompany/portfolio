# Fix: the glow of the laptop's screen was gone

Status: verified

## Evidence
Bad output: what the tool had saved on 2 January: `wLaptop` "Laptop on the site", `oGlow` 0. Chadwick: "Where the hell did the glow on the freaking screen go now?"
Expected: the laptop sent a few hours before: "Slim, fixed top", `oGlow` 23, `oHalo` 30.

## Chain
Input: yes, the settings they sent are in `docs/motion/work-section/picks/2027-01-01-settings-2.json`.
Instruction: a comment in `src/settings.js` says picking a start leaves the other parts alone.
Loaded: yes.
Conflict: the same file let "As today" under Objects bring the site's own laptop, which has no glow.
Enforcement: nothing held the comment true.
Check: none. The review of 1 January described this check, and version 17 went up without it.

## Causes
- Cause 1: "As today" put another laptop in. Version 17 stopped the other starts from bringing a laptop, so none of them brought theirs back | For: replaying "As today" and then "Yours, 1 January" on what they sent gives all 18 values in the store | Against: none
- Cause 2: the halo itself broke with the card colours of version 17 | For: that code was new | Against: with the same settings versions 16 and 19 draw the same halo, 0.300 and 0.295
History: commit d3bbc82 changed which starts bring a laptop
Chosen cause: 1

## Layer
Layer: 2
Why not earlier layers: nothing to remove, the start itself carried the wrong setting
Replaces: the exception for "As today" in `src/settings.js`

## Check
Check: `node prototypes/works-section/audit/only.cjs`
Result on bad output: FAIL, "As today, standing still" changed wLaptop, oStand, oLean, oTip, oSide, oOpen, oCase and more

## Change
Files changed: `src/settings.js`, `audit/only.cjs`, `checks/quick.mjs` in `prototypes/works-section`
Instruction lines: +0 / -0
Net growth reason: n/a

## Verification
Fresh run: a tool just opened, every setting on a value of its own, 64 starts and resets pressed one by one
Before: "As today" and back left "Laptop on the site" with a glow of 0
After: their laptop and its glow stay
Check result after: PASS, "only passed"
Second case: all starts of the four other parts, every Reset and undo
Enforcement test: the check itself went red before the repair. It now runs in `checks/quick.mjs`; that runner was only run after the repair

## Report
Unverified: how it looks on Chadwick's own screen.
