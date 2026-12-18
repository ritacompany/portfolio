# Fix: the two-beat sentence came back after the reversal fix

Status: not verified

## Evidence
Bad output: set up for AI round 3, version B headline: "I planned for AI to build Mondai's screens from the design system, so every part had to say what it's for and every rule had to give its reason." His words, 18 Dec: "you're still doing the same thing ... It's like that beat thing that sounds so stupid and fake. Like it's like still there and I don't know why".
Expected: the point said once, plainly, with no matched pair of clauses.

## Chain
Input: yes.
Instruction: humanizer covered reversals ("did X and still Y", "X, not Y") and negative parallelism; nothing named two matched clauses with no flip.
Loaded: humanizer ran as the skill on this line in the same turn; the line passed because nothing in it matched.
Conflict: none.
Enforcement: the canvas guard runs `reference/cs2/check-copy.mjs` on every publish, but its REVERSALS list only knew the flip words (still, instead, not).
Check: the independent Sonnet humanizer review saw this headline and ranked B the most proactive; its brief quoted only reversal examples.

## Causes
- Cause 1: the 18 Dec fix encoded instances of the pattern (the flip words) instead of its shape (two clauses with the same build) | For: the earlier fix record says "a new phrasing of the same twist would pass until added", and this is that | Against: none.
- Cause 2: the reviewer brief named only reversal examples, so the reviewer looked for those | For: the review flagged one reversal tail and ranked this line best | Against: a reviewer could still notice rhythm on its own.
History: fixes/2026-12-18-reversal-sentences-not-caught.md (word list for reversals), fixes/2026-12-18-humanizer-skipped-on-rewrites.md. This is the second fix in the same area.
Chosen cause: cause 1; cause 2 is covered by the same check, since the guard runs whatever the reviewer misses.

## Layer
Layer: 4
Why not earlier layers: 1, nothing conflicts; 2, the copy check is the source and is changed here; 3, the step already runs in the right place (every publish).
Replaces: n/a. One humanizer paragraph added so drafts avoid the shape before the guard sees them.

## Check
Check: `reference/cs2/check-copy.mjs` now fails any sentence where two joined clauses open with the same quantifier (every, each, all, no, some, nothing) or share the same "had to / has to / must" frame.
Result on bad output: FAIL. "two-beat sentence (two clauses built the same way): I planned for AI to build Mondai's screens from the design system, so ..."

## Change
Files changed: reference/cs2/check-copy.mjs, .claude/skills/humanizer/SKILL.md
Instruction lines: +1 / -0
Net growth reason: the humanizer paragraph names the shape so a draft avoids it; the guard is what holds it.

## Verification
Fresh run: not done in a fresh session.
Before: B's headline passed the copy check and the canvas guard.
After: the same line fails the copy check, so the guard refuses the publish.
Check result after: PASS on the Master hero (control); PASS on his own edited CS2 copy (COPY_EDITED_BY_CHADWICK_22OCT.md).
Second case: older CS2 drafts are caught too ("nothing tells the user what to do first, and nothing tells them whether what they did counted"; "Some have a predictable schedule and some don't"), the same beat in other words.
Enforcement test: the guard runs this check on every canvas publish; round 4 of set up for AI goes through it.

## Report
Unverified: a fresh session's first draft. The check catches matched clauses that open the same way or share a modal frame; a pair matched only in rhythm ("it reads the brief, it loads the rules") would still pass, so the independent review brief now names the beat as well as reversals.
