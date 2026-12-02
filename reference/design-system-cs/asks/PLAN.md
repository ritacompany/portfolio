# CS3 game plan, from his message of 2 Dec (ASKS.md A1 to A18)

Nothing goes out until he says yes to this (A17). Every session brief carries the asks it owns by id, and no reply
calls a row done until `ops/asks/check.mjs` passes and a fresh asks-judge agent has read his words against the answer.

## What failed, and the mechanism that answers it (A13)

| Failure | Mechanism |
|---|---|
| Rounds of rewriting copy, the loop (A6, A10) | Words are not written until the idea level is confirmed by him. Each round changes only what he marked; anything he approved is frozen in a file and a check fails if it changes. |
| Asks lost, one focus (A4, A16) | This ledger, one row per ask, cited to his sentences. Every round runs a whole page check against all open rows, not only the row in hand. |
| His notes mined as evidence of his thinking (A7) | Sessions do not read his chat notes as source for how he thinks. A check fails any synthesis or copy that quotes his chats or cites a chat file as support. His messages to us are a brief, not evidence. |
| Thinking framed as his alone, or as a decided, rejected ledger (A8, A9) | A framing study first (below). A check fails any synthesis with decided, rejected or timeline of thinking sections. |
| Problems only at the start (A14) | The structure gives problems through the page; a check counts sections that carry one. |
| Too rigid a structure (A15) | Structure is proposed as options he picks from, never a fixed template; the check counts problems, it does not dictate where. |
| Fantastic sounding plans with no result (A12) | Every session names its output file and the check that proves it. Nothing is reported as done on an idea. |

## The sessions (A3: what is separated and why)

Wave 1, three sessions in parallel, each with its own gates. Separated because each needs a clean read that the
others would bias.
1. **Run loop and harness.** Turns the failures above into the working loop for CS3: stages, his checkpoints, which
   check runs before each, how a round is shown and frozen. Adapts the existing harness (asks ledger, asks-judge,
   unlazy, reader check, humanizer, claim check, canvas guard) and says where. Output: RUN-LOOP.md. Owns A5, A6, A10,
   A11, A13, A16.
2. **The core idea, rebuilt.** From the work itself (the system, the Mondai records of what was built, the numbers)
   and the direction he gave us (AI scalable, the whole Mondai context, problems throughout), not from mining his
   notes. Five sentences on what the case study is about and where it is going, and the problems it answers. No
   decided or rejected ledger. Output: CORE-2.md. Owns A7, A8, A14.
3. **Framing.** How strong case studies present reasoning when the work is built with AI, in first person calls
   without narrating process or sounding like AI did the thinking; and how product case studies carry problems
   through the page. From the reference set already studied and his two shipped pages. Output: FRAMING.md. Owns A9,
   A14, A15.

Together, after wave 1: one judge session reads all three against this ledger and fails anything that breaks a
row. Then **his checkpoint 1**: the core idea in five sentences, the framing in a few lines and the run loop in a
few lines, in the chat. He confirms or corrects before any structure is touched.

Wave 2, after his yes: the three structures already drafted are reworked against CORE-2, FRAMING and problems
throughout, then judged. **His checkpoint 2**: he reads them on the canvas and picks.

Wave 3: section by section at the idea level, then words, each with the reader check, claim check and humanizer.
**His checkpoint 3** per section, with only marked changes made.

## Checks (A5, A11)

- Asks: `ops/asks/check.mjs ASKS.md` whole every round; asks-judge on every row called done.
- Per session: unlazy gates file with runnable checks (output exists, required sections, no chat quotes, no
  decided or rejected sections, problem count, copy check).
- Copy: humanizer as a skill with its log; copy check; reader check (three runs); claim check on facts.
- Canvas: the case-study-canvas guard on every publish.
- Independent judge before each checkpoint.

## Limits (A18)

See the chat message; the same list is kept here once he has read it.
