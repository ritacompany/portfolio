# Design system CS: handoff

29 Nov 2026, new CS3 lead (picked up on his ask of 29 Nov: "can you have a new session pick up where that
left off then?"). CS3 is now written by `reference/design-system-cs/WORKING_LOOP.md` on main (his yes,
28 Nov); where anything below or in `../outline-2/MATERIAL.md` differs, WORKING_LOOP wins. Branch
`claude/busy-hawking-pf14c4`, draft PR #47 into `claude/design-system-cs-draft` (not merged). Read this
first. Nothing here quotes Mondai sources.

## Where it stands

- Step 1 of WORKING_LOOP, the skeleton, is published and waiting on his marks:
  https://claude.ai/artifact/X2P5ierJGjUsZwvuCkhyeB (source `../skeleton/sections.json`, built by
  `../skeleton/build.py`). Six sections from outline 2 in Marques's shape, each with its job, decisions,
  evidence, visual and one move to borrow; he marks yes, change or cut. The one pick is how section 5
  tells the after run (lead with the defects, my pick; lead with the total; move it to the ending).
- Marks save to the page db, collection `marks` (one doc per item: s1 to s6 and p5; `marks/finished`
  when he presses Send to Claude). Read them with ArtifactData list on that URL.
- Checks run on the skeleton: an independent claim check (about 95 claims, 0 wrong, 1 unsupported fixed,
  caveats applied: date tile label still grey, mono labels 11 texts to 4 with run 3 up by one, N25 dated
  19 Oct), the canvas copy guard and the tool check at five widths.
- Corrections made on the skeleton: the pressed lighter than hover rule is off section 4 (undone 28 Oct);
  GAPS item 15 is answered (ANSWERS.md item 15, any frame can be shown); outline 2 cited N16 for the
  agent test scorer, but N16 is the screen critic (section 3).
- Source nit for whoever edits NUMBERS.md next: N17's Method line still says the after run has not
  happened; its After lines are right.

## His rulings since 20 Nov, in his words

- 20 Nov, on starting from an outline: "Can you show me an outline of like the concept or the idea? So
  I'd rather do that first before I read any like details because I have a feeling that the outline may
  not be what I prefer" (from `reports/cs3-process/RETROSPECTIVE.md` on main).
- 20 Nov: Peer Connect baseline is 5 days, from the records; never ask him. Stay on the 2026 work, no
  early build decision added (`FRAME.md`, Decided by him; recorded as paraphrase on
  `claude/design-system-cs-draft`).
- 21 Nov: outline 2 replaces draft 1; content first, story last (paraphrase, `../outline-2/MATERIAL.md`).
- 23 Nov, rejecting colour round 1: "idk why we have a section abotu color either this is a mess. you are
  not doign this anything like the past case study what is happening??" and "this all needs humanizer his
  is awful. i have seen yo write with these exact patterns over and over and over on my previous case
  study." (RETROSPECTIVE.md). The round (`../versions/colour.md`) is a source of facts only; its text is
  not reused. Colour now sits in section 4 as evidence under his 28 Nov yes; the skeleton asks him to
  mark it.
- 24 Nov, on Nayara Marques's page (https://nayaramarques.com/design-system): "these are really,
  really, really good reference" and "really valuable structure for us to base our ... case study off of".
- 25 Nov: judge seniority by experience, not the word senior. "yes" to the hook that blocks starting a
  session with no repository.
- 28 Nov: "yes" to CS3 taking Marques's shape (agents first, craft folded in as evidence, the system tour
  left for later). "yes" to three scratch pages in the MVP file for the agent test after run. Yes to
  WORKING_LOOP as how CS3 is written.
- 28 Nov, on what comes next: "here's what's next, and get my thoughts so I can decide whether or not
  that's what direction I want to go next" (RETROSPECTIVE.md).

## Open, his call

- His marks on the skeleton and the section 5 pick, on the page above.

## Next action

1. Read his marks from the page db; read his notes back as a numbered list before acting on them.
2. Apply changes to the skeleton until every section is yes and the pick is made (step 1 settled).
3. Step 2: gather his words per section into the draft, marked as his. Then step 3, the rough page.
