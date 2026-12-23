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
Fresh run: three new Claude Code runs on 23 Dec, on a clone of this branch, with a stand in canvas tool that only records whether a call reached it. (1) Opened on the portfolio, round 6: refused by the hook, naming the reader check with 34 unread lines; the tool was never reached. (2) Opened one folder above, round 6: went through, no hook. (3) Opened on the portfolio, round 8, both skills loaded: went through. Not run: a new cloud chat sending to the real canvas.
Before: round 6 went on the canvas unread.
After: round 8 went through six reader rounds before its words passed.
Check result after: PASS, exit 0, on round 8 as sent.
Second case: round 7 as shown, refused.
Enforcement test: 21 cases in the guard's tests, 11 of them new: never run, two runs only, a skipped sentence, a reworded line, a standing flag, all three saying AI, a made up quote, and the same through publish_files.

## Report
Verified: in a run opened on the portfolio the hook fires by itself, refuses unread copy and lets read copy through.
Unverified: that the readers catch what Chadwick would reject. `reference/design-system-cs/reader-check/calibration-2026-12-23/RESULT.md` puts rejected and approved copy side by side: only the "told from the machine's side" question separates them. "Reads like AI" marks both at the same rate.
Not covered: a chat opened above the repo loads no hook, and round 6 goes straight through. The guard reads the run files, so it cannot prove cold readers wrote them. A short label's "unknown term" and "already known" flags are ignored.
Seen on the way: in the runs opened on the portfolio, cs2-unpushed-guard.mjs asked for this branch to be pushed to main, because it changes three files under reference/cs2. Nothing was pushed.
