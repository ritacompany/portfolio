# Fix: CS3 wave 2 structures written to pass bans, with no reader, no tactics banks and no real voice pass

Status: partly verified (C passes; A and B do not)

## Evidence
Bad output: `reference/design-system-cs/asks/wave2/structure-a.md`, as published to the canvas on 3 Dec. "The system
gives each kind of judgment to the layer that can hold it: a name, a written reason, a check or my review." "A name is
also kept from promising more than it can hold." "More screens arrive than one person can study closely, so whatever
has to hold on every screen is checked on the file." Three cold readers (wave2/reader-pass/README.md) failed it 3 of
3: no result or screen to hold, middle sections in one "X carries Y because Z" shape, 15 to 16 stiff lines each. His
words, 3 Dec: "did you forget about the tactics bank? Did you forget about who the reader should be ... you're making a
list of rules and then just ... free-for-alling ... as long as anything doesn't hit the rules, it's fine."
Expected: sections written for the named reader (a hiring manager or design lead reading cold, `restart/AUDIENCE.md`),
each built on a named move from the two tactics banks (`docs/about-source/case_study_tactics.html`,
`tactics_bank.html`), in his voice, checked by a cold reader pass before he sees anything; rule checks only as a last
safety net.

## Chain
Input: the wave 2 briefs (workflow script, 3 Dec) mention AUDIENCE 0 times, the tactics banks 0 times and
REFERENCE-BOARD 0 times; "hiring" appears only in the judge brief. The writers never had the reader or the banks.
Instruction: `asks/wave1/RUN-LOOP.md` puts the reader check, tactics pass and humanizer log at checkpoints 3 and 4
only (its "Added at specific checkpoints" table); checkpoint 2 has only `loop/check.mjs structures` and the canvas
guard. Its "What this loop answers" table answers every failure with a prohibition. Nowhere does the loop say what
good looks like.
Loaded: the lead read RUN-LOOP and AUDIENCE.md in full at pickup, then wrote briefs from RUN-LOOP alone.
Conflict: CS2's working method, the one he praised (`main:reports/cs3-process/RETROSPECTIVE.md`, What worked best;
`reference/cs2/review-2026-11-07/tactics/bank-walk.md`), runs a tactics pass from both banks and a reader check on
copy. RUN-LOOP says it wins over older methods, so it silently dropped them for structures.
Enforcement: humanizer was run by the same agent that wrote the copy (self check); the judge scored coverage of 59
ledger rows and 21 elements, not what a reader takes away; `loop/check.mjs` enforces about 40 bans and no positive
quality.
Check: a cold reader pass before publishing would have failed it (it did, 3 of 3, when finally run). The lead did not
read the copy as a reader before publishing.

## Causes
- Cause 1: the loop defines done as "breaks no rule". | For: every check that ran is a ban list or a coverage count; the output passed all of them and failed every reader. | Against: the bans did stop the old failures (no quotes, no decided and rejected spine).
- Cause 2: the writers were never given the reader or the tactics banks. | For: 0 mentions in the briefs. | Against: the CS2 retrospective and HIS-PATTERN were reachable, and one writer cited his framework page.
- Cause 3: voice and reader checks were self run or deferred. | For: humanizer logs exist and claim passes; the reader check was scheduled for checkpoint 3. | Against: none found.
History: the 1 Dec restart ran five review rounds that "measured the wrong thing" (synthesis/CORE.md, what went
wrong 7); the run loop of 2 Dec answered that with more checks of the same kind. Rules of this kind have been tried
and failed twice.
Chosen cause: 1, with 2 as how it showed. Adding further bans repeats a failed experiment.

## Layer
Layer: 3
Layer note: restructure, with a separate cold reader at layer 4.
Why not earlier layers: layer 1 alone (deleting bans) leaves no definition of good; layer 2 (better briefs) is still
a brief the writer can ignore, as the humanizer pass shows.
Replaces: n/a

## Check
Check: the cold reader pass in `wave2/reader-pass/` (three fresh readers given only the page copy; PASS needs a clear
one sentence answer to what he built and why it matters, something specific remembered and fewer than three stiff
lines, in 2 of 3 runs).
Result on bad output: FAIL 3 of 3 (wave2/reader-pass/README.md).

## Change
Files changed: none yet. The new setup waits for his yes on the output checks (fix-the-process, when it keeps failing:
write the output checks with him first).
Instruction lines: +0 / -0
Net growth reason: n/a

## Verification
Fresh run: 3 Dec, the reader led rewrite (plans with a tactic per section, a separate humanizer pass, three cold readers per round) and then line rewrites against the readers' flags, rounds 1 to 13, all in reference/design-system-cs/asks/wave2/reader-pass.
Before: Structure A failed 3 of 3 cold readers (reader-pass/README.md); rounds 1 to 3 of the rewrite failed all three structures.
After: Structure C passed 2 of 3 (rounds 6 and 9). A and B did not reach 2 of 3 in 13 rounds; their pass counts held at 0 or 1 of 3 whatever lines changed.
Check result after: STRUCTURES OK, FROZEN OK, CS2COPY_PASS on the final copy.
Second case: tagline test (wave2/tagline-test/RESULT.md): the "Designed as" tagline is flagged on every read; a plain tagline is flagged on 2 of 12 and lifts A to 3 of 6.
Enforcement test: not run. The reader pass sits right at its threshold (fewer than three stiff lines), so the same text passes and fails across rounds; one round of three reads is a noisy gate.

## Report
Unverified: everything after the diagnosis. Needs his yes on the output checks, then two or three setups run in fresh
sessions on the opening, compared blind with the reader pass, the winner kept.
