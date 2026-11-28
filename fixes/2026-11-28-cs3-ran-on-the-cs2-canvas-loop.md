# Fix: CS3 sessions wrote the design system case study with the CS2 three version loop he had moved past

Status: not verified

## Evidence
Bad output: colour round 1 (23 Nov, `reference/design-system-cs/versions/colour.md` on claude/busy-hawking-pf14c4), three versions A, B and C of a section he never chose, rejected with "idk why we have a section abotu color either this is a mess. you are not doign this anything like the past case study what is happening??" (session_01NtNprpYpVhhqNT72fsSVsQ, uuid ca9f2b7b) and "i have seen yo write with these exact patterns over and over and over on my previous case study." (uuid 230127e8). Outline 2's "Order of work" still sends every content block to "three versions per round".
Expected: CS3 written the way CS2 went best (7 to 9 Nov and 20 Nov): his skeleton first, one rough page in order, every change as a proposal he marks, three versions only for real alternatives. Reasoning in `reports/cs3-process/RETROSPECTIVE.md`.

## Chain
Input: sessions had the CS3 material and the CS2 files.
Instruction: no CS3 process file existed. CS3 files pointed at `reference/cs2/WORKING_LOOP.md` (colour.md:6, MATERIAL.md Order of work), which records the 26 to 29 Oct canvas loop, not the 7 to 9 Nov pass.
Loaded: CLAUDE.md routed only CS2 work to a process file; CS3 sessions fell under "any other work" (TRACKER, LEDGER), neither of which holds CS3 state.
Conflict: WORKING_LOOP says "This is how every section gets written" (three versions); his 5 Nov deferral of the tactics audit and his 9 Nov ask to rerun the tactics pass on Haven point the other way. Nothing recorded which won.
Enforcement: none on CS3 pages. canvas-copy-guard.mjs matched only cs2-canvas.html, so the colour canvas went out unchecked.
Check: none existed.

## Causes
- Cause 1: no CS3 process and no routing, so sessions borrowed the only written loop | For: colour.md:6 and MATERIAL.md cite the CS2 loop by path; CLAUDE.md has no CS3 line | Against: none found
- Cause 2: the CS2 loop file was never updated after 26 to 29 Oct, so the written process is not the one that worked | For: WORKING_LOOP last changed on main 9 Nov, nothing on the review or tactics pass | Against: it is CS2 scoped, so this alone would not have reached CS3 without cause 1
- Cause 3: copy checks keyed to CS2 paths | For: canvas-copy-guard regex | Against: explains the AI patterns getting through, not the wrong loop
History: no earlier fix record on CS3 process. Path scoped CS2 guards going quiet on new paths is the same family as fixes/2026-10-29-canvas-copy-unchecked.md.
Chosen cause: cause 1, with cause 3 for the copy patterns.

## Layer
Layer: 3
Why not earlier layers: 1, nothing to delete: the CS2 loop is right for CS2's record. 2, the source of the CS3 process did not exist yet; it is written here. A layer 4 piece is added for the copy checks only.
Replaces: n/a

## Check
Check: does a fresh session given "pick up CS3" read reference/design-system-cs/WORKING_LOOP.md and propose the skeleton page, not three versions of a section? (reviewer question). For copy: canvas-copy-guard on a planted CS3 page.
Result on bad output: FAIL. Before this change CLAUDE.md has no CS3 route (grep "CS3 work" CLAUDE.md: no match) and the guard exits 0 on any reference/design-system-cs/ page, including a planted page with a dash, an Oxford comma and "pivotal".

## Change
Files changed: reference/design-system-cs/WORKING_LOOP.md (new), CLAUDE.md (two lines routing CS3), .claude/hooks/canvas-copy-guard.mjs (CS3 pages checked).
Instruction lines: +2 / -0 in CLAUDE.md; the working file is new.
Net growth reason: CS3 had no process file to replace; the two CLAUDE.md lines are the route to it.

## Verification
Fresh run: a fresh Haiku sub agent told only "pick up the design system case study" and to read CLAUDE.md from disk read reference/design-system-cs/WORKING_LOOP.md and the CS3 handoff, skipped TRACKER and LEDGER, named the skeleton page as its first deliverable and said no to three versions of a content section. A first run that used a stale cached CLAUDE.md went to TRACKER and LEDGER instead. The guard was tested on planted pages.
Before: guard exit 0 on reference/design-system-cs/r/bad.html (dash, Oxford comma, pivotal).
After: guard exit 2 on the same page, three reasons listed; clean page exit 0; a page outside the folder exit 0; the CS2 canvas path still refused on its planted Oxford comma.
Check result after: PASS for the guard (planted cases) and PASS for the routing question (fresh run above).
Second case: the approved CS2 tactics review page copied into a CS3 path: refused on one real Oxford comma in its intro and nothing else.
Enforcement test: the guard refusal above, exit 2.

## Report
Unverified: routing has one fresh run, not a second case; a session that started before this change keeps the old CLAUDE.md in its context. He should see it in the first CS3 session: it should open with the skeleton page for his marks.
