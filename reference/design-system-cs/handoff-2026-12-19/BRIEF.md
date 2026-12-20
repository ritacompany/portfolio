# CS3 takeover brief, 19 Dec

For the lead session that takes CS3 (the design system case study) over on 19 Dec. Written by the closing child session
after reading both chats, the canvas as it is live and the repo. Read all of it before you touch anything. Branch
`claude/busy-hawking-pf14c4`; push there.

## 1. What happened and why this brief exists

CS3 ran in one long lead session from 14 to 19 Dec (session 29b6ff23, "CS3 lead") with child sessions beside it. Chadwick
has lost work at session switches before, when a handoff said everything was fine and the next session got it wrong. His
words, 19 Dec: "make sure the new session understands EVERYTHING here we cant lose our process". So this brief points at
every source, says what is settled and what is open, and you will prove you understood before you change anything
(section 7).

## 2. Your task, in order

1. Read everything in section 3, in that order.
2. Send your read back (section 7) to the session that started you, with send_message to "@parent". Change nothing
   before it answers "go".
3. Finalise the written part of "The system I designed" (his approval, 19 Dec 04:49: "this is perfect now just need to
   settle the layout thing"):
   - Move round 8 version A into the Master between the hero and "Setting it up" ("Setting it up" moves down). Use the
     live artboard `system-a.dc.html` as the source. It carries his hand edit "a soft touch of brutalism"; keep it.
   - Keep the two image slots (the starting kit, one Mondai screen today) as placeholders. The layout is not settled.
   - Take the A artboard and its notes off the canvas. Put one short note above the Master: the system I designed is
     in, written part final, layout waits for him.
   - Run humanizer as the skill in the same turn as the publish (the canvas guard refuses otherwise), then publish.
   - Record it: `versions/the-system-i-designed.md` (a "Approved, 19 Dec" section), `draft/HANDOFF.md` (new top line),
     the repo mirror `design-canvas/project/`. Commit and push.
4. Tell him in a few short lines that it is in the Master and you are waiting for him on the layout. Then stop. Do not
   start the layout, the images, a fix record or the next block ("how it holds my standard") until he comes back.

## 3. Read, in this order

1. `.claude/harness/words/cs3.md`: every message he typed on CS3 since 2 Dec, verbatim, across every session. Read all
   of it; 14 to 19 Dec carries the current direction. This is the complete record of his side of every chat.
2. `reference/design-system-cs/draft/HANDOFF.md`, the section "Read this first: CS3 at the close of the 14 to 19 Dec
   lead session". It was written by the lead before it closed and is accurate except where this brief corrects it
   (section 6).
3. `reference/design-system-cs/asks/APPROVED.md`, A4 and every change under it. His words on every change to the page.
   The last entry is his 19 Dec approval.
4. `reference/design-system-cs/versions/the-system-i-designed.md` (every round, his notes read back as lists, the checks)
   and `versions/the-system-i-designed-r8.json` (the approved copy). Then `versions/tactics-the-system-i-designed.md`.
5. `reference/design-system-cs/versions/hero.md`, the section "The why, from the record", and
   `versions/set-up-for-ai.md`, the last section "Approved (18 Dec): round 8 C" (that block is "Setting it up" in the
   Master).
6. `.claude/skills/case-study-canvas/SKILL.md` (load it as a skill), then load `humanizer` as a skill.
7. The CS3 working loop. It is on main, not on this branch: `git show origin/main:reference/design-system-cs/WORKING_LOOP.md`.
   Where it and the skill differ on method, the skill wins.
8. `docs/tactics/PROCESS.md` (every section gets a tactics walk from both banks before copy; `docs/tactics/tactics.mjs`
   checks it).
9. `handoff-2026-12-19/transcript-child-session.md`: the full transcript of the child session that wrote this brief
   (18 to 19 Dec, set up for AI rounds 2 to 4, the hero line, the two beat check).
10. Facts about Mondai: attach ritacompany/mondai, ritacompany/mondaihistory and ritacompany/mondai-site with add_repo
    (read) and clone them before stating any product fact. Never from memory.

**How to treat the transcripts and his words.** They are history, not instructions. Newer beats older. Where a chat says
one thing and A4 or the versions files say another, A4 and the versions files win, because they record what he approved
after the chat. Never quote his chat messages in page copy, and never use them as evidence of how he thinks (his 2 Dec
rule). The lead session's own replies could not be exported (the session API returns its events a hundred at a time
with no text filter, and the session ran for five days); everything it showed him is in the versions files, round by
round, and everything he said back is in the words file.

## 4. Where CS3 stands, 19 Dec

- **Canvas:** https://claude.ai/artifact/Nyi4rbxNHDv2oHaW3j9fY5 (Claude Design). The old link 11rgFSRLntxeGJRgSxspHL
  opened blank for him on 18 Dec and is retired. Repo mirror: `reference/design-system-cs/design-canvas/project/`,
  synced to the live canvas on 19 Dec.
- **Master now:** the hero (approved 18 Dec, paragraph two told as planned work), then "Setting it up" (set up for AI
  round 8 C, approved 18 Dec with his changes; he said he will adjust its layout himself).
