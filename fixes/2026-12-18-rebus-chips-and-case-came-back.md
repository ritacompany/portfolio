# Fix: chips and mixed case came back in rebus round 5

Status: not verified

## Evidence
Bad output: board 35 (Halo.dc.html) outlines every tag in a rounded loop; board 37 (Mix.dc.html) sets "SysTems thinKer coLLaboRative". His words, 18 Dec: "I told you to stop using the chips idea and you still kept using it regardless"; the mixed case "is weird ... I don't like that at all"; "round three is miles better ... reutilize that approach instead of just building out the previous iteration".
Expected: no outlined loop or pill around any word; all caps throughout; each board built fresh from a reference, as round 3 was.

## Chain
Input: his references and the 11 tags were in hand.
Instruction: his no chips call exists only in chat (17 Dec). grep of docs/rebus for chip or pill finds only the round 1 copy record naming direction B "pills"; nothing a round reads says no chips.
Loaded: nothing to load; the call was never written down.
Conflict: round 2 board 08 (Loops) and round 2 board 01 (Main, mixed case) sat on the canvas as earlier work; round 5 boards 35 and 37 copy their structure. Round 5 rebuilt earlier boards instead of going back to the reference images, which round 3 did (round 3 opened and measured every reference before drawing).
Enforcement: none. The round 5 checks covered words, slots, spill and size; none looked for outlines around words or for case.
Check: nothing before he saw it.

## Causes
- Cause 1: his standing calls live only in chat, so each round rebuilds from the canvas instead of from his decisions. | For: no file records no chips; board 35 copies board 08. | Against: none found.
- Cause 2: round 5 started from earlier boards, not from the references. | For: 35, 37, 39 copy boards 08, 01, 10; no reference image was opened in round 5. | Against: round 5 did name a reference per board.
History: fixes/2026-12-17-rebus-options-method.md (thumbnail reading of the references) and fixes/2026-12-18-rebus-round4-regression.md (round 4 dropped the references). Third fix in this area, so the setup changes rather than adding a rule: his calls move into one brief file that the check script reads.
Chosen cause: 1, with 2 as the route it took.

## Layer
Layer: 2
Why not earlier layers: layer 1 does not fit; nothing written conflicts, the decision was simply missing from every file.
Replaces: n/a

## Check
Check: node scripts/rebus/check-round6.mjs brief, failing any new board with an element that both has a visible border and rounded corners and holds tag text, or with any lowercase letter in its rendered words.
Result on bad output: FAIL on round 5 when pointed at it: Halo has 11 outlined tags, Mix has lowercase letters (run recorded in the reply of 18 Dec).

## Change
Files changed: docs/rebus/BRIEF.md (his standing calls, in his words), scripts/rebus/check-round6.mjs (reads the tag list from BRIEF.md and enforces case, no outlined words, tags, slots, grid start, tall frame).
Instruction lines: +0 / -0
Net growth reason: n/a

## Verification
Fresh run: not run in a fresh context; round 6 is built in this session.
Before: boards 35 and 37.
After: round 6, checked by the script above.
Check result after: see GATES-round6.md.
Second case: not run.
Enforcement test: n/a

## Report
Unverified: a fresh session reading BRIEF.md first has not been tried. The script is still run by me, so his review remains the real check.
