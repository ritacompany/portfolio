# Gates: tactics selection process

OWNS: docs/tactics/**, reference/design-system-cs/asks/loop/check.mjs, reference/design-system-cs/asks/wave4/tactics-dryrun/**, CLAUDE.md

Scope: a process for choosing tactics from both banks at the concept, section and line levels, a script the case study gates call, wired into the CS3 outline gate, a dry run on one CS3 part in a fresh context scored against the output checks, a plain summary for him. OUTLINE.md and his notes are not touched.

Output checks (written before the steps; the dry run is scored against them):
- O1 Coverage: every entry of both banks gets a verdict with a reason for every unit walked.
- O2 Compared: every pick beat at least one other fitting tactic and beat writing the unit plainly, and the runner up and why it lost are named.
- O3 Reason and risk: every pick says why it is here, what the reader gets and how the bank says it fails, applied to this unit, with the guard against it.
- O4 Reader and asks: every pick names his reader's test and his ask ids, and a blind reader given the two finalists agrees, or the disagreement is resolved in writing.
- O5 Anti tactics as checks: every anti entry is read against the planned moves, clear or hit with a fix.
- O6 Best pick: a separate reviewer, shown every fitting candidate, finds no stronger pick and no tactic wrongly screened out.

- [x] G1: the tactics script catches every planted fault in its own selftest and passes a clean walk
  CHECK: node docs/tactics/tactics.mjs selftest
  EXPECT: TACTICS SELFTEST OK
  EVIDENCE: run 11 Dec, exit 0, TACTICS SELFTEST OK (clean walk passes; 35 of 35 planted faults caught)
- [x] G2: the CS3 loop check selftest still passes with the outline now requiring a tactics walk (planted missing walk and mismatched pick caught)
  CHECK: node docs/tactics/gates.mjs loop
  EXPECT: SELFTEST OK
  EVIDENCE: run 11 Dec, exit 0, SELFTEST OK (outline: 16 of 16 planted, including no walk and a section naming a tactic its walk did not pick)
- [x] G3: the current CS3 outline now fails the outline check for want of a tactics walk, and the stage gate hook blocks page copy on that basis (enforcement shown blocking)
  CHECK: node docs/tactics/gates.mjs enforce
  EXPECT: ENFORCED OK
  EVIDENCE: run 11 Dec, exit 0, ENFORCED OK (the wave 4 outline printed OUTLINE OK before the change and fails now; the stage gate in a probe copy blocked a page write with exit 2)
- [x] G4: the dry run walk passes the tactics check (O1, O2, O3, O4 and O5 structure)
  CHECK: node docs/tactics/tactics.mjs check reference/design-system-cs/asks/wave4/tactics-dryrun/TACTICS-DRYRUN.md
  EXPECT: TACTICS OK
  EVIDENCE: run 11 Dec, exit 0, TACTICS OK (run 2; run 1 kept as TACTICS-DRYRUN-r1.md fails the same check)
- [x] G5: OUTLINE.md and his notes file are unchanged from the base branch, and no new file has a dash
  CHECK: node docs/tactics/gates.mjs untouched
  EXPECT: UNTOUCHED OK
  EVIDENCE: run 11 Dec, exit 0, UNTOUCHED OK
- [ ] G6: the dry run was written by a fresh Sonnet agent from PROCESS.md alone and scored by a separate fresh agent against O1 to O6, scores in tactics-dryrun/SCORE.md
  EVIDENCE: partly met. Three fresh walker runs and a fresh blind reader done (tactics-dryrun/). The independent scorer was held by the cost guard (six agents per turn); SCORE.md holds script and lead scores marked not independent; SCORER-BRIEF.md runs it next turn.
- [x] G7: summary for him written in docs/tactics/SUMMARY.md, the branch pushed, draft PR open, the CS3 lead messaged with the result and the link
  CHECK: node docs/tactics/gates.mjs pushed
  EXPECT: PUSHED OK
  EVIDENCE: run 11 Dec, exit 0, PUSHED OK; draft PR https://github.com/ritacompany/portfolio/pull/105
