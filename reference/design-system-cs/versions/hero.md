# Hero, round 1 (14 Dec)

The first block of the page, on the approved outline (`../asks/APPROVED.md` A4, `../asks/wave4/OUTLINE.md` section 1).
Anatomy is his Haven and framework hero (`.claude/skills/case-study-canvas/SKILL.md` Block anatomy,
`../synthesis/HIS-PATTERN.md` "The hero"): title, meta row above the rule, the mark, one statement on the left, two
paragraphs on the right (the second in neutral 525), then the image as the page steps into the case. Nothing sits
above the hero, so the reader knows nothing yet (`reference/cs2/reader-check/known-hero.md`).

Tactic (outline section 1): cs-t06 Answer first with cs-t25 Steal the thunder. The bank's warning on Answer first
(`docs/about-source/case_study_tactics.html` t06): it fails when the answer is a deliverable ("I built a design
system"); the answer has to be a decision someone could disagree with. So every version's answer is the AI scalable
decision (meaning kept in the file, so quality doesn't rest on who drew a screen), and "I designed and built it" is
the fact under it, never the answer itself. Steal the thunder (t25): the unfinished part is one the reader will
certainly meet in section 8, so it is said here first, in his frame.

## Points

Images the points need: none. His 15 Dec note: the introduction has no visuals; the starting kit image moves to the
block below the hero (`../asks/APPROVED.md` A4 changes).

- **A. The situation and the stake.** Decided: Mondai hasn't launched, a product like it is expected to have a design
  system of its own, and AI can now build screens inside a design file, so what it builds is only as good as what the
  system tells it. Weighed: leading on a small team or a tight timeline. Both lost on his 2 Dec notes: the reason was
  using what Mondai had as a startup, not a lack of people, and the timeline is not the main point. CONFIRMED:
  `../asks/APPROVED.md` A2 (core idea, frozen); `../asks/source/2026-12-02-checkpoint1-notes.md`; outline section 1
  and Opening line.
- **B. Where he came in and what he made.** Decided: it started as a button, a colour palette, four brand images and
  two typefaces, and he designed and built the system from there. Weighed: telling it as AI building the system with
  him reviewing; rejected 4 Dec, he designed and built it and AI helped make it AI scalable under his direction.
  CONFIRMED: `../ANSWERS.md` items 4 and 17.
- **C. AI scalable, in plain words.** Decided: people and AI can read the system, know what each part is for and build
  Mondai's screens from it, so Mondai's design can grow as AI gets better without the quality depending on who or what
  drew a screen. Weighed: a tokens or library tour framing (rejected 21 Nov as reading junior; `../restart/AUDIENCE.md`
  what he rejected). CONFIRMED: A2; outline section 1.
- **D. Still being built, said early.** Decided: the hero's last line says it is still being built, in his own words,
  so the gaps in section 8 read as known rather than found. Weighed: holding the unfinished part to the end only; the
  outline's tactic puts it in the hero. CONFIRMED: outline section 1 tactic; `../restart/AUDIENCE.md` item 4 and
  "Honest, dated imperfection".
- **E. Meta row and statement.** Decided: Role Founding designer, Affiliate Mondai, Focus in a few plain words, and one
  statement on the left that starts "Designed as" and says what the system is for, never a method name or "master".
  Weighed: Role "Lead designer" (the CS3 record's word); Founding designer won so this page and the framework page read
  as one person at one company. INFERENCE for the Role pick, flagged for his eye. CONFIRMED for the form:
  `../synthesis/HIS-PATTERN.md` lines 52 to 59 and 184; `../restart/AUDIENCE.md` implication 1.

Left out on purpose: Mondai's own mission or audience (CLAUDE.md, never his positioning), the four problems (section 2
maps them), numbers (sections 4 to 8), speed or days.

## Versions (round 1, as published 14 Dec)

Meta row on all three: Design System CS. Role: Founding designer. Affiliate: Mondai. Focus: Design systems and AI.

### Hero · A

Layout: Haven order: stake first, then where I came in and what I made. One image edge to edge, the kit grown into today's look.
Covers: A, B, C, D, E.

Statement: Designed as a design system that people and AI can both build screens from.

Right, paragraph one: Mondai is a startup that hasn't launched yet, and like any product of its kind it's expected to have a design system of its own. That system now has two kinds of reader: AI can build screens inside a design file, and what it builds is only as good as what the system tells it.

Right, paragraph two (neutral 525): When I started, Mondai had a button, a colour palette, four brand images and two typefaces. I designed and built the system from there. Then I made every part say what it's for, so people and AI can build from it and the quality doesn't depend on who or what drew a screen. That's what I mean by AI scalable: Mondai's design can grow as AI gets better. It's still being built, so this page shows what it does today and what it doesn't do yet.

### Hero · B

Layout: Answer first: what I made and why it is AI scalable lead; Mondai's situation follows as the reason. Two frames side by side, kit narrow and today wide.
Covers: A, B, C, D, E.

Statement: Designed as a system that keeps every screen looking like it belongs, whether a person or an AI built it.

Right, paragraph one: I designed and built the design system for Mondai, the startup where I work, starting from a button, a colour palette, four brand images and two typefaces. Then I made it readable by AI as well as people: each part says what it's for, so either can build Mondai's screens from it. I call that AI scalable.

Right, paragraph two (neutral 525): That choice comes from where Mondai stands. It hasn't launched, and a product like it is expected to have a system of its own. AI can now build inside a design file, but only as well as the system explains itself. Built this way, Mondai's design can grow as AI gets better, and the quality doesn't depend on who or what drew a screen. The system is still being built, and the page ends on what it doesn't do yet.

### Hero · C

Layout: The reader that can't ask: opens on what AI can't do, so statement and stake are one idea. Kit under the statement, Mondai today under the paragraphs.
Covers: A, B, C, D, E.

Statement: Designed as a system a person or an AI can build screens from without asking me what anything means.

Right, paragraph one: AI can now build screens inside a design file, but it can't ask a designer what a colour or a component is for. That matters for Mondai, a startup that hasn't launched: a product like it is expected to have a design system of its own, so Mondai's had to answer those questions itself.

Right, paragraph two (neutral 525): It started as a button, a colour palette, four brand images and two typefaces, and I designed and built the system from there. Because every part carries its own meaning, Mondai's design can grow as AI gets better without the quality depending on who or what drew a screen. I call that AI scalable. It's still being built.

## Checks run on this round

- Humanizer, run as the skill (draft, audit, final) on every line; voice matched to his shipped Haven and framework heroes.
- Copy guard (`reference/cs2/check-copy.mjs --fragments`): CS2COPY_PASS on the final text; the canvas guard passed on publish.
- Reader check, three Sonnet runs on all versions together (`../reader-check/hero-r1/r1/`): all three FAILED on the first draft. Flags, each from at least two runs: "AI scalable" used before it was defined (A, B, C) and the launch line not following from the line before it (A, B). Both fixed in the text above: the term is now named after its meaning, and the launch line is joined to what comes before it.
- Reader check on the fixed text (`../reader-check/hero-r1/run1.txt`, `run2.txt`, `result.txt`): the two earlier flags are gone. Both written runs flagged one new thing, "Mondai" in the left statement before the page introduces it. Fixed: the statements no longer name Mondai, the way Haven's and the framework's do not; B's first paragraph now introduces Mondai as the startup where I work. The third run was held by the words hook before it could write; its reported verdict was no flags on any version. The statement fix itself is not rechecked.

## Round 2 (15 Dec)

His notes, read back: 1. The left line says what the product is; the right paragraphs are about it. 2. No images in the hero; the kit image goes to the next block. He held comment on the rest. Changed only those two; the old image slots are gone, the mark stays.

### Round 2 · Hero · A

Layout: Haven order: Mondai's situation first, then what I made. No image.
Covers: A, B, C, D, E.

Statement: Designed as a startup's design system, for the designers and AI agents who build its screens.

Right, paragraph one: Mondai is a startup that hasn't launched yet, and like any product of its kind it's expected to have a design system of its own. That system now has two kinds of reader: AI can build screens inside a design file, and what it builds is only as good as what the system tells it.

Right, paragraph two (neutral 525): When I started, Mondai had a button, a colour palette, four brand images and two typefaces. I designed and built the system from there. Then I made every part say what it's for, so people and AI can build from it and the quality doesn't depend on who or what drew a screen. That's what I mean by AI scalable: Mondai's design can grow as AI gets better. It's still being built, so this page shows what it does today and what it doesn't do yet.

### Round 2 · Hero · B

Layout: Answer first: what I made and why leads; Mondai's situation second. No image.
Covers: A, B, C, D, E.

Statement: Designed as one design system that a product's designers and its AI agents both build from.

Right, paragraph one: I designed and built the design system for Mondai, the startup where I work, starting from a button, a colour palette, four brand images and two typefaces. Then I made it readable by AI as well as people: each part says what it's for, so either can build Mondai's screens from it. I call that AI scalable.

Right, paragraph two (neutral 525): Mondai hasn't launched, and a product like it is expected to have a system of its own. AI can now build inside a design file, but only as well as the system explains itself. Built this way, Mondai's design can grow as AI gets better, and the quality doesn't depend on who or what drew a screen. The system is still being built, and the page ends on what it doesn't do yet.

### Round 2 · Hero · C

Layout: The reader that can't ask: opens on what AI can't do, then where Mondai stands. No image.
Covers: A, B, C, D, E.

Statement: Designed as a design system for a product whose screens are built by people and AI.

Right, paragraph one: AI can now build screens inside a design file, but it can't ask a designer what a colour or a component is for. That matters for Mondai, a startup that hasn't launched: a product like it is expected to have a design system of its own, so Mondai's had to answer those questions itself.

Right, paragraph two (neutral 525): It started as a button, a colour palette, four brand images and two typefaces, and I designed and built the system from there. Because every part carries its own meaning, Mondai's design can grow as AI gets better without the quality depending on who or what drew a screen. I call that AI scalable. It's still being built.

Checks: humanizer as the skill on the changed lines; copy guard CS2COPY_PASS; canvas guard passed on publish. Reader check (`../reader-check/hero-r2/`): A and C pass; B failed on one bridge sentence ("That choice comes from where Mondai stands"), cut after the check. Run 1 could not write its file (words hook); its one flag (C S5) was not shared by any other run. B's fix is not rechecked.

## Round 3 (16 Dec)

His note: the left line describes the product, not the project, under the Mondai logo, and it is the exact text of
the framework page. All three versions now carry "Designed as an AI guide for newcomers from underrepresented
backgrounds finding their way into tech." under the Mondai mark; the right paragraphs are unchanged from round 2.
The canvas guard now refuses a Mondai hero without that line and the mark (`fixes/2026-12-16-hero-left-line.md`).

## Round 4 (17 Dec)

His notes on round 3, read back:
1. C's opener (AI can't ask what a colour is for) makes it sound like the system only needed tokens. It needed much more. Not a good opener.
2. Tense is off ("can now build"); the story is past.
3. Start story driven: here's where we were, here's the world around us, here's why we needed this. It introduces the project and the whole case study.
4. The starting kit (button, palette, images, typefaces) is its own section: what we started with, where we are now. Out of the hero.
5. B reads as AI writing: a "something, but something, but something" chain.
6. C sounds the most human.
7. The why: with everything changing in AI it was time for a scalable system, to keep up with the field.

Point B (where he came in) now keeps only "I designed and built it"; the kit moves to the block below (A4 changes). Card 4's field count is said in words here; the number stays in section 2.

### Round 4 · Hero · A

Layout: The field first: what changed in 2026, then where Mondai stood, then why a system had to keep up. No image.
Covers: A, B, C, D, E (B as authorship only).

Statement: Designed as an AI guide for newcomers from underrepresented backgrounds finding their way into tech.

Right, paragraph one: Mondai is that guide. Around it, the way products get designed was changing: AI had just become able to build screens inside a design file, and most public design systems could already be read by AI tools. Mondai hadn't launched yet, and we were building it a feature at a time in short sprints. A product like it is expected to have a design system of its own.

Right, paragraph two (neutral 525): We finally had time between features to build one that could keep up with AI. I designed and built Mondai's design system. People and AI can read it and build Mondai's screens from it, and the quality doesn't depend on who or what drew a screen. That's what I mean by AI scalable. It's still being built.

### Round 4 · Hero · B

Layout: Mondai first: how we were building it, then what changed around it, then what it needed to keep up. No image.
Covers: A, B, C, D, E (B as authorship only).

Statement: Designed as an AI guide for newcomers from underrepresented backgrounds finding their way into tech.

Right, paragraph one: Mondai is that guide. We were building it one feature at a time in short sprints before launch. A product like it is expected to have a design system of its own. Then AI became able to build screens inside a design file, and most public design systems could already be read by AI tools.

Right, paragraph two (neutral 525): To keep up, Mondai needed a system that both AI and people could build from. I designed and built it. Then I made each part say what it's for, so Mondai's design can grow as AI improves, whoever builds the screen. That's what I mean by AI scalable. It's still being built.

### Round 4 · Hero · C

Layout: The turn: where Mondai stood, "then the tools changed", then the decision in plain first person. No image.
Covers: A, B, C, D, E (B as authorship only).

Statement: Designed as an AI guide for newcomers from underrepresented backgrounds finding their way into tech.

Right, paragraph one: Mondai is that guide, a startup that hasn't launched. We built it a feature at a time in short sprints. Then AI became able to build screens inside a design file, and most public design systems could already be read by AI tools.

Right, paragraph two (neutral 525): A product like Mondai is expected to have a design system of its own, and this one had to be something AI could build from too. We finally had time between features to do it, so I did. I designed and built Mondai's design system so people and AI can both build from it and their screens still look like Mondai. I call that AI scalable. It's still being built.

Humanizer, independent review (separate Sonnet agent, 17 Dec): flagged rule of three verb chains, tailing negations and the "Then the tools changed" turn line; all fixed above. Its suggestion to put A's first line in present tense was not taken: his note asks for the story in past tense. "Is expected to have" kept: it is his framing (2 Dec notes, "this is the expectation").

Reader check, round 4 (`../reader-check/hero-r4/`, replies inline): first pass flagged "room to do the work" as vague (A, C) and "AI scalable" used before it was explained (B); fixed. Second pass, all three runs: "Mondai" not linked to the product line above it, and "AI scalable" named before its meaning (A, C). Fixed by opening the right column with "Mondai is that guide" and naming AI scalable after it is explained. One run's flag on the product line itself (nothing sets it up) is overruled: it is his fixed opening. The final text is not rechecked.

## The why, from the record (17 Dec, before round 5)

His 17 Dec messages, read against mondaihistory and the Mondai repo once they were attached:

- He had a design system and built it himself. It was made at the pace of a small team shipping features, so parts a
  bigger setup needs, tokens among them, were left: "I think I feel a little overwelmed on the semantic token things
  because I could see it getting out of hand real quick lol" (mondaihistory 2026-04-25 organizing filter and sort
  options, message 0016).
