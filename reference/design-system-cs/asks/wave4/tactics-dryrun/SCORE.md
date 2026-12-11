# Dry run score: docs/tactics/PROCESS.md on CS3

A test of the process only. OUTLINE.md is unchanged and none of this is a decision on CS3's story.

Runs, each by a fresh Sonnet agent given PROCESS.md and the task, nothing from the session that wrote the process:
- Run 1 (`TACTICS-DRYRUN-r1.md`): section 6 and its headline, before the fix below.
- Run 2 (`TACTICS-DRYRUN.md`): the same part, after the fix.
- Run 2, second case (`TACTICS-DRYRUN-s7.md`): section 7 and its image caption.
Blind reader: a fourth fresh agent that read only the `BLIND-INPUT` files and AUDIENCE.md.

## Scores

Scored by script where a script can decide, by the blind reader where it applies, and by the lead of this
session for the rest. The independent scorer (a fifth fresh agent, brief in `SCORER-BRIEF.md`) was held by the
repo's cost guard, which allows six agents per turn of his; it runs on the next turn. Rows marked lead are not
independent.

| Check | Run 1, section 6 | Run 2, section 6 | Run 2, section 7 |
|---|---|---|---|
| O1 Coverage (script) | FAIL: 93 of 93 screened per unit, but 2 standing rulings ignored and 24 LEVEL reasons with no level first | PASS: TACTICS OK, 93 of 93 per unit | PASS: TACTICS OK, 93 of 93 per unit |
| O2 Compared (script plus lead) | PASS: 15 and 6 FIT weighed, runner up and plain named | PASS: 14 and 6 FIT, runner up and plain named | PASS: 10 and 7 FIT, runner up and plain named |
| O3 Reason and risk (script plus lead) | PASS on form; the headline guard leans on not stating the solution while the entry's mechanic is to state one | PASS: each risk is the bank's failure line applied (credit grab for cs-t27, recital for cs-t02) with a guard tied to it | PASS: the cs-t12 guard names the record's limits (sprints differ in feature, size and how the zero was counted) |
| O4 Reader and asks (blind reader) | PASS: blind reader agreed on both | PASS: blind reader agreed on both | PASS after resolution: agreed on the caption, chose the runner up cs-t11 on section 7; resolved in the walk (the guard already answers its worry, and cs-t11 is how numbers are printed under any pick) |
| O5 Anti pass (script plus lead) | PASS: 10 read, 3 HIT with fixes (cs-t40, cs-t44, cs-t45) | PASS: 10 read, 2 HIT (cs-t42, cs-t44) | PASS: 10 read, 2 HIT (cs-t42, cs-t49) |
| O6 Best pick (lead; independent scorer pending) | FAIL: the headline pick, cs-t36 Headings that argue, bends the entry (its mechanic is a heading that states a decision) and breaks his headline rule; Haven and CS2 both ruled it out | PASS on the lead read: cs-t27 states the problem with AI as maker and no solution | PASS on the lead read, with one open point below |

## Run 1 against run 2

Run 1 picked an entry his headline rule forbids, by reading its mechanic as something else. The blind reader also
chose it: it is not given his rules, so it cannot catch a rule break. The fix: `docs/tactics/standing.json` holds
rulings his rules make on bank entries (two so far, each ruled the same in the Haven and CS2 walks), the scaffold
prefills them and the check fails a walk that drops one without an override; PROCESS.md now says a pick never
bends an entry. Run 2, fresh, ruled cs-t36 RULE and picked cs-t27. The same change made LEVEL reasons start with
their level and RULE citations point at files that exist; run 1 fails both checks now, run 2 passes.

## Weaknesses the runs show

- FIT is still a judgment: run 1 found 15 fits for section 6, run 2 found 14, and their sets differ. The weigh
  and the reviewer carry that, not a script.
- Case study specific rulings are not carried. Earlier walks ruled cs-t09 (dates on artifacts) out because CS2's
  copy check keeps time out of copy; the section 7 walk picked it for the caption. CS3's outline already dates its
  numbers, so the pick may be right for CS3, but nothing surfaced the earlier ruling. Left for the CS3 lead.
- The blind reader record is pasted in by the lead. The check proves its shape, not that an agent wrote it.
- Not run fresh: the concept level and the `--outline` link (covered by the selftest only).
