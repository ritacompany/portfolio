# Fix: the CS3 outline judge loop stopped and asked him for a yes instead of fixing and re-judging

Status: verified

## Evidence
Bad output: the lead's message of 10 Dec, after the second judge failed: "The agreed rule is that after two failed rounds the decision comes to you." with the box "Should I run a third independent judge on the fixed outline and show it to you only once it passes?". Before that, the Agent call for the third judge was refused: "Three sub-agents already ran this turn (one reader-check round). Combine it with aggregate.py, fix the flags, then one re-check round is allowed."
Expected: the lead fixes what the judge found and re-judges in the same turn until the judge passes, then shows him the outline. He hears about a failing judge only if the fix needs something only he holds. His reply: "It shouldn't take this long in this switch back and forth to get an outline done, so I don't know why you're asking me to do this. Like, if something's not working right, fix it".

## Chain
Input: the lead had the outline, both judge files and every source; the fixes needed nothing from him.
Instruction: `reference/design-system-cs/asks/wave3/LOOP.md` step 2: "Not ready means the outline is revised and judged again before he sees it." His own ask, STANDING-4DEC F5: "When work fails, keep working on it instead of checking in."
Loaded: yes, LOOP.md and STANDING-4DEC were read this session before the outline was written.
Conflict: `asks/APPROVED.md` A3: "the judge rule (two failed rounds on one file goes to him in one line)". It says the opposite of LOOP step 2 and F5 after round two. And `.claude/hooks/cs2-cost-guard.mjs` capped sub-agents at three per turn in total, built for one three agent reader check round, so a loop of one judge at a time hit the cap on its third judge.
Enforcement: the cost guard enforced the stop; nothing enforced carrying on.
Check: none before him. The judge files themselves showed every miss was fixable from the record.

## Causes
- Cause 1: the cost guard counted agents, not rounds, so one judge at a time (judge, fix, judge, fix, judge) was refused at the third judge and the turn had to end on him | For: the refusal text above; the guard's comment says the cap exists for nine reader agents launched together on 3 Nov | Against: the lead could have stopped before the cap anyway
- Cause 2: APPROVED A3's two round rule told the lead to bring a failing judge to him, which beat LOOP step 2 and his F5 | For: the lead's message quotes that rule as its reason | Against: the rule was meant for copy items he had marked twice (RUN-LOOP item 5), not for judges, so the lead misapplied it as much as it misled
History: `fixes/2026-12-04-cs3-copy-before-outline.md` built the outline gate and judge; it never ran a loop past two judges, so the cap was not met. On 3 Dec he said the same thing (F5: "if they failed, why didn't you continue working on them").
Chosen cause: both. Cause 1 made the stop unavoidable in that turn; cause 2 is the stale line that told the lead to stop and ask.

## Layer
Layer: 2
Why not earlier layers: layer 1 alone is not enough because the script stops the loop whatever the docs say; cause 2, the conflict between two lines, is also resolved at layer 1 in his words (APPROVED A3). Cause 2 is a conflict between two lines, so layer 1 resolves it with his own words; cause 1 is a script producing the stop, so layer 2 fixes the script rather than adding a rule about it.
Replaces: n/a

## Check
Check: feed the guard the transcript shape of the failure (three earlier turns of one agent each, then a fourth agent): `python3 mk.py "1,1,1|1" | node .claude/hooks/cs2-cost-guard.mjs pre` (script in the scratchpad test folder, reproduced in Verification).
Result on bad output: FAIL. The old guard (git HEAD) prints "Three sub-agents already ran this turn (one reader-check round). Combine it with aggregate.py, fix the flags, then one re-check round is allowed."

## Change
Files changed: `.claude/hooks/cs2-cost-guard.mjs` (the agent cap now counts a round as the agents launched in one message: at most three a round, six a turn, a second three agent round only after aggregate.py); `reference/design-system-cs/asks/APPROVED.md` A3 (reopened in his words: a failing judge goes back to the lead, never to him on its own).
Instruction lines: +1 / -0 (the A3 reopen paragraph; the hook change is code, its comment rewritten in place)
Net growth reason: the paragraph replaces the effect of the A3 judge rule line, which stays only as the record of what he was told on 2 Dec.

## Verification
Fresh run: the guard run as a separate process on synthetic transcripts, one per case; and the real loop, which ran the third judge in this turn after the fix.
Before: old guard on "1,1,1|1": denied with the three sub-agents message.
After: new guard: "1,1,1|1" allowed; "|4" (four in one message) denied "Three sub-agents are already in this round"; "|3" allowed; "3|1" allowed; "3|3" denied until aggregate.py, "3|3 +agg" allowed; six single agents then a seventh denied "Six sub-agents already ran this turn".
Check result after: PASS ("1,1,1|1" allowed).
Second case: the reader check shape ("3|3") still holds its original limit, so the 3 Nov cost guard is kept for the case it was built for.
Enforcement test: "|4" and the seventh agent are blocked, shown above.

## Report
Unverified: none for the guard. The A3 change is a resolved conflict in his words; it is proven only by the lead carrying the loop to a passing judge without asking him, which this turn does.
