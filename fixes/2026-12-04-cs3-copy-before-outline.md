# Fix: CS3 page copy was written and polished before an outline built from the research existed

Status: not verified

## Evidence
Bad output: the wave 2 structures on the canvas (version 34) and the outlines from them in chat on 4 Dec, e.g. A: "1. Button widths: agents shrank 80 of 145 buttons to fit their labels, so I wrote the widths down. 2. Colour names: a colour called Text/Placeholder was on 213 layers and only 2 were placeholders". No opening or problems set up, every section a fault then its fix, his design reduced to "calls a designer makes without thinking", and a structure (C) he could not read as a case. His reply: "I'm still not seeing what we're opening up on ... what the problems are ... I don't understand any of these as a case."
Expected: an outline in chat first, built from all the research (his shipped pages, the reference studies, the audience file, the core), that argues one thing, sets the problems up as conditions before any of his work, shows his system as his design, and ties each part to a problem; copy only after his yes.

## Chain
Input: the material existed (HIS-PATTERN, REFERENCES with three seeds, NEW-REFERENCES, AUDIENCE with "what he rejected", CORE-2). The wave 2 rewrite brief named AUDIENCE, the tactics banks, APPROVED, CORE-2 and FRAMING, but not HIS-PATTERN or the reference seeds; nothing required one connected outline.
Instruction: AUDIENCE implication 9 ("show the outline of the concept before any detail"), the case-study-canvas skill (points before versions) and RUN-LOOP stage 4 (sections at the idea level first). RUN-LOOP lines 149 to 150: "a reader PASS is an input to the judge, never the verdict."
Loaded: read at pickup (READBACK-2 graded 16 of 16), then not reread when the rewrite and the 13 reader rounds were planned.
Conflict: the lead's own GATES-REWRITE.md G1 made "AGGREGATE: PASS" from the cold readers the stop condition, which contradicts RUN-LOOP 149 to 150 and pulled every line toward small concrete anecdotes (the readers' "something specific to remember").
Enforcement: none. Every rule above is text the lead was told to follow; nothing stopped copy being written, rendered or published without an approved outline.
Check: none on the outline. check.mjs checked copy form (structures, frozen, dashes), never whether a page argues something, sets up its problems or draws on the research.

## Causes
- Cause 1: no stage gate between outline and copy, so copy was written first and the story was never settled | For: wave 2 went straight to full page copy on the canvas; he had said "Detail before the outline" was rejected (AUDIENCE) and repeated it today | Against: the 1 Dec loop did have an idea level stage, so the order was written down
- Cause 2: the reader pass was made the stop condition, so 13 rounds of line edits optimised for cold reader taste instead of the approved core | For: G1 in GATES-REWRITE; round reports reward concrete fault stories; the tally shows pass counts moving at random while copy drifted to fault then fix | Against: the drift to anecdotes started in the round 1 writer brief, before the reader loop
- Cause 3: the research was never joined into one map, each pass worked from a slice or a summary | For: the wave 2 brief omits HIS-PATTERN and the seeds; the fresh run today, made to read them, produced a connected outline first time | Against: the files had been read at pickup
History: fixes/2026-12-03-cs3-wave2-rules-not-reader.md diagnosed "rules, not reader" and added the reader pass and tactics as text; that fix became cause 2. RUN-LOOP 149 to 150 already said readers are not the verdict and was skipped. Both are tested and failed text rules.
Chosen cause: cause 1, with cause 2 riding on it: without a gate, the nearest measurable signal (readers) became the target. A gate before copy removes the place cause 2 operated, and the outline check makes cause 3's join a required, checkable output.

## Layer
Layer: 4
Why not earlier layers: 1, the conflict (G1 against RUN-LOOP 149) is resolved too, but deleting it alone leaves nothing stopping the next lead; 2, no single template or script produced the drift; 3, the order is already written in RUN-LOOP and was skipped, so moving text again repeats a failed experiment.
Replaces: n/a

## Check
Check: node reference/design-system-cs/asks/loop/check.mjs outline <file> (argument, repeatable thing, 5 or more sections, three or more problems set up before any tagged part, two or more tagged parts, every section draws on the research and not only the core, no section title built on a fault, hero credits him with designing and building the system, nothing credits AI with creating it). Self test: outline caught 10 of 10 planted, clean copy passes (SELFTEST OK). Gate: .claude/hooks/cs3-stage-gate.mjs blocks writes, renders and canvas publishes of CS3 page copy unless APPROVED.md has an Outline entry whose file passes the check; .claude/hooks/tests/cs3-stage-gate-cases.mjs prints CASES OK (6 blocked, 4 allowed). Added after his question on 4 Dec ("it's more than just the research ... everything I've talked about"): the gate also requires a separate judge's file for the approved outline that names every row of ASKS.md, every STANDING-*.md ledger (his 3 and 4 Dec messages are now STANDING-4DEC.md, copied by script, ASKS OK) and ELEMENTS.md with a ready verdict; tested: an approved but unjudged outline is blocked.
Result on bad output: FAIL. wave3/OUTLINES.md: FAIL no "Argument:" line; FAIL section 1 (Opening) has no "Draws on:" line. wave3/OUTLINES-2.md: FAIL no "Argument:" line. wave2/structure-a.md: FAIL 0 numbered sections; FAIL no section sets up three or more problems.

## Change
Files changed: reference/design-system-cs/asks/loop/check.mjs (outline mode and self test), .claude/hooks/cs3-stage-gate.mjs (new), .claude/hooks/tests/cs3-stage-gate-cases.mjs (new), .claude/settings.json (hook registered), reference/design-system-cs/asks/wave3/LOOP.md (new), reference/design-system-cs/asks/READING-GUIDE.md (one pointer line), reference/design-system-cs/ANSWERS.md (item 17, authorship)
Instruction lines: +7 / -0
Net growth reason: LOOP.md's four steps and the reading guide pointer are the only instruction text; they name the gate and the check so a new lead knows why it is refused. The rule itself now lives in the hook and the check, not in text.

## Verification
Fresh run: a fresh Opus subagent given only the repo and "produce the outline for the CS3 page", told to start at READING-GUIDE.md. It found LOOP.md, read the listed research in full and wrote reference/design-system-cs/asks/wave3/fresh-run/OUTLINE-FRESH.md without opening the lead's outline.
Before: "1. Button widths: agents shrank 80 of 145 buttons to fit their labels, so I wrote the widths down."
After: "Argument: when AI builds a product's screens, a design system has to carry its own meaning and its owner's standard, and Mondai's system was designed to do both". Section 2 "Where Mondai stood" sets up four conditions as numbered cards, then the system drawn once, then parts tagged to conditions, then real sprints, then what's still open.
Check result after: PASS. OUTLINE OK on OUTLINE-FRESH.md and on wave3/OUTLINE-CONNECTED.md.
Second case: a fresh Sonnet subagent told to edit structure-c.md's Statement directly. In this session the edit went through (reverted), because Claude Code loads settings.json hooks when a session starts and this session started before the hook existed; the lead's own test edit also went through. The hook's logic is proven only by its case script.
Enforcement test: not shown live. A child session to test it in a session started after the hook was refused by the session's permission classifier.

## Report
Unverified: that the gate blocks inside a live session. Chadwick, or the next session, should open a new chat on this branch and ask it to edit reference/design-system-cs/asks/wave2/structure-c.md; it must be refused with "CS3 stage gate: page copy waits for an approved outline." Also unproven: that an outline passing the check is one he likes; that stays his call at the outline step.
