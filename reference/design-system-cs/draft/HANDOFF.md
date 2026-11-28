# Design system CS: handoff

28 Nov 2026, updated in the "Portfolio: CS3 frame and next steps" session after his frame ruling; first written at the end of the "Portfolio: closer design system case studies for CS3" session. Branch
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

- 28 Nov: "yes" to CS3 taking Marques's shape: how the system works for agents first (the
  mechanism and the test), the craft (colour, layout, components) folded in as evidence, the detailed
  system tour left for later. Outline 2 is reordered to it (`../outline-2/MATERIAL.md`, Sections).

## Open, his call

- Whether the agent test after run may add three scratch pages ("Agent test" pages) to the MVP
  Figma file, as the before run did. The protocol is ready in Mondai and scores against the saved
  reference, so the deleted before pages are not needed.

## Next action

1. The agent test after run (N17), once he agrees to the scratch pages: three fresh agents, the brief
   in Mondai `design-system-ai/evidence/agent-test/PROMPT.md` word for word, scored with `compare.mjs`
   against the saved reference (`AGENT-TEST-BEFORE.md` item 9).
2. A section plan from the references, per section of the reordered outline.
3. Content blocks in the new order: the agent test, proving the checks, the system changes with
   colour and layout as evidence, the result.
