# Fix: CS3 outline tactics were picked by feel, one or two per section, with neither bank walked in full

Status: not verified

## Evidence
Bad output: reference/design-system-cs/asks/wave4/OUTLINE.md, working outline, section lines such as "3. The system he designed, in one view. ... Tactic: cs-t38 The curse of knowledge with re-t37 Show the artifact, skip the adjective." and "6. His standard, held by checks and by his review. ... Tactic: cs-t27 Put the agent in the sentence with cs-t03 Qualify the scope, keep the commitment." No file records which other entries were weighed, why these won, or how each fails here. The 8 sections name 16 picks (15 distinct ids); 2 come from the reader effect bank.
Expected: per unit (the whole case study, each section, each line that carries the skim path), every entry of both banks screened with a reason, the fits weighed against each other and against plain writing, the pick recorded with why it is here, what the reader gets, the asks it serves, its failure line applied and the runner up; anti entries read as checks. His review notes on the outline (wave4/review/NOTES-r1.md) ask for exactly this on four parts.

## Chain
Input: the lead had both banks and read them ("both tactic banks" is in the outline's preface).
Instruction: the only instruction was the bank's own note ("one deliberate move per section, written down with the reason") and outline mode's rule that each section name a cs-t or re-t id (asks/loop/check.mjs, outlineMode).
Loaded: the banks were read; no file said how to choose among 93 entries or at which levels.
Conflict: none found in: case_study_tactics.html header, tactics_bank.html footer, wave3/LOOP.md, case-study-rules.md, CS2 WORKING_LOOP.md.
Enforcement: check.mjs outline passes on any one id per section, so a section with an unweighed pick passes the stage gate.
Check: nothing compared the pick with the rest of the banks; the judge files check his asks, not tactic choice.

## Causes
- Cause 1: no method existed for choosing at levels, only a "name a tactic" slot | For: check.mjs requires any id; no doc says how to weigh 93 entries; Haven and CS2 walks did a whole page walk, never per section or concept | Against: Haven's walk did screen every entry once and its picks were accepted 19 of 21, so a full walk was known.
- Cause 2: the full walk existed as prior art but was not wired into the CS3 loop, so the lead chose the cheaper path | For: CS3's loop (wave3/LOOP.md, loop/check.mjs) never names the Haven walk or its walk-check.mjs | Against: a lead could have copied it unprompted.
History: no earlier fix record on tactic choice. The Haven walk-check.mjs (9 Nov) proved one verdict per entry for one page, not per unit.
Chosen cause: both, and they compound: no per unit method, and the gate only asked for an id. The fix gives the method one home and makes the gate require its walk.

## Layer
Layer: 4
Why not earlier layers: 1 nothing conflicts; 2 the source (check.mjs) is changed too, but a check alone needs a format to check, so the walk format and script come with it; 3 moving the bank note would still leave it as text the lead can skip.
Replaces: n/a

## Check
Check: node reference/design-system-cs/asks/loop/check.mjs outline reference/design-system-cs/asks/wave4/OUTLINE.md (now runs docs/tactics/tactics.mjs check on TACTICS-OUTLINE.md beside the outline)
Result on bad output: FAIL OUTLINE.md: no tactics walk beside it (TACTICS-OUTLINE.md); every unit screens both banks first (docs/tactics/PROCESS.md). Before the change the same command printed OUTLINE OK.

## Change
Files changed: docs/tactics/PROCESS.md (new), docs/tactics/tactics.mjs (new), docs/tactics/gates.mjs (new), docs/tactics/GATES.md (new), reference/design-system-cs/asks/loop/check.mjs (outline mode requires the walk; selftest clean outline gets a concept tactic and a fixture walk; two new planted faults), CLAUDE.md (one pointer line)
Instruction lines: +93 / -0 (PROCESS.md, new; CLAUDE.md +2 pointer lines)
Net growth reason: a new process with no earlier home; PROCESS.md is its one home and every other file points to it. CLAUDE.md gains one pointer line.

## Verification
Fresh run: three fresh Sonnet agents given PROCESS.md and the task. Run 1 walked CS3 section 6 and its headline (tactics-dryrun/TACTICS-DRYRUN-r1.md). It exposed a second failure: the headline pick, cs-t36 Headings that argue, breaks his headline rule (reference/cs2/HANDOFF.md) and both earlier walks had ruled it out. Fix at layer 2 and 4: docs/tactics/standing.json, prefilled by the scaffold and enforced by the check. Run 2, fresh, walked the same part (TACTICS-DRYRUN.md). A fourth fresh agent did the blind reader step from BLIND-INPUT files only.
Before: OUTLINE.md section 6 "Tactic: cs-t27 Put the agent in the sentence with cs-t03 Qualify the scope", nothing weighed. Run 1 headline: "Pick: cs-t36 Headings that argue".
After: run 2 section 6 "Pick: cs-t02 State the warrant", 93 entries screened, 14 FIT weighed, runner up cs-t26, blind reader agreed. Run 2 headline: cs-t36 ruled RULE from standing.json, "Pick: cs-t27 Put the agent in the sentence", blind reader agreed.
Check result after: TACTICS OK on TACTICS-DRYRUN.md. Run 1 now fails the same check on the two standing rulings and 24 LEVEL reasons.
Second case: section 7 and its caption (TACTICS-DRYRUN-s7.md), fresh agent: TACTICS OK; the blind reader chose the runner up on section 7, resolved in the walk.
Enforcement test: node docs/tactics/gates.mjs enforce printed ENFORCED OK: the outline check fails for want of the walk, and the CS3 stage gate hook, run in a copy of the repo where the outline is marked approved, blocks a write to PAGE.md with exit 2 naming the missing walk.

## Report
Unverified: the independent scorer for O6 (is each pick the best) was held by the repo's cost guard (six agents per turn); its brief is tactics-dryrun/SCORER-BRIEF.md and it runs on the next turn. SCORE.md holds the script and lead scores, marked as not independent. Not run fresh: the concept level and the --outline link (selftest only). No script proves a pick is the best one.
