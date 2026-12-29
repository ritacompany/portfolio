# Fix: the flat board editor breaks in ways its own checks never tried

Status: not verified

## Evidence
Bad output: "Now it's not letting me hide the grid. Something's really messed up with your coding." In a run of 13 states the grid stayed on in one: `STUCK board put in a group or frame | red pixels 260068 to 260068`. In that state copying did nothing and saving stopped without a word. The eye in the right panel was ignored too.
Expected: the grid hides, copying works and edits save wherever the board sits.

## Chain
Input: yes, the editor's own source was at hand, including its built in copies of the whole file.
Instruction: yes, unlazy asks for gates that can fail honestly.
Loaded: yes, on each turn.
Conflict: none found in: unlazy, code-motion, fix-the-process, CLAUDE.md.
Enforcement: nothing checks that the tests cover states nobody thought of. The gates were written by the one who wrote the code.
Check: random use would have caught it. Sixty random moves found two further faults in the saving within minutes.

## Causes
- Cause 1: the bar looked for the board only at the top level of the page | For: grouping it reproduces the stuck grid every time | Against: he has not said he grouped it, so his own trigger is inferred
- Cause 2: every check walks a path written in advance, so untried states reach him first | For: wrong board selected, white sides, align, margins and this grid were all found by him after a full pass | Against: none found
- Cause 3: edits were rebuilt from a hand written list instead of the whole file | For: random moves 5 and 6 lost copied and grouped layers on reload | Against: he has not reported lost layers
History: no earlier fix record for this tool. Each fault before was patched on its own, with a new scripted path.
Chosen cause: 1 for the stuck grid, 3 for the saving, and 2 for why both reached him.

## Layer
Layer: 2
Why not earlier layers: nothing conflicts, so there is nothing to remove.
Replaces: n/a

## Check
Check: `node check.mjs BUILD stuck`, `monkey N`, `copies` and `rescue` in docs/motion/cs3-harness-scroll/flat
Result on bad output: FAIL. The page before this change stays stuck with the board grouped, and an early build of this change lost layers in random moves 5 and 6

## Change
Files changed: flat/handback.js, flat/keep.js (new), flat/check.mjs, flat/inject.mjs
Instruction lines: +0 / -0
Net growth reason: n/a

## Verification
Fresh run: none. The checks ran in the session that made the change
Before: grid stuck on, copying silent, saving stopped
After: grid hides in every state tried, the bar says so when it has no board, and the whole file is kept
Check result after: PASS for stuck, copies, rescue and ten sets of random moves
Second case: hiding or removing the grid from the right panel, PASS
Enforcement test: n/a

## Report
Unverified: that grouping was what he hit, and that cause 2 is dealt with. The research session started the same day looks for tools that make random and outside checking routine, instead of relying on the author.

## Later the same day
The bar was replaced (flat/board.js). The layout moving on every load came from the old bar forcing the board to 1440 by 900 each time it opened. The new one changes nothing on opening. Checked here, not yet in his browser, so the status stays not verified.
