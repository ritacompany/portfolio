# Fix: harness rounds 5 and 6 went on the canvas without the reader check

Status: not verified

## Evidence
Bad output: round 6 of the harness, on the canvas 23 Dec, with lines such as "My reviews kept going to problems that should have been caught before the screen reached me". Chadwick: "this reads like ai big time ... i am not sure how this passed the reader check", then "why would you skip the reader check? i literally called that out why did that happen?" Round 7 went up with two standing reader flags and with lines reworded after the last run.
Expected: every version shown has passed three cold readers on its exact words.

## Chain
Input: yes. The readers, the known file and the prompt were all there.
Instruction: yes. `.claude/skills/case-study-canvas/SKILL.md` step 5, and `reference/cs2/reader-check/README.md` ("Copy is ready only when every version reads PASS").
Loaded: yes. The skill was loaded in the same turn as the round 5, 6 and 7 publishes.
Conflict: none found in: case-study-canvas/SKILL.md, reader-check/README.md, `.claude/portfolio-rules.md`.
Enforcement: none, three times over. The canvas guard checked humanizer, copy, headlines and strokes but never the readers. It was wired to the `Artifact` tool while the canvas was being sent with `publish_files`. And this chat opened in `/home/user`, above the three repos, so none of the portfolio's hooks loaded: the transcript has no hook output, and the agent limit in cs2-cost-guard.mjs never fired on turns that passed it. The guard was run by hand.
Check: the session's own gates. The round 2 gates left the readers out, and each later round copied the gates of the one before.

## Causes
- Cause 1: nothing outside the session required the step | For: the guard has no mention of the readers; round 6 passed every gate and guard it was given | Against: none found.
- Cause 2: the gates were copied round to round, so a missing gate stayed missing | For: no harness GATES.md names the readers | Against: rounds 1 and 2 ran the readers with no gate for it, so a gate alone does not explain it.
- Cause 3: the readers were skipped because rounds 3 and 4 changed only the picture, and the habit carried into rounds 5 and 6, which had new copy | For: run folders exist for r1 and r2 and then none until r7 | Against: explains the timing, not why it got through.
History: fixes/2026-11-08-reader-check-fixes-left-unchecked.md (edits after a check) and fixes/2026-12-18-humanizer-skipped-on-rewrites.md (same shape: a step in the text, skipped on a rewrite). Text rules had already failed for this.
Chosen cause: cause 1. The instruction was present and loaded, and it was still skipped.

## Layer
Layer: 4
Why not earlier layers: 1, nothing conflicts. 2, the skill text is right. 3, the step is in the right place in the loop.
Replaces: n/a

## Check
Check: `.claude/hooks/case-study-canvas-guard.mjs` check 7, through `.claude/hooks/lib-reader-check.mjs`. A version is refused unless one run folder holds its exact words, three complete runs, no standing flag and no line all three readers mark as reading like AI. A line in Chadwick's own words can stay when the quote is found in the word record.
Result on bad output: FAIL. Round 6 as shown: "34 line(s) no reader has seen". Round 7 as shown: "11 line(s) no reader has seen". Both exit 2.

## Change
Files changed: .claude/hooks/case-study-canvas-guard.mjs, .claude/hooks/lib-reader-check.mjs, .claude/hooks/tests/case-study-canvas-guard-cases.mjs, .claude/settings.json (the guard also runs on publish_files and edit_version), reference/cs2/reader-check/README.md, reference/cs2/reader-check/extra.md
Instruction lines: +1 / -0
Net growth reason: the README line says where the run files go, since the hook reads them.

## Verification
Fresh run: not done. It needs a new chat opened on the portfolio repo.
Before: round 6 went on the canvas unread.
After: round 8 went through six reader rounds before its words passed.
Check result after: PASS, exit 0, on round 8 as sent.
Second case: round 7 as shown, refused.
Enforcement test: 21 cases in the guard's tests, 11 of them new: never run, two runs only, a skipped sentence, a reworded line, a standing flag, all three saying AI, a made up quote, and the same through publish_files.

## Report
Unverified: that the hook fires by itself. It loads only in a chat opened on the portfolio repo; in a chat opened on several repos at once it does not load and has to be run by hand. The guard reads the run files, so it cannot prove cold readers wrote them. A short label's "unknown term" and "already known" flags are ignored, a choice made during this fix after the section title "The harness" was flagged.
