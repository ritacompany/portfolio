# CS3 restart: plan and acceptance (1 Dec, his message on round 1)

## His asks, in order (read back before any work)
1. The block started in a weird place; the reader we write for is missing.
2. Leave layout alone for now. Work out the information each section carries first; the layout pool was forcing structure onto a case study that is different.
3. Prove the proper skills, tools and checks are used (humanizer named).
4. Headlines are random and do not read like a case study. The case study has to be introduced.
5. The hero ("Design System CS" and its text) makes no sense and does not look right.
6. At least three real problems, each with how it was solved. Not tiny problems with a story built around them. Why the system had to exist; a problem can be a lack of something or where the market is.
7. The point is an AI responsive, scalable system, told from how he set Mondai up. It can be made to sound better than the bare record.
8. A starting point and a sense of story, without a rigid formula.
9. Use case study tactics and general writing tactics.
10. Have a session analyse the process: what does this kind of case study need that the current method does not give it. Do not stay inside the current setup.
11. Every session uses the skills properly, looks for solutions, researches what was done and what he liked.
12. Use the harness: a strong checklist, several sessions in parallel.
13. Bar: 10 of 10 on the ask at 90 to 95 percent confidence or it does not go to him.

## Tension to resolve, not ignore
30 Nov he rejected a problem then fix loop ("a horrible, horrible, horrible case study concept"). 1 Dec he asks for at
least three problems and how each was solved. Reading: problems are why the system exists and what it had to answer,
told once as the setup and carried through the sections, not a repeated problem, fix, problem, fix template. The story
leaf states how it honours both.

## Acceptance criteria (the reviewer scores each 0 to 10 with a confidence)
- A1 Reader: who CS3 is written for and what they should leave knowing is stated, and every section serves it.
- A2 Starting point: the hero and opening say what Mondai needed and why a design system had to be built, before any detail.
- A3 Problems: three or more substantive problems (why build, what was missing, what building with AI at scale demanded), each with how it was solved; none trivial, none invented, each sourced and marked.
- A4 Story: start, problems, what was built, how it works now, what it delivers. Reads as one case study, not a feature tour and not a looping formula.
- A5 Headlines: each introduces its section in plain words a stranger follows; three lines at most at 840.
- A6 Hero: title, role lines and statement make sense to a stranger and match his built hero anatomy.
- A7 Content only: each section lists its information and the image it needs; no layout picks.
- A8 Main point: an AI responsive, scalable system is the spine.
- A9 Truth: framed to sound strong, every claim traces to reference/ or the Mondai repo, marked CONFIRMED, ESTIMATE, PARAPHRASE, INFERENCE.
- A10 Voice: humanizer run as the skill (draft, audit, final) with its log; copy check passes; no dashes, no Oxford commas; never Mondai's mission as his positioning.
- A11 Tactics: named case study tactics applied (the case-study skill, his liked references, what he approved on CS2 and Haven), each pointed to where it shows.
- A12 Process: why the canvas loop misfit CS3 and what changes, with the skills each step uses.
- A13 Reader check: three Sonnet runs, every section PASS.
- A14 Review: an independent reviewer scores A1 to A13 at 10 with confidence 0.9 or more; anything less goes back.

## Tree
- L1 audience and taste (judgment): restart/AUDIENCE.md
- L2 problems and evidence (judgment): restart/PROBLEMS.md
- L3 process and tactics (judgment): restart/PROCESS.md
- L4 story and section information, hero included (judgment, needs L1 to L3): restart/STORY.md
- L5 reader check (mechanical, needs L4): reader-check/restart/
- L6 independent review (judgment, needs L4, L5): restart/REVIEW.json

| Leaf | Owns | Needs | Tier | Wave | State |
|---|---|---|---|---|---|
| L1 | restart/AUDIENCE.md | none | judgment | 1 | READY |
| L2 | restart/PROBLEMS.md | none | judgment | 1 | READY |
| L3 | restart/PROCESS.md | none | judgment | 1 | READY |
| L4 | restart/STORY.md, restart/HUMANIZER-LOG.md | L1 L2 L3 | judgment | 2 | BLOCKED |
| L5 | reader-check/restart/** | L4 | mechanical | 3 | BLOCKED |
| L6 | restart/REVIEW.json | L4 L5 | judgment | 3 | BLOCKED |

Limit: mondaihistory could not be attached in this session (refused); realign/CONTEXT.md already holds its 51 checked quotes.
