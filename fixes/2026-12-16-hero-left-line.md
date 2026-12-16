# Fix: CS3 hero left line described the project instead of the product, twice

Status: not verified

## Evidence
Bad output: round 1, "Designed as a system that people and AI can both build Mondai's screens from."; round 2, "Designed as a startup's design system, for the designers and AI agents who build its screens." Neither had the Mondai mark above it; round 1 had an empty dashed box there.
Expected: the framework page's own line, word for word, under the Mondai mark: "Designed as an AI guide for newcomers from underrepresented backgrounds finding their way into tech." (site/mondai/framework/index.html line 45, mark at line 44).

## Chain
Input: yes. The framework page and its line were in the repo and were read this session (hero extract of site/mondai/framework/index.html).
Instruction: partly. synthesis/HIS-PATTERN.md line 56 says the left line "says what the thing is and who it is for" and quotes both shipped lines; the skill's hero anatomy said "a heading 24 statement on the left" with no word on whose line it is.
Loaded: yes, both were read before drafting.
Conflict: yes. CLAUDE.md "Never borrow Mondai's mission, audience or product framing as a claim about who he is" and HIS-PATTERN line 152 "one 'Designed as' line" for the CS3 hero, plus point E in versions/hero.md, which I wrote as "says what the system is for". Together they steered the line toward the project.
Enforcement: none. The canvas guard checked dashes, capitals and headline length, nothing about the hero line or mark.
Check: none would have caught it before he saw it.

## Causes
- Cause 1: the anatomy never said the left line is the product's line, so "the thing" was read as the case study's subject | For: HIS-PATTERN line 56 and the skill anatomy are both silent on product versus project; I wrote point E as "what the system is for" | Against: both shipped lines were quoted, and both describe the product.
- Cause 2: the CLAUDE.md rule against borrowing Mondai's framing pushed away from the product line | For: that rule is injected every turn and the line is Mondai's product description | Against: the framework page, which he shipped, uses exactly that line, so the rule is about his positioning, not the hero line.
History: his 15 Dec note named the left line as "what the product is" and round 2 still missed it, because the skill line I added ("says what the product is") was itself ambiguous. That rule was tested and failed in one round.
Chosen cause: cause 1, with cause 2 as the pressure that made the ambiguity resolve the wrong way. The round 2 failure shows that more wording alone does not hold.

## Layer
Layer: 4
Why not earlier layers: 1, the conflict is resolved in the skill line but the line alone already failed once; 2, the source (the framework line) is correct, the problem was copying it; 3, the step is already in the right place in the anatomy.
Replaces: n/a

## Check
Check: .claude/hooks/case-study-canvas-guard.mjs, section 5: a hero artboard on a CS2 or CS3 canvas must contain the framework page's "Designed as" line (read from site/mondai/framework/index.html) and the Mondai mark.
Result on bad output: FAIL. Run on the round 2 hero-a: "hero-a.dc.html: the hero's left line must be the framework page's product line, word for word" and "the Mondai mark (site/assets/ui/mondai-mark.svg) goes above the hero's left line", exit 2.

## Change
Files changed: .claude/hooks/case-study-canvas-guard.mjs (check 5); .claude/skills/case-study-canvas/SKILL.md (hero anatomy line rewritten in place); reference/design-system-cs/versions/hero.md (round 3).
Instruction lines: +0 / -0 (the anatomy line was rewritten, not added to)
Net growth reason: n/a

## Verification
Fresh run: not done. The fix was made and the heroes regenerated in the same context that found it.
Before: "Designed as a startup's design system, for the designers and AI agents who build its screens."
After: "Designed as an AI guide for newcomers from underrepresented backgrounds finding their way into tech." under the Mondai mark, on all three versions.
Check result after: PASS, the guard exits 0 on the round 3 hero-a and the canvas publish of 16 Dec (version 42) went through it.
Second case: not run (no other Mondai hero is being drafted).
Enforcement test: the guard blocked the round 2 hero-a (exit 2, both messages above).

## Report
Unverified: a fresh session drafting a Mondai hero from the skill alone has not been run. The guard now blocks a publish that misses the line or the mark, so a miss cannot reach the canvas, but whether a fresh session writes it right first time is not shown.
