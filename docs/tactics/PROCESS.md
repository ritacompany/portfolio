# Choosing tactics

How a case study picks its moves from the two banks: `docs/about-source/case_study_tactics.html` (cs, 49 entries)
and `docs/about-source/tactics_bank.html` (re, the reader effect bank, 44 entries). "The tactics bank" always means
both. This file is the one home for the method; case study loops point here. The script that holds it is
`docs/tactics/tactics.mjs`.

The method is a decision analysis (Kepner Tregoe in shape): screen every entry, weigh the ones that fit against
each other and against writing the unit plainly, apply each finalist's failure line to this unit, then pick and
record why. A blind reader and a separate reviewer test the pick. Nothing is picked by feel, because nothing can be
picked that was not weighed against the rest.

## Levels

Walk the levels top down. A pick at a higher level binds the levels under it.

| Level | Unit | When | Mostly served by |
|---|---|---|---|
| Concept | the whole case study: its argument, order and through line | outline stage, once | cs argument, sequencing, tension; re structure, curiosity, memory |
| Section | each section of the page | outline stage, one unit per section | cs argument, evidence, honesty, compression, reader; re trust, evidence, pacing, medium |
| Line | a unit that carries weight on the skim path: the hero statement, a headline, an image caption, a closing line | copy stage, inside its section | cs evidence, compression, reader; re recognition, surprise, voice, form |

The third column says where to expect fits, never what to skip: every unit screens every entry. Units below the
line level (a single figure, a label) are covered by the anti pass rather than walked.

## The walk, per unit

Start the file with `node docs/tactics/tactics.mjs scaffold <file> <unit>...`. It lists every entry of both banks,
read live from the bank files, under each unit, so none can be forgotten. Then fill it in.

1. **Job.** One sentence: what this unit must do for the reader, and the ask ids it carries.
2. **Screen.** Read every entry in full (mechanic, example, how it fails) and give it one verdict with its reason:
   - `FIT` it could be this unit's one deliberate move. A device that would only polish a sentence is not a FIT
     at the concept or section level; give it `LEVEL line`. Goes on to the weigh.
   - `NO` it does not fit here, or it would fail here by its own failure line, or the unit already does it because
     a rule requires it. Say which.
   - `RULE` one of his rules forbids it. Name the rule and its file, by its path from the repo root. Entries in
     `docs/tactics/standing.json` come prefilled as RULE: his rules forbid them and earlier walks ruled them so.
     Overriding one needs the words "overrides standing ruling" and what changed.
   - `LEVEL` it works, but at another level. Start the reason with that level: `LEVEL line: ...`.
   - `CHECK` an anti entry (cs-t40 to cs-t49). Never picked; read in the anti pass.
   - `CARRY` line units only: the section already ruled this entry NO, RULE, CHECK or LEVEL concept or section, and
     the reason holds for the line. Anything the section ruled FIT or `LEVEL line` is weighed fresh.
3. **Weigh.** For every FIT entry: what it would do here for his reader, and its failure line applied to this unit
   (`Fails here if:`). At least two FIT entries are weighed; if only one fits, say why the rest could not.
4. **Pick.** One move, and at most one supporting move. Record:
   - `Pick:` and `Support:` ids with names.
   - `Why it's here:` what the move does for this unit, in plain words. This line goes into the outline.
   - `Reader:` what a cold hiring manager gets from it, tested against the reader file (for CS3,
     `reference/design-system-cs/restart/AUDIENCE.md`): does it survive a skim, does it read senior, does it hit a
     stop signal (a basic explanation, a structure he cannot follow, machine writing, the wrong plot)?
   - `Asks:` the ask ids it serves.
   - `Plain:` why the pick beats writing this unit plainly with no tactic. If it does not, pick nothing and say so.
   - `Risk:` the bank's failure line, applied to this unit, then `Guard:` what stops it.
   - `Runner up:` the next best FIT entry and why it lost. Never the support.
   - A pick bends no entry: if the move only works by reading the mechanic as something else, it is not a FIT.
5. **Blind reader.** A separate agent that has not seen the walk gets the reader file, the unit's job and the two
   finalists as A and B in random order, and picks one with a reason. Record it. It judges the effect on the
   reader only; it is not given his rules, so the screen and `standing.json` hold those. If it picks the runner up, reopen
   the pick: keep it with the reason the blind reader missed, or switch.

## After the units

- **Anti pass.** Read every anti entry against the planned moves at outline stage, and against the finished draft
  at copy stage: `CLEAR` with why, or `HIT` with the unit and the fix.
- **Review.** A separate reviewer, shown each unit's job, the reader file and every FIT candidate, answers two yes
  or no questions per unit: is the pick the strongest available, and was any entry screened out that should have
  been weighed? A no reopens that unit.
- **Into the outline.** Each section's `Tactic:` line names exactly its pick and support, and its "Why it's here"
  carries the pick's reason. Concept picks are named in the outline's front matter.

## What holds it

| Must happen | Held by |
|---|---|
| Every entry of both banks screened for every unit, with a reason | `tactics.mjs check` (reads the banks live; a missing, doubled or unreasoned entry fails; one reason pasted across many entries fails; a RULE must cite a file that exists) |
| Standing rulings not lost between walks | `tactics.mjs check` against `standing.json` |
| Pick weighed against other fits and against plain | `tactics.mjs check` (pick and runner up must be FIT and weighed; `Plain:` required) |
| Reason, reader, asks, risk and guard recorded | `tactics.mjs check` (every field present and non empty) |
| Anti entries used as checks, never as picks | `tactics.mjs check` |
| Blind reader run, disagreement resolved | `tactics.mjs check` checks the record is there and matches the finalists. It cannot prove an agent wrote it. |
| Outline tactics match the walk | CS3: `asks/loop/check.mjs outline` requires `TACTICS-<outline file>` beside the outline, passing, with each section's ids equal to its pick. The CS3 stage gate hook runs that check, so no page copy is written until it passes. Other case studies call `tactics.mjs check <walk> --outline <file>` from their own gates. |
| The pick is the best one | A request, not enforced: the separate reviewer above. Judgment no script can make. |

The script proves the walk is complete and recorded. It does not prove the picks are good; the blind reader, the
reviewer and his marks decide that.

## Rules that stay where they are

His copy rules live in `.claude/portfolio-rules.md` and `.claude/case-study-rules.md`, his headline rule (a
headline introduces the screen or problem, never the solution) in `reference/cs2/HANDOFF.md`, and each case study's
own ledgers of his asks hold the rest. A walk cites the file under `RULE`.
Nothing he says about tactics is quoted on a case study page.
