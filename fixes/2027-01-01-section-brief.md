# Fix: case study sections get written before anyone has said what the section is for

Status: not verified

## Evidence
Bad output: harness round 8, the opening: "So we set up a harness, which gives AI our rules and checks what it makes." then "There are ten parts to it." and ten names. Chadwick: "we talk about parts of the harness but never introduce it as a concept as a whole" (11 Dec) and "That section is way too blank" (30 Dec).
Expected: a section a stranger can follow: what the thing is, why it's there, what happens and what he does. Round 9 did that, written from a one page brief, and he said it seemed better than usual.

## Chain
Input: partly. His words and the facts were in the repo. What the section had to do for a reader was not written down anywhere before round 9.
Instruction: no. Step 3 of `.claude/skills/case-study-canvas/SKILL.md` asked for a list of decisions. Nothing asked what the section is for.
Loaded: yes, the skill was loaded for the rounds that failed.
Conflict: step 3 itself pointed the writer at decisions and sources first.
Enforcement: none for the points, and none for a brief, which did not exist as a step.
Check: none. The reader check asks whether lines can be followed, not whether the section does its job.

## Causes
- Cause 1: the writer starts from facts and decisions, with no statement of what the section is for | For: the round 9 brief is the clearest difference on record; fixes of 26 Oct, 28 Oct and 3 Dec each found the same gap; the framework's Pathway and Start of week rounds turned on it | Against: one good section; a small test of a stated reader job showed no gain (reports/cs3-harness-output-audit)
- Cause 2: luck, or the look of the page | For: he praised it after the look was fixed | Against: he says his remark was about the words
History: 26 Oct, 28 Oct and 3 Dec each added a check or an input for one case study. None made the purpose of a section a written step for all of them.
Chosen cause: cause 1. It explains the older failures as well as this one.

## Layer
Layer: 4
Why not earlier layers: 1, nothing to delete fixes it; 2 and 3, step 3 is rewritten so the brief comes first, but text alone can be skipped, so the guard holds it.
Replaces: step 3's opening, a list of decisions

## Check
Check: `.claude/hooks/lib-brief-check.mjs`, run by the canvas guard on every version sent: the block has a brief with all four lines, and it quotes something he really said.
Result on bad output: FAIL. "no brief for "The harness""

## Change
Files changed: `.claude/skills/case-study-canvas/SKILL.md` (steps 3 and 7, Copy), `.claude/hooks/lib-brief-check.mjs`, `.claude/hooks/case-study-canvas-guard.mjs`, `.claude/hooks/lib-reader-check.mjs` (two exports), the guard's tests, `reference/design-system-cs/handoff-pickup/PROCESS-NOW.md`
Instruction lines: +8 / -3
Net growth reason: the brief's four lines are a form to fill in, and the guard reads them.

## Verification
Fresh run: three fresh helpers followed the skill up to step 3 on leadership sections, in throwaway copies. Nothing they wrote is used.
Before: no brief, a list of decisions
After: "Deciding what gets built next", where he had said what the story is: no question asked, and the brief quotes "The real story is about the deadline of an event and putting something together to focus on what matters most while still hitting the goal."
Check result after: PASS
Second case: "Hiring designers", which he has not talked about: it stopped and asked what the section is for. "How I work with AI", where he had floated two directions and settled neither: it asked him to choose.
Enforcement test: the guard refuses a version with no brief, a brief for another block, an empty line or a quote he never said. Tests print CASES_OK.

## Report
Unverified: that the writing comes out better. Only he can judge that. Use it on the next two sections: if he likes both within two rounds, keep it. If not, take it out.
