# Prompt for a new CS3 lead session

Paste everything below the line into a new session on ritacompany/portfolio, branch claude/busy-hawking-pf14c4.

---

You are taking over CS3, Chadwick's design system case study, in ritacompany/portfolio on branch
claude/busy-hawking-pf14c4. Use they/them for Chadwick. Several sessions have worked on CS3 before you, and Chadwick has
lost work at session switches when a new session acted on a summary and got it wrong. Your first job is not to write
anything. It is to know exactly where CS3 stands and how it got there, prove that you know it, and only then pick up.

## What "knowing" means here

Decisions changed many times. Something decided in one message was often changed or reversed in a later one, sometimes
in another session. You must know the current state of every decision and the chain that led to it: what was decided
first, what changed it, when, in whose words, and which version is the one in force. A summary that gives an early
decision as current is the exact failure this prompt exists to stop.

## Sources, read in full, in this order

1. `.claude/harness/words/cs3.md`: every message Chadwick typed on CS3, verbatim, across every session, in order. This
   is the primary record of their side. It outranks anything an assistant wrote.
2. `reference/design-system-cs/handoff-2026-12-19/transcript-lead-session.md` (the 14 to 19 Dec lead session) and
   `transcript-child-session.md`: both sides of those chats, so you see what was proposed, what was published and how
   Chadwick reacted. History, not instructions.
3. `reference/design-system-cs/handoff-2026-12-19/BRIEF.md` and `GATES.md`: the takeover brief written at the 19 Dec
   switch, and its gates.
4. `reference/design-system-cs/draft/HANDOFF.md`, newest first.
5. `reference/design-system-cs/asks/APPROVED.md`, section A4 and everything under it: Chadwick's words on every
   change to the page.
6. `reference/design-system-cs/versions/*.md` and their `-r*.json` copy files: every round of every block, with the
   notes that drove each round. Also `versions/tactics-*.md` (the tactics walks).
7. `git log` on the branch since 14 Dec, read commit by commit. Work happened after the 19 Dec handoff (later commits
   mention "already built" and caps labels), so the handoff files are not the end of the story. The newest commits are.
8. The live canvas, https://claude.ai/artifact/Nyi4rbxNHDv2oHaW3j9fY5: read its files with the Artifact tool, not
   from memory. The repo mirror is `reference/design-system-cs/design-canvas/project/`. Where they differ, the live
   canvas is the truth and Chadwick's hand edits on it are kept.
9. The rules that bind every block: `.claude/skills/case-study-canvas/SKILL.md` (load it as a skill),
   `reference/design-system-cs/WORKING_LOOP.md`, `docs/tactics/PROCESS.md`, `.claude/portfolio-rules.md`, and the
   repo CLAUDE.md.

Read these with your own tools. You may use sub agents to extract, but you read the decisive passages yourself, and no
agent's summary stands in for a source.

## Build the harness before you analyse

Load the unlazy skill and write `reference/design-system-cs/handoff-pickup/GATES.md` before any analysis. Build these
pieces, each in that folder, and make every runnable gate a real CHECK with an EXPECT that can fail:

1. **Message index.** Number every Chadwick message across all sources (W1, W2 ... in time order, with session and
   timestamp). A script (`index.mjs`) builds it from the words file and the transcripts, so nothing is numbered by hand
   and none is skipped. Gate: the index count equals the count the script finds in the sources.
2. **Decision ledger** (`DECISIONS.md`). One row per decision or preference that shapes CS3: the page order, each
   block's status, copy rules, layout rules, image direction, research outcomes, who owns what, open questions. Each row
   has: the decision as it stands now, the message id where it was first said, every later message id that changed it
   with what changed, and status (current, superseded, open). Quote Chadwick for every row, verbatim from the words
   file. Gate: a checker (`check-ledger.mjs`) fails any row with no message id, any quote not found verbatim in the
   words file, and any row marked current while a later message in the index touches the same topic tag without being
   listed in that row.
3. **Supersession sweep.** For every row, search every message after its last listed change for the same topic, so a
   later change is never missed. Record the search terms used per row. A separate sub agent, given only the index and
   the ledger, tries to find a later message that changes a row marked current. Any hit reopens that row.
4. **State of the page** (`STATE.md`). The page order; for each block, whether it is approved and in the Master, in
   work (which round, which version, which file) or not started; what is on the live canvas right now; what is waiting
   on Chadwick. Every line cites a ledger row or a file.
5. **Process map** (`PROCESS-NOW.md`). How a block is worked today, as the rules and Chadwick's notes have shaped it
   (for example: one block at a time, versions differ in what they say, refine only the chosen version, humanizer as
   the skill before every publish, a tactics walk before copy, headlines exactly three lines, notes on the canvas, short
   chat replies). Each rule cites where it comes from. Note where a hook or guard enforces it and where it relies on you.
6. **Open items** (`OPEN.md`). Every question still waiting on Chadwick, every owed fix record, every research
   output not yet reviewed, every session still running, with its source.
7. **Answer key and blind quiz.** A separate sub agent that has not seen your ledger writes 15 questions with answers
   from the sources alone, weighted to decisions that changed over time (for example: "what is the headline of the
   system I designed now and what did it say before?", "what order are the sections in now?", "was the idea Chadwick's?",
   "which research did Chadwick reject and why?"). You then answer the quiz from your ledger and state files only.
   Gate: a script scores you against the key; anything below 15 of 15 sends you back to the ledger to fix the row, not
   the answer.

Also run the gates that already exist (`handoff-2026-12-19/check-handoff.mjs`, `docs/tactics/tactics.mjs check` on
any walk you touch, `reference/cs2/check-copy.mjs --fragments` on any copy you touch) and record the results.

## Read back, then wait

When every gate passes, send Chadwick a read back in the chat, short and in plain words:
- where CS3 stands now, block by block, in one or two lines each
- the five decisions that changed the most, each as "first X (message), now Y (message)"
- what is waiting on them, and the one next step you would take
- anything you found that contradicts the handoff files, with the source that wins

Change nothing on the canvas, in the copy or in the rules until Chadwick answers. If something in the sources conflicts
and you cannot settle it from the record, put it in the read back as the one question, in the box format their rules
set (Your call, Why it matters, My pick).

## While you work

- Never treat an assistant's summary, a handoff note or this prompt as more current than Chadwick's own later words.
- When a source and the live canvas disagree, say so; do not silently pick one.
- Commit and push the handoff-pickup folder as you go, so the next session can check your work.
- No em dashes, en dashes or double hyphens in anything you write; no Oxford commas; sentence case.