- The way work got done changed: AI could build designs inside Figma, so speed came to depend on it. "hypothetically
  the majority of the onboarding screens can literally be thrown into claude, claude can create those designs inside
  figma and then the designer just has to do touch ups/proper implementation of the design system" (2026-07-28
  streamlining team work tracking, message 0054).
- What AI built didn't look like Mondai, because the system wasn't set up for it to read: "I would still have to do a
  lot of like editing myself to make it look like Monday in Figma because you, you know, you weren't really connected
  to that in any efficient way" and "it will be even more necessary once I get the design system stuff set up"
  (2026-09-24 AI design assistance struggles, message 0061). On 20 Sep an agent's screens passed every check while
  using buttons the system never had ("it's clearly not using design system actually, even though it's kind of
  pretending it is", mondai/design-system-ai/STORY.md).
- So the hero's why: the system worked for how we built before; once our pace depended on AI building Mondai's screens,
  what had been skipped became necessary, because AI can only work from what is set up in the system. The world moving
  fast is the setting, not the pitch.

## Round 5 (18 Dec)

Built on "The why, from the record" above, his yes of 17 Dec. Same product line and mark; right column only.

### Round 5 · Hero · A

Layout: Before and after: the system as I built it, then what changed when AI set our pace, then what I did. No image.
Covers: A, B, C, D, E.

Statement: Designed as an AI guide for newcomers from underrepresented backgrounds finding their way into tech.

Right, paragraph one: Mondai is that guide, and I designed its design system. I built it for a small team shipping one feature after another. It covered what we needed then. Things a bigger system carries, like tokens, could wait.

Right, paragraph two (neutral 525): That changed once our pace came to depend on AI building screens inside the design file. What it made didn't look like Mondai, so I fixed it by hand. AI can only work from what's set up in the system, so I went back and made the system AI scalable. People and AI now build Mondai's screens from it and get the same result. I'm still building it.

### Round 5 · Hero · B

Layout: The moment first: AI's screens not looking like Mondai, then why, then what I did. No image.
Covers: A, B, C, D, E.

Statement: Designed as an AI guide for newcomers from underrepresented backgrounds finding their way into tech.

Right, paragraph one: Mondai is that guide. When AI started building our screens inside the design file, what it made didn't look like Mondai, and I was fixing it by hand.

Right, paragraph two (neutral 525): The design system was mine. It worked for how we'd built until then, as a small team shipping fast, and we'd left details like tokens for later. AI can only build from what's set up in the system, so I set those details up. Screens people and AI build from it now look like Mondai. That's what I mean by AI scalable. I'm still building it.

### Round 5 · Hero · C

Layout: The setting: built fast for what we needed, then AI became how we kept pace, then what I did. No image.
Covers: A, B, C, D, E.

Statement: Designed as an AI guide for newcomers from underrepresented backgrounds finding their way into tech.

Right, paragraph one: Mondai is that guide, and the design system behind it is mine. We built fast with a small team. The system held what we needed, and tokens and the rest could wait.

Right, paragraph two (neutral 525): That changed when we began relying on AI to keep pace. AI builds from what's in the system. Ours wasn't set up for it, so its screens didn't look like Mondai. I set it up so people and AI build from the same source and the screens look like Mondai. I call that AI scalable. I'm still building it.

Checks, round 5: copy guard pass; independent humanizer review (Sonnet, own context) flagged tailing clauses, stacked conjunctions and the passive last line, all rewritten above ("I'm still building it"). Reader check, two runs: A pass; "AI scalable" used before it was explained in B (2 of 2) and C (1 of 2), fixed by naming it after its meaning. The final text is not rechecked.

## Hero A, paragraph two made proactive (18 Dec)

His note on set up for AI (reads reactive; the work was planned) held for the hero too, and he said to fix it without
asking ("I just told you it was wrong, so why wouldn't you just fix it?"). In the Master, paragraph two was:
"That changed once our pace came to depend on AI building screens inside the design file. What it made didn't look like
Mondai, so I fixed it by hand. AI can only work from what's set up in the system, so I went back and made the system AI
scalable. People and AI now build Mondai's screens from it and get the same result. I'm still building it."

Now: "That changed once I planned for AI to build our screens inside the design file. AI can only build from what's set
up in the system, so I set ours up for it. People and AI now build Mondai's screens from it and get the same result,
which is what I mean by AI scalable. I'm still building it." The plan is his 28 Jul message (mondaihistory, streamlining
team work tracking, 0054). Humanizer run as the skill. Paragraph one unchanged.
