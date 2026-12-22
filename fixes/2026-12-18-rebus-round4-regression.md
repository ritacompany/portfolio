# Fix: rebus round 4 looked worse than round 3

Status: not verified

## Evidence
Bad output: boards 21 to 30 on the rebus canvas (docs/rebus/canvas/project, commit 0f83780). His words, 18 Dec: "the last batch was like way better, visually speaking. So, I don't know how we lost that in this version." Measured against round 3 (boards 11 to 20) with /tmp scratch script compare.mjs:
- main type size: round 3 runs 42 to 120 px, median about 59; round 4 runs 21 to 106 px, and 6 of 10 boards are at 40 px or under.
- type play: round 3 uses a second typeface on 3 boards and more than one ink colour on 9; round 4 uses one typeface and one ink colour on all 10.
- picture rhythm: round 3 has 1 to 10 placeholders a board and a hero picture 1.4 to 7 times the type size on 6 boards; round 4 has 13 or 14 a board, and on 7 boards the biggest is no bigger than the typical one, so every board reads word, dot, word, dot.
- references: every round 3 title names a reference and borrows its device; no round 4 title names one (list, key, stairs, grid).
Expected: round 4 keeping round 3's reference devices, scale and contrast, with only his tags as words.

## Chain
Input: the 14 tags, all required on every board, four of them 37 to 42 characters long. Long phrases on every board pushed the type down.
Instruction: tool-defaults references/options.md, "Ground the set in three or more real products or patterns ... References give style"; read on 17 Dec, not reopened for round 4.
Loaded: not reopened; round 4 was written from the new constraint alone (only tags, slots between).
Conflict: his round 4 ask ("not like and or anything ever") read by me as no type play at all; it named words, not typefaces, colour or picture size.
Enforcement: none on quality. The round 4 gates checked the words, the slots and the frame only, so all four passed on boards he rejected.
Check: nothing compared round 4 with round 3 or the references before he saw it. Boards were also drawn three or four at a time and looked at as small thumbnails, where round 3 got one full size look each.

## Causes
- Cause 1: round 4 dropped the reference devices and type play. | For: zero second typefaces, one ink colour on all 10, no reference named in any title. | Against: none found.
- Cause 2: every tag on every board, including four long phrases, forced small uniform type and 13 slot beats. | For: 6 of 10 boards at 40 px or under; slot sizes uniform on 7. | Against: board 27 kept big type with the same words, and it still reads as a list.
- Cause 3: gates checked compliance, not quality. | For: G2 to G4 all passed on the rejected boards. | Against: a gate cannot judge taste on its own.
History: fixes/2026-12-17-rebus-options-method.md, cause there was thumbnail reading of the references; the same thumbnail habit returned here in the batch review.
Chosen cause: 1 and 2 together, with 3 letting them through.

## Layer
Layer: 2
Why not earlier layers: layer 1 does not fit; nothing conflicts that one deletion would resolve.
Replaces: n/a

## Check
Check: node /tmp/claude-0/s/078110508237/scratchpad/cv-tools/compare.mjs against the next round, failing a round where under 5 boards name a reference in their title, under 3 boards use a second typeface or a letter swap, under 5 boards have a hero picture 1.4 times the type or more, or the median main type is under 50 px.
Result on bad output: FAIL. Round 4: 0 references named, 0 second typefaces, 3 boards with a hero picture 1.4 times the type or more, median main type 38 px.

## Change
Files changed: none yet. His tag edits (18 Dec) also remove the cause 2 input: three of the four long phrases are gone and the fourth becomes "Pattern finder". The round 5 gates will carry the check above beside the word and slot checks.
Instruction lines: +0 / -0
Net growth reason: n/a

## Verification
Fresh run: not run. Round 5 waits for his go ahead.
Before: round 4 measures above.
After: not run.
Check result after: not run.
Second case: not run.
Enforcement test: n/a

## Report
Unverified: round 5 is the test. Still self run: the check script is mine, so his eye remains the real check.
