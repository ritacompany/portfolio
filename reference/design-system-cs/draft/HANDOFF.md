# Design system CS: handoff

28 Nov 2026, end of the "Portfolio: closer design system case studies for CS3" session. Branch
`claude/busy-hawking-pf14c4`, draft PR #47 into `claude/design-system-cs-draft` (not merged). Read
this first. Nothing here quotes Mondai sources (public repo).

## Where it stands

- Outline: `../outline-2/MATERIAL.md` (six sections, content first, story last). Colour round 1 is
  written (`../versions/colour.md`, three versions); whether he has commented on it is not recorded
  here: check the file and git before asking him.
- Numbers: `../NUMBERS.md`. Strongest: N9 (faults handed off 596 to 0), N14 to N16 (checks proven on
  planted mistakes, the calibrated critic). Biggest gap: N17, the agent test, has a before (about 31
  mistakes a build) and no after run.
- References, now done: 50 pages judged against CS3 in one table, `../research/examples/COMBINED.md`
  (12 pass; per page detail in `RELEVANCE.md`, `CLOSE-3-EXAMPLES.md`, `CLOSE-EXAMPLES.md`,
  `CLOSE-2-EXAMPLES.md`). Private archive of screens and page text:
  https://claude.ai/artifact/AaPQccq74qnUChWtTgnjR4
- The comparison plan in `../research/examples/STRATEGY.md` (a baseline page, lenses A to E, a gap
  matrix) has not been run.

## Decided (his words)

- 21 Nov: outline 2 replaces draft 1; content first, story last.
- 24 Nov, on Nayara Marques's page (https://nayaramarques.com/design-system): "these are really,
  really, really good reference" and "really valuable structure for us to base our ... case study
  off of".
- 25 Nov: judge seniority by experience, not the word senior.
- 25 Nov: "yes" to a hook that blocks starting a session with no repository
  (`.claude/hooks/session-repo-guard.mjs`).

## Open, his call

- Whether CS3 switches to Marques's shape: how the system works for agents first (the mechanism and
  the test), the craft (colour, layout, components) folded in as evidence, the detailed system tour
  left for later. He raised it 24 Nov ("this should actually be more of a scalability" story, detail
  "later on"); the previous session recommended yes and he has not ruled.

## Next action

Discuss with him before building anything: lay out what is next, with a pick, and let him choose.
The candidates, in the previous session's order:
1. Rule on the frame (the open call above). Everything after depends on it.
2. The agent test after run (N17): the same screens, fresh agents, counted the same way. Every
   strong reference proves itself this way and CS3 cannot without it. The run happens in the Mondai
   repo (`ritacompany/mondai`, `design-system-ai/evidence/agent-test/`), attached with add_repo.
3. A section plan from the references: for each outline section, the one or two pages and the exact
   move to borrow (`COMBINED.md` already tags each page with a section).
4. Colour round 1: his review, then round 2, or folding it into the new frame.
