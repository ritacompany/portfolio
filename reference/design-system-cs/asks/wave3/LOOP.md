# CS3 loop from 4 Dec

Replaces the wave 2 order in `../wave1/RUN-LOOP.md` stages 3 and 4 where they differ. Why: `../../../fixes/2026-12-04-cs3-copy-before-outline.md`.

1. **Outline first, from all the research at once.** One file under `wave3/`, built after reading his brief, APPROVED, CORE-2, FRAMING, `../restart/AUDIENCE.md` (including what he rejected), `../synthesis/HIS-PATTERN.md`, `../synthesis/REFERENCES.md` and `../synthesis/NEW-REFERENCES.md` in full. Format: an Argument line, a Repeatable thing line, then numbered sections, each with what it says and a "Draws on:" line. `node loop/check.mjs outline <file>` must print OUTLINE OK.
2. **A separate judge reads it against everything he has said.** A fresh agent (not the lead) judges the outline row by row against `ASKS.md`, every `STANDING-*.md` ledger (each of his messages becomes one, by script) and `ELEMENTS.md`, and writes `JUDGE-<outline file>` beside it; `node loop/check.mjs judge <that file>` must pass with a ready verdict. Not ready means the outline is revised and judged again before he sees it.
3. **Show him the outline in chat, as an outline.** No copy, no canvas, no full page. His yes goes into APPROVED.md as `## A<n> Outline: <file> (<date>)` with his words. Until then, and until the judge file passes, the hook `.claude/hooks/cs3-stage-gate.mjs` refuses any page copy, canvas board or render.
4. **Then copy, one section at a time**, from the approved outline (case-study-canvas skill).
5. **Reader pass: an input, never the stop condition.** Three cold readers once per section, a second round at most; their report goes to him beside the copy. A section is done when he says so, not when readers pass. Never edit copy away from the approved outline to please a reader.
