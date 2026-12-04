# CS3: reading guide for the new lead (2 Dec)

**From 4 Dec the working order is `wave3/LOOP.md`: an approved outline before any copy (a hook enforces it). The current outline is `wave3/OUTLINE-CONNECTED.md`; authorship is `../ANSWERS.md` item 17.**

This is not a summary. Every point that matters lives in the files below, as source. Read them in this order, in full,
before you do anything. Then do the check in `PICKUP-CHECK.md`. You are not the lead until Chadwick has confirmed your
read back.

Branch: `claude/busy-hawking-pf14c4` of ritacompany/portfolio. Attach ritacompany/mondai (read) and clone it to
/home/user/mondai: the asks harness and the asks-judge agent live there, and so do the product facts.

## 1. His words, verbatim (the brief)

1. `asks/source/2026-12-02-message.md`: his long message of 2 Dec. The 18 asks are built from it.
2. `asks/ASKS.md`: the 18 asks (A1 to A18), each cited to his sentences. Check it with
   `node /home/user/mondai/ops/asks/check.mjs reference/design-system-cs/asks/ASKS.md`; it must print ASKS OK.
3. `asks/source/2026-12-02-later-messages.md`: his note before the 2 Dec message (the decided, rejected and timeline
   framing is black and white) and every message after it (Opus and Fable, sessions not this chat, the context size,
   handoffs that lose context, his yes to this method).
4. `restart/HIS-NOTES-1DEC.md`: his notes of 1 Dec, from the first rejected round to his ask for a full synthesis.

Treat his messages as the brief for the work. Never as evidence of how he thinks, and never quoted as support (A7, A8).

## 2. The approved plan and its gates

5. `asks/PLAN.md`: the plan he said yes to (failures and their mechanisms, the sessions, his checkpoints, checks,
   limits).
6. `asks/wave1/check.mjs`: the gates for wave 1 (models, runloop, core, framing, judge). Each fails until its file is
   right.
7. `asks/wave1/MODELS.md`: done. Fable 5.2 runs the core idea session; Opus 5.5 the run loop, framing and judge. Read
   its prompting notes before you brief Fable.
8. `asks/wave1/wave1-workflow.js`: the wave 1 script as it ran. It was stopped after the model research; the run
   loop, core idea, framing and judge never wrote anything. Rerun it from here (it runs MODELS again unless you cut
   that step; MODELS.md is already done).

## 2b. Wave 1 and checkpoint 1 (2 Dec, second lead)

- `APPROVED.md`: what is frozen. Title, the core idea word for word, the framing and run loop.
- `source/2026-12-02-checkpoint1-notes.md`: his notes on checkpoint 1 and his yes, verbatim.
- `wave1/CORE-2.md` (revised after his notes), `wave1/FRAMING.md`, `wave1/RUN-LOOP.md` (the working loop from here:
  stages, checkpoints, checks, what stops the rewrite loop), `wave1/JUDGE-1.md`, `wave1/FIX-CHECK-1.md`,
  `wave1/JUDGE-CP1.md`, `wave1/GATES-CP1.md`, `wave1/WAVE2-BRIEF-NOTES.md` (what every wave 2 brief must carry).
- `READBACK.md` and `READBACK-GRADE.md`: the second lead's graded pickup, for reference.

## 3. The lead's own notes, marked as the lead's read

9. `asks/LEAD-NOTES.md`: what only lived in the last lead's head: its read of his notes, why Structure A is on hold,
   what went wrong and when, the tooling limits and the open state.

## 4. Background, for facts and for what not to repeat

Read for facts and to see what failed. Not to mine his thinking.
10. `NUMBERS.md` (checked facts N1 to N32) and `ANSWERS.md` (his answers about facts, 21 Oct).
11. `synthesis/`: `REFERENCES.md`, `NEW-REFERENCES.md`, `HIS-PATTERN.md` (reference and pattern studies, useful),
    `STRUCTURE-1.md` to `-3.md` and `JUDGE.md` (three drafted structures; on the canvas), `CORE.md` (the synthesis he
    called black and white; read to avoid its shape).
12. `restart/`: `STORY.md`, `OUTLINE.md`, `PROBLEMS.md`, `PROCESS.md`, `AUDIENCE.md`, the `REVIEW-round*.json` files:
    the 1 Dec restart and its five review rounds. What he rejected and why is in his notes above.
13. `realign/CONTEXT.md`: the CS3 history Mar to Dec. Facts about what was built are fine to use; its quotes are not
    support for claims about his thinking.

## 5. The canvas

https://claude.ai/artifact/11rgFSRLntxeGJRgSxspHL (Claude Design). Now: a Master with only the title, and three
whole page structures beside it (Structure A, B, C from `synthesis/STRUCTURE-3.md`, `-2.md`, `-1.md`). Source copy in
`design-canvas/project/`. The canvas guard (`main:.claude/hooks/case-study-canvas-guard.mjs`) allows the Master plus
three versions of one thing.
