# Fix: the objects turned too slowly after version 11

Status: not verified

## Evidence
Bad output: version 11 goes round once in 32 seconds with the cards in the middle. Chadwick: "it's way too slow [...] can you please match that to what it was before".
Expected: 14 seconds, `lap: 14` with no slowing in every commit of the turntable up to `0362da0`.

## Chain
Input: yes, all commits were there.
Instruction: they said at 19:47 "the animation that was in the frame was faster". It is in the takeover notes.
Loaded: yes. It was read as being about the scroll.
Conflict: what they sent back on 29 December says 16 s and 50 percent slower in the middle, which is 32 in view. It was taken as the wanted speed, but with Flick every scroll added to it.
Enforcement: `checks/turning.cjs` accepted anything between 0.01 and 0.12 turns a second.
Check: none measured seconds for once round.

## Causes
- Cause 1: taking the scroll out of the turning in view left only the slow part, and nobody measured what was left | For: 32 s measured, the numbers sent back add up to it | Against: none
- Cause 2: no control named speed | For: it was called Soft turn, once round, on the second tab, and gave the time away from the middle | Against: none
History: 2026-12-30-works-hold-lost.md, the change that caused it
Chosen cause: both

## Layer
Layer: 2
Why not earlier layers: nothing to remove, the number was wrong
Replaces: n/a

## Check
Check: `node prototypes/works-section/audit/laptop.cjs speed`
Result on bad output: FAIL. Version 11's own numbers, 16 s and 50 percent slower, make 32 s; the check wants 14 within 0.2 and times 28.00 s at half speed

## Change
Files changed: `src/settings.js`, `src/app.js`, `src/page.html` in `prototypes/works-section`
Instruction lines: +0 / -0
Net growth reason: n/a

## Verification
Fresh run: once round timed with the cards in the middle
Before: 32 s
After: 14.00 s at 100%, 7.02 at 200%, 28.00 at 50%
Check result after: PASS, "laptop passed"
Second case: the settings saved by version 10 get the new speed
Enforcement test: n/a

## Report
Unverified: how it feels to Chadwick.
