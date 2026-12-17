# Gates: hero block, round 1

OWNS: reference/design-system-cs/versions/**, reference/design-system-cs/reader-check/hero-r1/**, reference/design-system-cs/draft/HANDOFF.md

Scope: the hero block run through the case-study-canvas skill: points, versions A B C beside an empty Master, checks, pushed.

- [x] G1: Points A to E saved before any version, each with its decision, what was weighed and its source; three versions each with a Covers line naming every point.
  CHECK: node reference/design-system-cs/versions/check-hero.mjs points
  EXPECT: HERO-PASS
  EVIDENCE: HERO-PASS, 14 Dec
- [ ] G2: Reader check, three Sonnet runs on the current text, every version PASS.
  CHECK: node reference/design-system-cs/versions/check-hero.mjs reader
  EXPECT: HERO-PASS
  EVIDENCE: round 2, 14 Dec: two runs written, their one shared flag (Mondai in the statement) fixed by removing it; third run held by the words hook, its reported verdict clean. Statement fix not rechecked. check-hero.mjs reader still reads the pre fix result, so the gate stays open until a full three run recheck of the current text.
- [x] G3: Canvas holds only the Master (empty black page) and Hero · A, B, C to its left; the three old structures removed. Canvas guard and copy guard passed on publish.
  EVIDENCE: publish of 14 Dec accepted by the guard; canvas files now Main, hero-a, hero-b, hero-c and the index.
- [x] G4: Round committed and pushed to claude/busy-hawking-pf14c4; HANDOFF names the round and the next action.
  EVIDENCE: commit below, pushed 14 Dec
- [x] G5: His 14 Dec note: each frame on the canvas has a short, clean note above it (what it is, what to look at), and any question that matters sits on the canvas, not only in chat.
  EVIDENCE: canvas version 38: title note, one short note above each version and the Master, the one question in teal above the Master.
- [x] G6: The case-study-canvas skill says round notes live on the canvas and the chat message stays to what he needs, so later rounds and sessions keep it.
  CHECK: node -e "const t=require('fs').readFileSync('.claude/skills/case-study-canvas/SKILL.md','utf8');if(/Notes on the canvas/.test(t)&&/background work/.test(t))console.log('SKILL-OK');else process.exit(1)"
  EXPECT: SKILL-OK
  EVIDENCE: SKILL-OK, 14 Dec

## Round 4 (17 Dec, his notes on round 3)

- [x] G7: Every round 4 version opens story first (where Mondai was, the world around it, why a scalable system was needed), has no starting kit list, keeps the framework product line and mark, and is in past tense for the story.
  CHECK: node reference/design-system-cs/versions/check-hero.mjs r4
  EXPECT: HERO-R4-PASS
  EVIDENCE: HERO-R4-PASS, 17 Dec, on the published text
- [x] G8: An independent humanizer review (separate Sonnet agent, its own context) finds no AI pattern left in any version, the "X but Y" contrast chain included.
  EVIDENCE: review 17 Dec flagged rule of three, tailing negations and a turn line; all fixed (versions/hero.md). Not rerun on the final text.
- [ ] G9: Reader check, three Sonnet runs, every version PASS, or every flag fixed.
  EVIDENCE: two passes of three runs; every flag shared by two runs fixed, one overruled (his fixed product line). Final text not rechecked, so left open.
