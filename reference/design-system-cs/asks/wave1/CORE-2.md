# CS3 core idea, rebuilt

2 Dec 2026. A proposal for Chadwick's checkpoint 1. Nothing here is confirmed until he says so.

It is built from the work: the Mondai records of what was made, the checked numbers and his two shipped pages. The direction he gave is the brief it follows. It is not used as proof of anything, and nobody is quoted. The reading of the work is offered for him to build on and correct. Where each claim comes from, and what could not be verified, is at the end.

## The core idea

CS3 is about an AI scalable design system: the one he built for Mondai, made so that AI can read it, interpret it and build Mondai's screens from it. Mondai needed a system like that because of where it stands: an AI product that has not launched, with more to design than a small part time team has hours for, a tight timeline and tools that kept changing, in the year AI became able to build inside a design file. So the system is designed for a reader that interprets: colours are named for their job, components say what they are for, the reasons behind its rules are kept with them and whatever has to hold on every screen is held by checks and by his approval. AI scalable means that Mondai's design can grow as AI's ability grows, without the quality of the product resting on who or what drew a screen. A reader leaves understanding what changes about a design system when AI builds from it, having seen how well this one is made and what it already does for a small team, and knowing it is still being built.

## Where the case study is going

It starts where Mondai stands, with the product and its situation. The library and what it once lacked are not the way in. From there it moves to the system as a piece of design: how it is made, and how each part is set up to be read by something that interprets. Then it shows the system at work, with AI building the screens of real sprints from it and his eye and approval where they count. It ends looking ahead, at what the system makes possible as AI gets better and at the parts that are still imperfect. Where it is heading is a small team whose design keeps scaling with AI.

The system's quality is shown, and numbers appear only where the record holds them up. It is a new thing built for a new situation, so no stretch of the page is a fault being repaired. This is a direction of travel. The order of the middle and the number of sections belong to the structure step.

## The problems it answers

Each one is a condition of Mondai's situation, either a pressure it works under or something that did not exist yet. None is a fault in the old library. What the library looked like at the start shows how far the system moved. It is never the reason the system was built.

1. More product than people. Mondai keeps growing, one feature after another with a mobile version ahead, and its design comes from one lead and a few part time designers. The system answers this by letting AI build screens from the same parts and rules the team uses, so that the amount of design can grow without the team growing at the same rate. That is what it is built for; the record does not yet show it as a result.

2. A reader that did not exist before. AI can now read a design system and build from it. But a system kept in a design file is written for people who already know the product, and the ways of handing a system to AI that existed assumed one kept in code. The system answers this by carrying its meaning with it: colours named for the job they do and offered only as those jobs, spacing on one ladder named by value with a guide to which step suits which job, descriptions on the components and the reason kept beside each rule.

3. No room to stop. The timeline is tight. Each feature has to get from strategy to developer handoff quickly and the next one is already waiting, so the product could not pause while its foundation was worked on. The system answers this by being built inside the live work, with its rules settled on real screens during real sprints, and by letting screens arrive at handoff already following it.

4. One person's eye. Every build at Mondai comes to him for review, and when AI builds, more work arrives than one lead can look at closely. The system answers this by making his standard something that can be read and tested: his calls are recorded with their reasons, the ones a script can test became checks on the real design file and what only judgment can settle still comes to him.

5. A field that keeps moving. The tools, and the accepted ways of giving AI a design system, changed more than once during the year, so a system fitted to one tool would date quickly. The system answers this by being decided in one place, with colours named by job, components described by use and reasons kept with the rules instead of written for one tool, so it can be handed to whatever comes next. Its reach past the design file is still being built.

A possible sixth, held lightly because it is CS2's ground: Mondai's own pages are written by AI for each user, so parts of the system had to work for content no designer sees in advance.

On the page these do not sit in one block at the top. The opening can carry the situation in a few plain sentences, the way his shipped pages do in their first paragraphs with no section called problem. After that each pressure comes back at the part of the system that answers it, as the reason that part is made the way it is. His framework page already works like this: the action item part opens on the AI still being built when its page was designed, and the falling behind part opens on what a short week feels like to a user.

These pressures stay true after the system exists. The product keeps growing and the tools keep moving, so the system is how Mondai works under them and none is told as a fault followed by its fix. The fourth and fifth are only partly answered today, and they come back near the end as what is still being worked on. Which pressure sits where, and whether five is the right number, is for the structure step.

## Asks covered

- A7. The whole file is built from the Mondai records, the checked numbers and his shipped pages, listed under the next heading. His messages and notes are used only as the brief for direction. No sentence of his is quoted, and nothing he said is used as support for how he thinks. Two plain facts come from his answers in `ANSWERS.md`, the file this job was told to use for facts: that he built the system and what he started with.
- A8. The core idea and the problems are stated as what the system is and does. No part of this file traces a line of reasoning back to him alone or lays his thinking out as a record. The reading of the work is put forward as a proposal for him to build on and confirm at checkpoint 1.
- A14. The section on the problems gives five conditions of Mondai's situation and one possible sixth, each with how the system answers it, and its last two paragraphs say how they sit through the page instead of at the top. The section on where the case study is going says that no stretch of the page is a fault being repaired.
- Also kept in view, owned elsewhere: A15 (the order, the placing and the count are left open) and A16 (the point, the context, the craft, how it works, the numbers and the unfinished parts all stay in the idea together).

