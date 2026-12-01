# How CS2 gets written now

The loop that worked on 26 to 29 Oct. Its general method now lives in the case-study-canvas skill
(`.claude/skills/case-study-canvas/SKILL.md`), shared by every case study; where the two differ on method, the skill
wins. This file keeps CS2's specifics (its canvas, his frame, the layout pool coordinates). Load the skill,
read this in full, then HANDOFF.md for where things stand.

## The roles

- Chadwick drives. He names the block and says what it needs. Draft nothing he did not ask for.
  Shortlists and options only when he asks.
- Name blocks by their eyebrow or topic, never by section number.
- Default to deciding: one recommendation with the reason. Close with one question or none.

## Before drafting any block

1. His notes on the canvas: ArtifactData list, collection notes, on the canvas link below.
2. His frame copy above the block, read from Figma (use_figma, text sorted by y). The block has to pay off
   what earlier blocks set up and read as the next sentence after the block before it.
3. The record and research already in the repo: reports/, research_notes/, reference/cs2/reasoning/.
   Use what exists first. New research only when he asks, one agent, and say the cost before starting.

## What a block needs

- Headline: introduces the screen or the problem in plain words, at least three lines, never opens with
  the eyebrow's words, no solution in a problem headline, and the transition is never signposted.
- Body: his reasoning first, taken from the record (reference/cs2/reasoning/, his own words in the
  dossier and transcripts). Research only where it backs a decision he made, never as the point and never
  in an academic voice. Plain spoken language, like explaining it to a friend.
  A body that only lists features fails. Use I for his decisions, we only for team facts.
- Sources: one line at the bottom of the block, never cited inline.
- No quotes from anyone, no colleague names, no dashes, no Oxford commas, no process story (who asked
  whom, asking an AI). Write for a stranger who has never seen Mondai.

## Where versions go

- On the canvas: https://claude.ai/artifact/MVBwcVxzgtZvVmdsWE9C37. Source in `.cs2-canvas/`
  (template.html, build.py, spec.md are in git; his frame tiles in img/tiles are not, the repo is public).
  Build with `python3 .cs2-canvas/build.py .cs2-canvas`, publish the built cs2-canvas.html to that link.
  Before publishing, read the live canvas (Artifact read) in case a newer version was published elsewhere.
- Work in rounds. Each round shows three versions of the section, labelled A, B and C, placed to the left
  of his block and differing in structure, not wording. He comments on each: what he likes, what he does not
  and which he leans toward. The next round revises from his comments. As he narrows, the versions he
  drops are deleted and work goes on in the one he keeps. Narrowing is the method working, never a sign to
  stop showing three versions in the next section. This is how every section gets written.
- Canvas order: one row per section, top to bottom in page order, A then B then C from right to left at
  x -1940, -3480 and -5020. Each version is labelled with its section, letter, layout and angle.
- Every time versions change, save their full text (headline, body, image notes, sources) to
  reference/cs2/versions/<part>.md and push, so the other account can run the rounds from GitHub.
- Before reporting, say plainly which checks ran on which versions and which did not.
- Keep his sections as the page names them. Never invent a new section, never split one by word count and
  never make a text only block.
- Layout, per version: list the points the section needs (A, B, C, D), each one a decision and the thinking
  or research behind it. Decide which points need a visual, from how the screens in his portfolio frame
  actually work: an interaction that is talked about gets shown. Count the images, then pick a
  layout from his pool with that many image frames and room for the text (Case study layouts section, page
  VC, T1I T2I T3I). Points without an image go together with the text beside an image, never alone. Draw it
  on his black page: no gray backdrop, no boxes, no text in boxes.
- The pool is the Content stack frame in the Case study layouts section on page VC. Never invent a layout.
  Its media layouts, in pool units (frame 1440, content 24 to 1416; scale by 0.977 to his 40px margins):
  T1I media+body: image 260,0 1156x749, text column 24,431 width 212.
  T2I media+body: image 24,0 1090x749, small image 967,773 449x359, text column 1138,0 width 278.
  T3I three media+body: images 24,0 and 732,0 and 24,701, each 684x677, text in the fourth cell 732,701.
  Headers in his frame sit at x 40; the eyebrow, then the headline.
  The WIP case study frames in the same section hold many more layouts (Robinhood, Suno, Atoms, The Atlantic,
  Calvin Klein, Headspace, Ro, Windsurf). Use the whole pool: no two versions in a round share a layout, and
  pick image sizes that fit what the image shows.
