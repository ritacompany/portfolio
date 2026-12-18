# Fix: reversal sentences reached the canvas though they are on his rejected list

Status: not verified

## Evidence
Bad output: set up for AI, 18 Dec: "Screens AI built could pass every check I had and still not look like Mondai, because the system never said what each part was for."; "One agent's screens passed every check I'd written, and they still had buttons Mondai has never used."; "...so it copied the look instead." His words: "it's doing that certain type of writing where it's like this, but this, this, but this" and "it's already on my rejected list, a reversal sent. So, why is that not being caught".
Expected: at most one twist in a block; problems said plainly.

## Chain
Input: yes.
Instruction: only in `.claude/skills/about-page/SKILL.md` line 55 ("reversal sentences, meaning state a thing then negate it"). Not in the case-study-canvas skill, the case study rules, humanizer or the copy check.
Loaded: the about-page skill is not loaded for case study work, so the rule was never in front of the writer.
Conflict: none; the rule was simply absent where case study copy is written.
Enforcement: none. `reference/cs2/check-copy.mjs`, run on every canvas publish, had no reversal pattern; humanizer lists "not X but Y" only.
Check: none.

## Causes
- Cause 1: the rule lives in a skill that case study work never loads | For: grep finds "reversal" only in about-page/SKILL.md | Against: none.
- Cause 2: humanizer's list misses the "did X and still Y" shape | For: two humanizer passes, one independent, did not flag it | Against: humanizer does catch "not X but Y".
History: he rejected reversal sentences for the About page; the same shape came back in CS3 headlines on 18 Dec.
Chosen cause: both; the fix that covers both is a check every canvas publish already runs.

## Layer
Layer: 4
Why not earlier layers: 1, no conflict to remove; 2, the copy check is the source and is changed here; 3, moving the rule into another skill is still text an agent can skip.
Replaces: n/a

## Check
Check: `reference/cs2/check-copy.mjs` REVERSALS: fails when two or more distinct lines state a thing and flip it ("and still", "still not", "X, not Y", "... instead."). The canvas guard runs this check on every publish.
Result on bad output: FAIL. "reversal sentences on 3 lines (state a thing, then flip it): line 1 \"... instead.\"; line 3 \"and still\"; line 4 \"and still\". One twist at most."

## Change
Files changed: reference/cs2/check-copy.mjs
Instruction lines: +0 / -0
Net growth reason: n/a

## Verification
Fresh run: not done in a fresh session.
Before: the set up for AI text passed the copy check.
After: the same text fails it on three lines.
Check result after: PASS on the approved hero A text (no reversal), the control that must still pass.
Second case: shipped CS2 copy: one real twist in the page ("gets Rollover instead"), plus two hits in file notes, not page copy; a single block with one twist passes.
Enforcement test: the guard calls this check on every publish; the current text would be refused.

## Report
Unverified: a fresh session's first draft. The patterns catch the shapes seen so far; a new phrasing of the same twist ("yet it", "only to") would pass until added.
