# Fix: the object under the mouse no longer held still while the page scrolled

Status: not verified

## Evidence
Bad output: Chadwick at 19:15 UTC, four minutes after the update of 19:11: "why is nothing holding", "it only has the velocity part", "everything is attached to the velocity". Measured on version 10 with the mouse resting on a card and the page moving: its object was turning away in 100% of 84 moments.
Expected: 0%, as in the builds of `43b423d` and `3362920`.

## Chain
Input: yes, their words named the hold.
Instruction: README, What has to be there every time, line 3: a card the mouse is on has its object come round and stay.
Loaded: yes
Conflict: yes. `engine/card-wait.js` keeps the browser's enter event from the card while the page moves. The white and the words were meant to wait, but the turning code hears the same event, so the hold waited too.
Enforcement: nothing.
Check: `checks/feel.cjs same` compared the old and new turning with no mouse on the page, so it printed 0.000 while this was broken. `checks/wait.cjs` looked only at the white and the words.

## Causes
- Cause 1: the waiting cards took the hold with them | For: the only change between `3362920`, where the one thing they named was cards lighting up, and `fd3508c`, where they said nothing holds; 0% against 100% | Against: does not explain "left and right if I go up and down"
- Cause 2: old files in the browser, the conclusion of 2026-12-30-works-parts-missing.md | For: could look alike | Against: version 9 ruled it out and they saw no difference
- Cause 3: the arrival was off, the conclusion of 2026-12-30-works-arrival-lost.md | For: their Send back says Opens up | Against: it was off in `3362920` too, before the complaint, and they said version 10 is still wrong
History: 2026-12-30-works-scroll-jump.md, 2026-12-30-works-parts-missing.md and 2026-12-30-works-arrival-lost.md. None of them looked at a mouse resting on a card.
Chosen cause: the first for the hold. It is measured. Whether it is everything they mean is not known.
Apart from that: turning left and right with the scroll is in every build since Flick was made, `43b423d` included, and in Drives it before that. What they asked for at 21:06 on 29 December, "if you scroll in or out, then you get that like driven by speed moment", was built as every scroll and not as coming in and leaving. No old build has what they describe.

## Layer
Layer: 2
Why not earlier layers: the conflict is inside the code, and the waiting itself was asked for ("Can we try that?"), so it stays for the white and the words
Replaces: n/a

## Check
Check: `node prototypes/works-section/versions/hold.cjs`
Result on bad output: FAIL for version 10, kept in the check as its control: turning away in 100% of the moments

## Change
Files changed: `engine/card-wait.js`, `src/screen/plug.mjs`, on in the tool from version 11; `versions/`, a page with the exact old builds and the new one
Instruction lines: +0 / -0
Net growth reason: n/a

## Verification
Fresh run: the new version beside the builds of `43b423d` and `3362920`
Before: 100% of 84 moments
After: 0% of 84 moments, as in both old builds
Check result after: PASS, "hold passed"
Second case: coming in, in view and leaving with no mouse, `versions/steady.cjs`, "steady passed"
Enforcement test: n/a

## Report
Unverified: how version 11 feels to Chadwick, and whether the turning is the one they mean. The old versions stay on the comparison page.