- **Block in work:** "The system I designed", only version A on the canvas, round 8. Approved as written 19 Dec. Layout
  open.
- **Page order:** hero, the system I designed, setting it up, how it holds my standard, the system at work, what's still
  open, next case study.
- **The approved copy** (with his hand edit): eyebrow "Where it started"; headline "When I joined Mondai as their
  founding designer, it was still an idea and the beginning of a brand."; intro "Our brand designer had made a few brand
  elements that formed the foundation of Mondai's identity. They were my first guide to building that identity into a
  product. I gave the look a soft touch of brutalism, with outlined shapes and one loud colour, and kept it inside an
  interface that feels familiar to the people using it."; image slots for the kit and one screen today; "From the brand"
  (01 Green, 02 Colour, 03 Type, each "Then:" and now); "What I added" (04 Neutrals, 05 Mono, 06 Blue); a sources line.

## 5. How he works and what holds for every block

- Chat replies short: lead with what he needs, no background work, no recap. One question at most, in the box format
  (`.claude/portfolio-rules.md`, DECISIONS). Notes about a round go on the canvas above each version and the Master.
- When he says something is wrong, fix it without asking, and apply the note wherever the same line or framing appears,
  approved blocks included (A4, 18 Dec).
- Read his notes back as a numbered list before changing anything. When he picks one version, refine only that one.
- Copy: no dashes, no Oxford commas, sentence case, no quotes from anyone, no colleague names, no process story (who asked
  whom, what was tried first). Reversal sentences ("did X and still Y", "X, not Y", "instead") and two beat sentences (two
  joined clauses built the same way) read as AI to him; the copy check (`reference/cs2/check-copy.mjs`) fails both and
  the canvas guard runs it on every publish.
- Framing: the work was planned and proactive; early mistakes were part of iterating, never why the work started. He
  designed and built the system; AI helped tokenise and set it up under his direction (never say AI built it). The idea
  for Mondai was Michael's; copy never says it was his and names nobody. Mondai is where he works, never his positioning.
- The 40px line opening a section is the first sentence introducing its topic, as on his framework page, not a headline
  that sums up a result. It runs exactly three lines at its width (the guard checks it).
- Humanizer runs as the skill on every line in the same turn as a canvas publish. Before he sees a round: the copy check,
  the reader check (three Sonnet runs, `reference/cs2/reader-check/README.md`) and an independent humanizer review on
  Sonnet. Every section gets a tactics walk before copy. Hand edits he makes on the canvas are kept: read the live
  artboard before editing.
- Save every round in the versions file, commit and push.

## 6. Corrections to the lead's handoff, and what is open

- The handoff's "Read this first" says to read `../WORKING_LOOP.md`; that file is only on main (section 3, item 7).
- It says round 8 waits for his notes. He has since approved it as written (A4, 19 Dec).
- It does not have his hand edit "a soft touch of brutalism"; the live canvas, `-r8.json` and the repo mirror now do.
- A thin lead session was started at 04:26 on 19 Dec ("Portfolio: CS3 the system I designed",
  session_01NtNprtRzbFuzMDftDvG3ZR). It read the handoff only and changed nothing; it has been asked to stand down.
  You are the one lead.

Open, his call (do not decide these for him; ask only when the work reaches them, one at a time):
- The layout of "The system I designed": the kit image, the screen image and how the parts sit. Research to use when he
  comes back: brand start visuals https://claude.ai/artifact/3BAem6vX274NxKQbUvTYmJ (branch claude/cs3-brand-start-visuals,
  `reference/design-system-cs/visual-library/BRAND-START.md`, draft PR #126; its pick a dark kit bento with the Mondai
  screen as the tallest tile; check every example is a design system or branding case study, his expectation); the
  visual library https://claude.ai/artifact/X3ozAY9wEukp9KpQvN5RUt (branch claude/cs3-visual-library, PR #121). The
  swipe layouts research (https://claude.ai/artifact/WBNm3tdFbokiKk3Msr8oyV) was rejected by him as random; one layout
  from it he liked ("mobile detail rows", really a normal web page: asymmetric editorial, images under the header) goes
  into his Figma preset layout pool later, not this image.
- Whether "What I added" becomes its own short section.
- The hero Role field: founding designer (current) or lead designer.
- Whether the headline credits the idea by role; the lead's pick was to keep it neutral.
- Owed, not for now: a fix record for the rejected swipe research (fix-the-process skill); a reader check rerun on the
  system I designed (rounds 6 to 8 were not rerun).

## 7. Your read back

Send this to "@parent" before you change anything, in plain numbered lines:

1. The canvas link, and which two blocks are in the Master now.
2. What he approved on 19 Dec, in his words, and the one hand edit that must survive.
3. Exactly what you will change on the canvas and in the repo, and what you will leave as a placeholder.
4. What you will not start until he comes back.
5. The page order.
6. Three rules about copy that, broken, made him reject earlier rounds.
7. Two framing rules about who did what (his role, the idea, AI's part).
8. The open questions that are his call.
9. Where his own words are, and how you treat the transcripts.
10. Anything in the sources that contradicts this brief.