## What each claim traces to, and what is not verified

Paths starting `mondai/` or naming a Mondai file are in the Mondai repo. N numbers are rows in `reference/design-system-cs/NUMBERS.md`.

Checked against a file I read:

- He built the system, from a starting kit of a button, a palette, four brand images and two typefaces: `reference/design-system-cs/ANSWERS.md`, items 1 and 4.
- Mondai is an AI product and has not launched: the opening of `site/mondai/framework/index.html`; the Terminology section of `mondai/reference/PRODUCT_KNOWLEDGE_ARCHIVE.md`.
- A small part time team: `reference/cs1/02-EVIDENCE_1.md`, line 12.
- A lot to design and more ahead: about 300 screens across five sprints (`design-system-ai/EVIDENCE.md`, working time and screens per sprint) and a mobile transition of roughly 120 screens (the archive, Where the designs are ahead of this document).
- Features run back to back from strategy to handoff in days: N1 to N5.
- AI became able to build in the design file during 2026, the ways of giving AI a system kept changing and the tools that promised fidelity read a system from code: `design-system-ai/RESEARCH.md`, findings 1, 3 and 4, as that research stood on 2 Oct 2026. One agent building three screens in Figma from the library: N18.
- Colours named by job and offered only as roles: `mondai/reference/DECISIONS.md`, 17 Oct and 22 Oct; N32. Spacing and radius are one ladder named by pixel value, with the job deciding the step: `DECISIONS.md`, 12 Nov (the 17 Oct job names for spacing were withdrawn on 19 Oct). Components described for use: N22.
- Reasons are kept with the rules: the entry format at the top of `DECISIONS.md` (a Why line and a Decided by line on each entry) and the opening of the archive.
- Checks and his approval: `DECISIONS.md`, 20 Aug (approval gate), 24 Sep (rules files need his sign off), 2 Oct (his review rules as check questions) and 16 Oct (a correction lands as a hook, a script or a line for judgment); `ops/check-ledger.md`; N9 and N14.
- Built inside the live work, rules settled on real screens: `DECISIONS.md`, 27 Sep (spacing set from previews of real screens); N1 (system work on a day inside the Peer Connect sprint); `design-system-ai/EVIDENCE.md` (the rebuild ran from 18 Sep).
- Screens arrive at handoff already following the system: N9. Sprints built on the rebuilt library: N2 and N3.
- Every build comes to him for review: `DECISIONS.md`, 8 Oct (screens are built in Figma and reviewed by him); N12.
- How his shipped pages open and carry tension inside their parts: `site/mondai/framework/index.html` and `site/haven/index.html`, read in full.

My reading, for him to confirm:

- That the system is designed for a reader that interprets. The records support both halves: judgment is left with the reader where a fixed rule misfired (`DECISIONS.md`, 9 Oct) and a check or a firmer rule is added where a reading went wrong (`DECISIONS.md`, 2 Oct, content frames end on a column edge). The phrase and the framing are mine.
- The meaning given to AI scalable. The nearest record is an aim in `design-system-ai/PLAN.md`, goal 4, that the system teaches whoever builds next, person or agent. The definition here is a proposal.
- That Mondai has more to design than its team has hours for. The screen counts and the team size are recorded. The comparison is an inference.
- The grouping into five problems and the possible sixth.

Not verified, or limited:

- The tight timeline is taken from the direction for this work. The record shows short back to back sprints, but no file I read says what sets the deadline. It is used as a pressure with no dates.
- The team size is from the CS1 evidence file. I did not check that it still holds in late 2026.
- What the system already does is narrower than the idea may sound. The record supports cleaner handoffs (N9) and sprints of a few days (N2, N3). It does not support faster drawing (N6), fewer review rounds (N12) or fewer repeated comments (N13). Fresh agents working from the library alone made about as many mistakes after the rebuild as before (N17), and component wiring is unfinished (N25). The copy has to stay inside this.
- Reach past the design file. Code names exist on nearly every variable (N21), and a generated contract for other tools was a target on 2 Oct (`design-system-ai/INTEGRATION-PLAN.md`). I did not find evidence that it exists today.
- Whether anyone other than him builds with the agent setup. On 2 Oct the record said nobody yet (`design-system-ai/CASE-STUDY-BLUEPRINT.md`, part one). I did not find a later record.
- The outside research in `RESEARCH.md` was claim checked by the Mondai session that wrote it. I did not reopen its sources.
- N23 is on hold in `NUMBERS.md` until the tokens audit is settled, so it is not used here.
