# How CS3 gets written

The method is the case-study-canvas skill (`.claude/skills/case-study-canvas/SKILL.md`): the CS2 canvas loop, a master that
fills in as blocks are approved, one block at a time, points first, versions A, B and C beside the block. His
call, 1 Dec, after the 28 Nov loop here (skeleton marks, one rough page, proposal rounds) sent sessions away
from it: "We do it step by step ... Then we have the general one that fills in as we go and we update it with
the completed sections." This file keeps only what is particular to CS3.

## Where CS3 lives

- Canvas: https://claude.ai/artifact/11rgFSRLntxeGJRgSxspHL (Claude Design). Source in
  `reference/design-system-cs/design-canvas/project/` on branch `claude/busy-hawking-pf14c4`.
- Handoff: `reference/design-system-cs/draft/HANDOFF.md` on that branch. Read it after the skill.
- Versions files: `reference/design-system-cs/versions/<block>.md`.

## What CS3 is

Read `reference/design-system-cs/realign/CONTEXT.md` before drafting any block: the system as he built it (Mar
to Nov), every CS3 conversation with what he decided and rejected, and his words, 51 quotes checked. In short:
the design system he made for Mondai and how it works now that designers, developers and AI agents build the
product from it; a new thing and how well it is made. Never a problem then fix story (his words, 30 Nov: "a
horrible, horrible, horrible case study concept").

## Material

| Material | How it is used |
|---|---|
| `realign/CONTEXT.md` | What CS3 is, his decisions and reasons, his words. The source for points. |
| `NUMBERS.md` (N1 to N32) | Facts a block cites. Already checked; only new uses are rechecked. |
| `ANSWERS.md` | His answers of 21 Oct. |
| Mondai repo (`ritacompany/mondai`) and his build chats (`ritacompany/mondaihistory`) | Product and system facts; never quoted on the page. |
| `research/examples/COMBINED.md` | References, if he asks for one. |
| Outline 2, the 29 Nov skeleton, colour round 1, draft 1 | Superseded. Not mined for sentences. |

## Cost

- One lead at a time. Mechanical work (claim checks, extraction, the reader check) goes to Sonnet or Haiku.
- New research only when he asks, with the cost said first.

## What enforces it

- `.claude/hooks/case-study-canvas-guard.mjs` refuses a publish to the canvas when the case-study-canvas skill is not
  loaded, when anything but the master and one block's versions is on it, when an eyebrow is in capitals or a
  headline runs past three lines, and when the copy fails the copy check.
- Voice (humanizer as the skill) and the reader check are run by the lead; the skill says when.