- Every version carries every important point of the section. Versions differ in structure, layout, order and
  emphasis, never by dropping points. Splitting points across A, B and C leaves each version thin (29 Oct).
- For each decision the body says what was decided, what else was weighed and why that option won, from his
  record. Cutting length never cuts reasoning; shorten by plainer sentences and by moving text beside images.
- Versions in one row are not paired with versions in the next row unless he asks.
- Run humanizer as the skill on the final text of every version (his rule, 6 and 8 Nov: humanizer replaces no-ai-slop, every time). Applying it from memory is not the pass.
- Each version's label carries a Covers line naming the points it includes, so he can compare versions.
- Keep text short and beside the image it explains; break it up rather than filling a long column.
- Each image slot is a dashed gray frame with a note inside saying what the image is. He makes the images.
- Text keeps 40px margins; only images touch the frame edge.
- If the frame tiles are missing in a new worktree, copy .cs2-canvas/img from ~/Code/portfolio (the main
  checkout keeps the latest copy, since archiving a session deletes its worktree; copy them back there after
  a re-export) or
  re-export frame 4269:9433 from Figma and tile it (1500px tiles named fNN_y.png) before building.

## Checks, in order

1. Voice pass: humanizer on every line before it goes on the canvas. Say it was run.
2. Canvas copy guard: runs on every canvas publish and refuses dashes, Oxford commas, quotes, AI
   vocabulary and colleague names (`.claude/hooks/canvas-copy-guard.mjs`). Enforced.
3. Reader check (`reference/cs2/reader-check/README.md`): three runs, PASS needed, on every version. All
   versions of a block go in one COPY file, so a round is three sub-agents, not three per version.
   Enforced (.claude/hooks/cs2-cost-guard.mjs): sub-agents must be Sonnet, and a fourth in one turn is
   refused until aggregate.py has run in that turn; then one re-check round (up to six agents) is
   allowed, and a seventh waits for him to ask for a re-run.
Nothing goes on the canvas before all three. His rule: humanizer and the reader check are not optional.
Load unlazy once per session, and again after the session compacts. Enforced: a stop hook
(.claude/hooks/unlazy-every-turn.mjs) refuses to end a turn that used work tools when it has not been
loaded since the session started or last compacted.
Figma writes: allowed when one of his last three messages tells me to change the design and his latest does
not say stop or wait (.claude/hooks/figma-build-gate.mjs). No keyword needed.

## Usage

- The usage hook gives the 5 hour and weekly numbers. At 75 percent of the 5 hour limit rewrite HANDOFF,
  commit and push. At 90 percent finish the step in hand and stop, unless he says keep going.
- Prefer editing over redrafting.
- Long sessions keep going: the harness compacts context on its own, so never tell him to start a new
  session. He sees a notice when a session runs on Opus.
- Process docs (this file, CLAUDE.md, the rules files, reader-check README) cannot be edited until
  fix-the-process is loaded, and a turn that edited one cannot end without a passing fix record in fixes/.

## Saving

- After every change he approves, and at every checkpoint: commit and push to main, then fast forward
  ~/Code/portfolio. Work that is only committed in a worktree is invisible to every other session.
- Enforced: a stop hook (.claude/hooks/cs2-unpushed-guard.mjs) refuses to end a Claude Code turn while CS2 files
  are uncommitted or CS2 commits are not on GitHub main.
- HANDOFF.md is rewritten, never appended. Where it stopped holds the current state of each open block in
  a few lines. History lives in git.

## The browser account

It cannot edit the canvas or Figma. It reads HANDOFF.md and this file, talks the block through the same
way and returns each version as text in the return packet (BROWSER_MODE.md): eyebrow, headline, body,
sources line and the visual note. Claude Code puts it on the canvas and runs the checks.
