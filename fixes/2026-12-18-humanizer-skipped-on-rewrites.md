# Fix: copy went on the canvas without a humanizer pass on the lines that changed

Status: not verified

## Evidence
Bad output: "Set up for AI" round 1, published 18 Dec with lines rewritten after the reader check that no humanizer pass saw: "It looked like the system without really using it.", "Tokens followed.", "The rules are mine, written from my own corrections." He asked "Did you use humanizer on these??" and then "humanier should always be used i thought we already had tht set up".
Expected: every line on the canvas has been through humanizer, run as the skill, after its last change.

## Chain
Input: yes, the humanizer skill was available.
Instruction: yes. `.claude/skills/case-study-canvas/SKILL.md` step 5, "humanizer run as the skill on every line", and his CLAUDE.md copy rule.
Loaded: the canvas skill was loaded; humanizer ran only as a sub agent's review of the first draft, never as the skill in the turns that rewrote and published.
Conflict: none found in the canvas skill, CLAUDE.md or `.claude/portfolio-rules.md`; the sub agent review read as if it covered the step.
Enforcement: none. The canvas guard checked dashes, capitals, headline length and the hero line, not humanizer.
Check: none before he saw it.

## Causes
- Cause 1: the step lives only in instruction text, and later rewrites in a new turn skipped it | For: the guard had no humanizer check; the rewrites happened in notification turns with no Skill humanizer call | Against: none found.
- Cause 2: the independent review was taken as the pass | For: the versions file recorded "humanizer review applied" before the later rewrites | Against: on its own this would not stop a pass in the next turn.
History: his 3 Dec message ("it looks like you didn't use humanness") and 17 Dec ("did you not use humanizer like you're supposed to always do") report the same failure; the rule existed both times, so another rule repeats a failed experiment.
Chosen cause: cause 1. The instruction existed and failed three times; nothing outside the agent held it.

## Layer
Layer: 4
Why not earlier layers: 1, no conflicting source; 2, the skill text is right; 3, the step is in the right place in the loop.
Replaces: n/a

## Check
Check: `.claude/hooks/case-study-canvas-guard.mjs` check 1b: a publish that sends any artboard is refused unless Skill humanizer was called in the same turn (since the last user entry that is not a tool result or meta).
Result on bad output: FAIL. Run on this session's transcript at his "humanier should always be used" turn, before any humanizer call: "Humanizer has not run as the skill in this turn", exit 2.

## Change
Files changed: .claude/hooks/case-study-canvas-guard.mjs
Instruction lines: +0 / -0
Net growth reason: n/a

## Verification
Fresh run: not done in a fresh session.
Before: the guard let the round 1 publish through with unreviewed lines.
After: the guard refuses a publish in a turn with no humanizer skill call.
Check result after: PASS, exit 0, on the transcript cut just after the 18 Dec humanizer skill call.
Second case: not run.
Enforcement test: refused (exit 2) on the current turn before humanizer was loaded.

## Report
Unverified: a fresh session's first publish. The guard proves the skill was loaded in the turn, not that every line was rewritten by it; a line edited after the load in the same turn still passes.
