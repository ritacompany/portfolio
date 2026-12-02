# Judge: CORE-2 against his checkpoint 1 notes (2 Dec)

A fresh judge that did not write the revision. Read in this order: his notes verbatim
(`../source/2026-12-02-checkpoint1-notes.md`), `CORE-2.md` as it stands in the working tree, `GATES-CP1.md`, then
the committed version (`git show HEAD:reference/design-system-cs/asks/wave1/CORE-2.md`, commit 677e90f) for the
comparison. Every source the new claims cite was opened.

## His points, one by one

### 1. AI product framing (his words: "I don't know mentioning it as an AI product is necessary ... it could be confusing and it's probably unnecessary")

Met. "An AI product that has not launched" is gone from the core idea. The phrase "AI product" appears nowhere in
the file, not even in the trace section (grep, 0 hits; G2's check passes). The trace line now reads "Mondai has not
launched", which the opening of `site/mondai/framework/index.html` supports ("Mondai hasn't launched"). The possible
fifth problem (pages written by AI for each user) still mentions AI inside the product, but it is held lightly as
CS2's ground and is about the system, not the framing of why, so it does not undo his note.

One knock on effect: the core idea now says "the design system a product like this is expected to have". With "AI
product" removed, "like this" points at nothing in the paragraph. The words echo his ("a startup representing a
product like this is the expectation") but on the page they leave the reader asking "like what". Fix 1 below.

### 2. People as a driver (his words: "it's more about using the resources we have available because we're literally a startup ... So we had to develop our own system for this product ... it's not the lack of people themselves that drove us")

Met. The old problem 1, "More product than people", and the core idea clause "more to design than a small part time
team has hours for" are both gone, and so is the inference that went with them. In their place:
- The core idea: a startup "building the design system a product like this is expected to have with the resources it has".
- Problem 1, retitled "A system of its own, built with what it had": startup, expectation, built with its resources
  (one lead, a few part time designers and AI), "Mondai's own, made for this product". This carries "develop our own
  system for this product" closely.
- His "AI makes it easier so you can build with less people, sure" is kept as one thing AI makes easier, stated
  explicitly as not the reason.
- The trace section moves startup, expectation and "people did not drive it" into "Taken from his direction", with
  what the record does and does not show. That is the honest place for them: no file uses "startup", and none states
  the expectation.

"Small team" survives twice (the reader's takeaway and where the page is heading). Both describe, neither gives a
cause, and his note says people "can be mentioned". Not a fault.

Small gap: the core idea paragraph itself does not say "its own". The idea is carried by problem 1, but the
paragraph he reads first is where his "our own system" belongs. Folded into fix 1.

### 3. "If a judge fails the same thing twice"

Not in `CORE-2.md`, and not in `RUN-LOOP.md` or any file in this folder by that wording. It is a question about the
run loop as it was explained to him in the checkpoint 1 chat message. It needs a plain answer from the lead in chat;
nothing in CORE-2 can meet it. Outside this judgment, flagged so it is not dropped.

### 4. Tight timeline (his words: "I don't want to feel like ... we were working too slow ... making that the main point or giving too much importance to it ... could cause an issue" and "this was the time to do it")

Met.
- "A tight timeline" is gone from the core idea, and the old problem 3, "No room to stop. The timeline is tight", is
  gone from the list. The word "tight" does not appear in the file.
- A paragraph after the list says timing is not a pressure, sprints are the setting where AI is useful and part of
  what set the work going (his "to some point what triggered it"), and "it was also simply the time to do it: there
  was room for the work". His "this was the time" is carried in the core idea, in where the case study is going and
  in this paragraph.
- Nothing in the core idea or the problems implies slowness. The trace section moves deadlines to "Not verified" and
  says the page presents no speed motive.

One logic slip in the core idea: "this was the time to do it: there was room for the work, AI had become able to build
inside a design file that year and the tools around it kept changing." Changing tools is not a reason it was the time;
it is the opposite kind of fact, a pressure. In a list that follows "this was the time", it reads as a reason. Fix 1.

Optional: the doc denies slowness three times ("nowhere does the page read as a team that was too slow", "None of this
says the team was working too slowly", the deadlines note). These are notes about the page, not page copy, so none
breaks his ask. But saying "too slow" three times in a document he reads keeps the idea in front of him. One mention,
in the "Where the case study is going" paragraph, is enough.

### 5. Nothing he did not mark lost

Compared line by line with commit 677e90f. What went is exactly what his notes marked: the AI product clause, the
people driver and its inference, the tight timeline clause, the "No room to stop" problem and the deadline note that
supported it. What those carried that he did not object to was kept:
- "Built inside the live work, with its rules settled on real screens during real sprints" and "screens arrive at
  handoff already following it" moved from old problem 3 into the timing paragraph, with the same sources.
- The product growing, one feature after another with a mobile version ahead, moved into problem 1, with the same
  sources (about 300 screens, the roughly 120 screen mobile transition).
- "In the year AI became able to build inside a design file" and "tools that kept changing" stay in the core idea.
- Problems "A reader that did not exist before", "One person's eye" and "A field that keeps moving" are unchanged
  word for word. The "partly answered today" sentence was renumbered correctly (third and fourth), and the count
  wording (four, a possible fifth) is consistent in the problems section, the Asks covered list and FRAMING.md.
- Every "Not verified, or limited" item from the earlier version is still there.

The only loss he did not mark: "the product could not pause while its foundation was worked on". That clause only
made sense as part of the timeline pressure he asked to drop, and the fact under it (the system was built inside live
sprints) is kept. Not a fault.

## New claims against their sources

Opened each file the new or moved claims cite:
- `ANSWERS.md` item 8: "because i had time? and wanted nice screenshots?" about the 18 to 19 Sep redo of the
  library documentation pages. CORE-2 uses it for that one part only and says the item leaves open what started the
  late September grid, spacing and button decisions. Accurate. Asks covered now says three facts come from ANSWERS,
  which matches.
- `ANSWERS.md` items 1 and 4: he built it; the starting kit. Accurate.
- `reference/cs1/02-EVIDENCE_1.md` line 12: "Team of about 5 to 6 designers, volunteers, 2 to 20 hours a week". Supports
  part time designers; the founder and his role are in "Origin and role" as cited. Unchanged from before.
- `design-system-ai/EVIDENCE.md` line 26 (rebuild from 18 Sep) and NUMBERS N1 (Peer Connect window 20 to 26 Sep, with
  23 Sep spent on design system boards): support the dates given for "sprints are part of what set the work going",
  and CORE-2 correctly says the record shows no cause.
- NUMBERS N1 to N5: sprints one feature after another. Accurate.
- `site/mondai/framework/index.html`: "Mondai hasn't launched". Accurate.

Claims with no file behind them (startup, the expectation, people not the driver, "room for the work" for the whole
system) are all listed under "Taken from his direction" with what the record shows beside each. None is presented as
checked. No new claim lacks its source.

## Gates

- G1: `node check.mjs core` prints CORE_OK. Pass.
- G2: no "AI product" above Asks covered. Pass (none in the whole file).
- G3: met, see point 2.
- G4: met, see point 4.
- G5: this file.

## Verdict

Ready. All four of his points on the core idea are met against his own words, nothing he did not mark was lost and
every new claim either traces to a file that says it or is labelled as his direction. Apply fix 1 before it goes to
him; it is wording only, inside the paragraph he reads first, and changes no substance. Fix 2 is optional.

Fix 1 (core idea, second sentence). Current: "Mondai is a startup that has not launched, building the design system a
product like this is expected to have with the resources it has, and this was the time to do it: there was room for
the work, AI had become able to build inside a design file that year and the tools around it kept changing."
Problems: "like this" has no antecedent now that AI product is gone; changing tools is listed as a reason it was the
time; "its own" is missing from the paragraph. Suggested: "Mondai is a startup that has not launched, and its product
is expected to have a design system of its own, so it built one with the resources it has. This was the time to do
it: there was room for the work and AI had become able to build inside a design file that year, even as the tools
around it kept changing."

Fix 2 (optional). Keep the slowness denial once, in "Where the case study is going", and cut the last sentence of the
timing paragraph ("None of this says the team was working too slowly or had to find a way to go faster.").

Outside CORE-2: his question about a judge failing the same thing twice is about the run loop and needs a plain
answer from the lead in chat.
