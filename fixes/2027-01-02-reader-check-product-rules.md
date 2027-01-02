# Fix: the reader check passes lines that only make sense if you know the product

Status: verified

## Evidence
Bad output: round 10 draft 4, section 2: "In Mondai, the hours someone has in a week affect their target date, their pace and what we plan for each week." Chadwick, 2 Jan: "why would the reader know what a target date base date is? None of that. If they haven't read the other case study". He also said "your reader check is like not good".
Expected: a line in this case study that needs nothing from the framework case study, and a reader check that flags one that does.

## Chain
Input: no. The reader's known facts (`reader-check/harness-r9/known.md`) hold nothing about the weekly planning, so the readers had what they needed to flag it.
Instruction: yes, but it points away from this. Q2 in `reference/cs2/reader-check/prompt.md` asked only about "a product specific term" and added "Common words a general reader knows are not product terms". Target date, pace and hours are common words.
Loaded: yes, the three readers read the prompt.
Conflict: inside Q2 itself, the second sentence cancels the first for a phrase made of common words.
Enforcement: the canvas guard needs a pass before the canvas. Nothing covers words shown in the chat, and draft 4 was shown there before any reader saw it.
Check: none. Run on the bad lines, the readers passed them (`reader-check/harness-r10/draft-first/`, V2.S8 and V2.S9).

## Causes
- Cause 1: Q2 excludes common words, so a product rule written in plain words passes | For: 0 of 3 readers flagged the line with the old wording and 3 of 3 with the new | Against: none found
- Cause 2: the draft was shown before the readers ran | For: true of drafts 1 to 4 | Against: the readers would have passed this line, so running them first would not have caught it
History: `fixes/2026-10-26-reader-check-unstable.md` made the verdict steady and `fixes/2026-12-23-reader-check-skipped.md` made it required. Neither touched what Q2 counts.
Chosen cause: cause 1.

## Layer
Layer: 2
Why not earlier layers: 1, deleting the sentence on common words alone would flag ordinary words; the question had to say what does count.
Replaces: the Q2 question and its sentence on common words

## Check
Check: the three run reader check on the same section, aggregated: Q2 stands on the line about hours, target date and pace.
Result on bad output: FAIL, as in it did not catch it: no flag from any of the three readers before the change

## Change
Files changed: `reference/cs2/reader-check/prompt.md` (Q2)
Instruction lines: +2 / -2
Net growth reason: none

## Verification
Fresh run: three new readers with the changed prompt (`reader-check/harness-r10/draft-second/`).
Before: V2.S8 and V2.S9 passed, 0 of 3
After: the same two lines are V2.S2 and V2.S3 there, flagged by 3 of 3, along with the line that depends on them
Check result after: PASS
Second case: the round 9 opening (V3) and the new draft (V1) in the same run. Neither got a new Q2 flag, so the question does not flag ordinary copy.
Enforcement test: not changed. The canvas guard already refuses copy the readers have not passed.

## Report
Unverified: none

Still open, outside this fix: nothing stops a draft being shown in the chat before the readers see it. The change is on `claude/cs3-what-the-harness-is` only, so other case study chats still use the old question.
