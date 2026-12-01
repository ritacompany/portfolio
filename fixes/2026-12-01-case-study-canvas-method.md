# Fix: CS3 sessions did not use the canvas method that worked on CS2

Status: not verified

## Evidence
Bad output: the 1 Dec CS3 Claude Design canvas (https://claude.ai/artifact/11rgFSRLntxeGJRgSxspHL, source in
`reference/design-system-cs/design-canvas/project/` on `claude/busy-hawking-pf14c4`): twelve artboards laid out at
once ("Hero", "The grid", "Colour", "Components", ... "Still being built"), each eyebrow set
`text-transform: uppercase` at 14px ("THE GRID"), headlines of one or two lines ("Every colour has one job. Green
means action and is the only accent."), a body line of "What this block shows: ..." in place of content, no points,
no sources, no versions, no master. Before it, a page artifact (`X2P5ierJGjUsZwvuCkhyeB`) with six sections and
mark buttons, and on 29 Nov a skeleton page. His words, 1 Dec: "You're not making a bunch of different versions for
all of them at once. We do it step by step ... Then we have the general one that fills in as we go and we update it
with the completed sections ... there's like literally no content ... why are you using all caps ... I should never
be more than three lines".
Expected: a Claude Design canvas with a Master artboard (the case study page, holding only approved blocks) and
the versions A, B and C of one block he named, each carrying the block's points, eyebrow in sentence case at
heading 20, a headline of three lines at its width, body beside a dashed image slot, a sources line; the points and
versions saved in a versions file; humanizer and the reader check run first.

## Chain
Input: yes. `reference/cs2/WORKING_LOOP.md` on main holds the whole method (roles, before drafting, what a block
needs, where versions go, layout pool, checks); his built pages and tokens hold the anatomy.
Instruction: yes, but only in `reference/cs2/WORKING_LOOP.md`, scoped to CS2 ("How CS2 gets written now").
Loaded: no. CLAUDE.md told a CS3 session to read `reference/design-system-cs/WORKING_LOOP.md` "and nothing else
first"; the CS3 lead read that file and never opened the CS2 loop until after the bad canvas (this session's tool
history: the CS2 loop was first read after his 1 Dec complaint).
Conflict: yes. The CS3 WORKING_LOOP (28 Nov) said "One published page, in his reading order", a skeleton marked
yes, change or cut, one rough page, then proposal rounds, and "When three versions are right ... Never for a content
section whose problem is what it must say". That is the opposite of the CS2 block loop he wants.
Enforcement: none. `canvas-copy-guard.mjs` only checked dashes and similar on `.html` files under
`reference/design-system-cs/`; a Design canvas publishes `.dc.html` from a scratch folder, so nothing ran on it.
Check: none would have caught capitals, headline length, all blocks at once or a missing master.

## Causes
- Cause 1: the CS3 process file replaced the canvas method and CLAUDE.md fenced CS3 sessions off from the CS2 file |
  For: the "nothing else first" line and the conflicting CS3 steps quoted above; the 29 Nov skeleton and the 30 Nov
  page both followed the CS3 file faithfully | Against: the lead could still have read the CS2 file when he described
  the canvas on 1 Dec, and did not.
- Cause 2: the method and his block anatomy had no shared home, only a CS2 specific file, so any new case study
  starts without them | For: `.claude/case-study-rules.md`, the one shared file, holds evidence, scope and build only;
  Haven's tactics pass had to copy CS2's builders by hand | Against: Haven went well, because a session copied CS2
  deliberately.
- Cause 3: no check on case study canvas publishes | For: the guard's path filter skips Design canvases entirely |
  Against: a check alone would refuse the publish but not teach the method.
History: 28 Nov the CS3 WORKING_LOOP was written from the CS2 retrospective and drew the wrong lesson for content
blocks; 1 Dec (PR #75) a "canvas" section was added to it describing a page, which repeated the failure. Rules
about the canvas existed and were not followed: adding text alone has failed twice.
Chosen cause: 1 and 2 together, with 3 as the reason it reached him. A session doing exactly what it was told produced
the bad output, so the instruction structure is the cause, not one session's attention.

## Layer
Layer: 1, 3 and 4. Layer 1: the conflicting CS3 method is deleted and CS3 now points to one method. Layer 3: the
method moves into a shared skill that loads for any case study and that CLAUDE.md names first. Layer 4: a PreToolUse
hook refuses case study canvas publishes that break the mechanical rules or come from a session that has not loaded
the skill.
Why not earlier layers: layer 2 (fix the source) is what layer 1 and 3 do here, the sources were the process files; a
layer 5 skill alone without the hook would still depend on the session loading it, so the hook checks that it was.
Replaces: n/a

## Check
Check: `node .claude/hooks/tests/case-study-canvas-guard-cases.mjs` (six cases) and the guard run on the real 1 Dec
canvas folder.
Result on bad output: FAIL (refused, exit 2) on the real 1 Dec canvas:
"No artboard titled Master ... Artboards that are neither the Master nor a version: Hero, The grid, Colour,
Components, Type for AI written pages, One file, Built for agents to read, How a screen gets made, The marketing
site, The checks, The numbers, Still being built ... system-grid.dc.html: "The grid" is set in capitals."

## Change
Files changed: `.claude/skills/case-study/SKILL.md` (new), `.claude/hooks/case-study-canvas-guard.mjs` (new),
`.claude/hooks/tests/case-study-canvas-guard-cases.mjs` (new), `.claude/settings.json` (hook wired),
`reference/design-system-cs/WORKING_LOOP.md` (method sections deleted, CS3 specifics kept), `CLAUDE.md` (CS2 and
CS3 lines load the skill first; one line for any case study), `reference/cs2/WORKING_LOOP.md` (header points to the
skill), `.claude/case-study-rules.md` (pointer).
Instruction lines: +95 / -162 (skill 46, CS3 loop +36/-157, CLAUDE.md +6/-3, CS2 loop +4/-2, case-study-rules +3)
Net growth reason: n/a

## Verification
Fresh run: pending (two fresh subagents given only the repo and his message: CS3 next block, and a Haven block).
Before: the 1 Dec canvas above.
After: pending.
Check result after: pending.
Second case: pending (Haven, Wireframes block).
Enforcement test: the guard refuses the real 1 Dec canvas (above) and the case "good canvas but skill not loaded".

## Report
Unverified: the fresh runs are still running; this record is updated with their output.
