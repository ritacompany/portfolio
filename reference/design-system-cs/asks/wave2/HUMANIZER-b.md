# Humanizer log: Structure B

2 Dec 2026. The humanizer skill was loaded with the Skill tool and run on every copy line of `structure-b.md` (Statement, Body, Eyebrow, Headline), draft then audit then final. Voice sample: his two shipped pages, `site/mondai/framework/index.html` and `site/haven/index.html`, read in full this session. What the sample sets: short "I" sentences on what he did, the product in the present tense, contractions ("hasn't", "couldn't", "doesn't"), headlines as one full sentence carrying a condition or a need, reasons beside the thing, no em dashes, no Oxford commas, an ending that names the least settled part. After the pass the extracted copy lines were run through `reference/cs2/check-copy.mjs --fragments`: CS2COPY_PASS. A scan for em and en dashes and spaced double hyphens found none. Every headline is 125 characters or fewer (longest 125, "What's still open").

Audit questions per line: what still reads as AI written, and does the rewrite state any fact that is not in the sources.

## Hero

**Statement**
- Draft: Designed as a design system AI can read, interpret and build Mondai's screens from.
- Audit: lifts the triad from the frozen core idea word for word; "Designed as a design system" repeats itself. No new facts.
- Final: Designed as one system for the designers and AI agents who build Mondai's screens.

**Body, paragraph 1**
- Draft: Mondai is a startup that hasn't launched, and a product like it is expected to have a design system of its own, so it built one with the resources it has. There was room for the work, and AI could now build inside a design file. But a file written for designers who already know the product leaves an agent guessing at everything it doesn't say.
- Audit: three sentences of equal weight, and the stake ("leaves an agent guessing") arrives padded. "There was room for the work" sits alone and reads as a slogan. His hero ends paragraph one on one consequence sentence; this should too. No new facts.
- Final: Mondai is a startup that hasn't launched, and a product like it is expected to have a design system of its own. It built one with the resources it has, at a time when there was room for the work and AI could build inside a design file. An agent building from a file written for designers fills every gap with a guess.

**Body, paragraph 2**
- Draft: When I started on the system, Mondai had a button, a palette, four brand images and two typefaces. I designed what came next for the builder as its user, whether that's a designer or an agent. It's still being built, so this case study shows how it's made, what it already does for a small team and what it doesn't do yet.
- Audit: "what came next" is vague and puffs the gap; the closing line is a rule of three. No new facts.
- Final: When I started on the system, Mondai had a button, a palette, four brand images and two typefaces. I built the system from them with the builder as its user, whether that's a designer or an agent. It's still being built, so this case study shows how it's made and what it already does for a small team, along with what it doesn't do yet.

## The foundation

**Eyebrow**
- Draft: The foundation we built on
- Audit: his framework page's exact label; reused whole it reads as a template, and "we" puts the team on design calls he states with "I". No facts.
- Final: The foundation

**Headline**
- Draft: Mondai's system is one design file that designers and agents both build from, drawn here once with every part it holds.
- Audit: "drawn here once" describes the page, not the system (signposting). No new facts.
- Final: Designers and agents build Mondai's screens from the same design file, so every part of it says what it's for.

**Body**
- Draft: Everything in it comes from one rule: whatever a designer would just know gets written where an agent can read it. So colours are roles named for the job they do, components carry a line saying what they're for, spacing sits on one ladder with a guide to its steps and every rule keeps its reason beside it. Checks run on the file, and every build ends in my review. The sections below lean on these words.
- Audit: "Everything in it comes from one rule" is an authority trope; "The sections below lean on these words" signposts, which his pages never do. No new facts.
- Final: What a designer would just know is written where an agent can read it. Colours are roles named for the job they do, components carry a line saying what they're for, spacing sits on one ladder with a guide to its steps and every rule keeps its reason beside it. Checks run on the file, and every build ends in my review.

## A feature

**Eyebrow**
- Draft: Sprint by sprint
- Audit: a phrase, not a part name, and it breaks the zoom (feature, screen, part, rule). No facts.
- Final: A feature

**Headline**
- Draft: Mondai's product grows one feature at a time, with a mobile version ahead, and each feature's screens are built from the system.
- Audit: 127 characters, over the limit; "Mondai's product" can be "Mondai". No new facts.
- Final: Mondai grows one feature at a time, with a mobile version ahead, and every feature's screens are built from the system.

**Body**
- Draft: Each feature runs as a sprint, from strategy to developer handoff. The system's rules were settled on real screens during those sprints, not apart from them. Agents build a feature's screens from it, and after my review they reach handoff already following it. The next feature asks for screens the system hasn't held yet, and that keeps being true.
- Audit: "not apart from them" is a tailing negation; "and that keeps being true" announces the standing condition instead of stating it. No new facts.
- Final: Each feature runs as a sprint, from strategy to developer handoff, and the system's rules were settled on real screens while those sprints ran. Agents build a feature's screens from it, and after my review they reach handoff already following it. Every new feature brings screens the system hasn't held before, and the mobile version will bring many more.

## A screen

**Eyebrow**
- Draft: A screen
- Audit: plain part name in the zoom. Kept.
- Final: A screen

**Headline**
- Draft: An agent building a Mondai screen reads the design file the way a new designer would, without the chance to ask what anything means.
- Audit: 135 characters; "without the chance to" is filler. No new facts.
- Final: An agent building a Mondai screen reads the file the way a new designer would, except it can't ask what anything means.

**Body**
- Draft: I designed the system around the question an agent can't ask: what is this for? A file written for designers leaves that unsaid, because they already know the product. An agent fills each gap with a guess, and it places things by numbers rather than by eye, so a grid kept only as a guide never gets used. So in Mondai's system the grid became a rule, and content edges land on its columns. The agent still can't ask, so the file has to answer first.
- Audit: "became" tells a change, which slides toward a fix beat; two sentences in a row open on "So"; "the file has to answer first" is a manufactured closer. No new facts.
- Final: I designed the system around the question an agent can't ask: what is this for? A file written for designers leaves that unsaid, because they already know the product. An agent fills each gap with a guess, and it places things by numbers rather than by eye, so a grid kept only as a guide never gets used. In Mondai's system the grid is a rule, and a content frame's edge lands on a column. The agent still can't ask, so the answer has to be in the file before it starts.

## Review

**Eyebrow**
- Draft: My review
- Audit: "My" puts the page on him rather than on what the system protects; the section is about the checks as much as the review. No facts.
- Final: Review

**Headline**
- Draft: Agents build more screens than one person can study closely, so whatever a script can test is checked before a screen reaches me.
- Audit: 130 characters; "screens" and "a screen" twice. No new facts.
- Final: Agents build more than one person can study closely, so what a script can test is checked before a screen reaches me.

**Body**
- Draft: Checks run on the real design file for faults a script can find, like a colour not bound to its role, spacing off the ladder or two primary buttons on one screen. A change to the file isn't finished until its check is clean, and each check had to catch mistakes planted on purpose before its pass counted. What only judgment can settle still comes to me. When I correct something, the correction goes where it can hold from then on: a clearer name, a reason added to a rule, a new check or a line kept for review. Every screen still ends with me.
- Audit: long, but a chain where each sentence follows from the one before, which his Rollover paragraph allows. The last line could read as a punchline; it stays because it carries the condition to the end of the part. No new facts.
- Final: Checks run on the real design file for faults a script can find, like a colour not bound to its role, spacing off the ladder or two primary buttons on one screen. A change to the file isn't finished until its check is clean, and each check had to catch mistakes planted on purpose before its pass counted. What only judgment can settle still comes to me. When I correct something, the correction goes where it can hold from then on: a clearer name, a reason added to a rule, a new check or a line kept for review. Every screen still ends with me.

## A part

**Eyebrow**
- Draft: What a builder picks
- Audit: breaks the zoom labels and repeats the headline's words. No facts.
- Final: A part

**Headline**
- Draft: What a builder can pick are jobs, a title colour or a selected state, so the right choice is also the easy one.
- Audit: the aside needs "like" to read as examples, not a full list. No new facts.
- Final: What a builder can pick are jobs, like a title colour or a selected state, so the right choice is also the easy one.

**Body**
- Draft: The colour pickers show roles only, each named for what it paints, and the raw values stay out of sight. Each component carries a line saying what it's for, so a part is chosen by purpose and not by how it looks. Spacing is kept plain on purpose: one ladder named by its value, where the job decides the step and a guide on the spacing page says which step suits which job.
- Audit: "on purpose" claims an intent the record states only as the rule ("the job decides the step, not the name"); "a guide on the spacing page" is detail below the idea level. No new facts.
- Final: The colour pickers show roles only, each named for what it paints, and the raw values stay out of sight. Each component carries a line saying what it's for, so a part gets chosen by its purpose and not by how it looks. Spacing works the other way. It sits on one ladder named by value, the job decides the step and a written guide says which step suits which job.

## A rule

**Eyebrow**
- Draft: Rules and reasons
- Audit: a topic label from the old parts tour. No facts.
- Final: A rule

**Headline**
- Draft: The tools for handing a system to AI changed more than once while it was built, so each rule describes the design and keeps its reason.
- Audit: 135 characters; "while it was built" ties the line to a stretch of time. No new facts.
- Final: The ways of handing a system to AI kept changing, so each rule describes the design itself and keeps its reason beside it.

**Body**
- Draft: A rule written for one tool's format dates with the tool. So each rule says what it protects, why and who approved it, in one place, where the next tool can read it as well as this one. The reason also lets a rule stay a default. Buttons in a dialog usually fill the width, and a popover whose content calls for something else keeps its own rule. Given only the rule, an agent can follow it or break it; with the reason it can tell which case it's in. The tools are still changing, and the rules are written to outlast them.
- Audit: "what it protects" does not match the record's entry fields (what is decided, the reason, who decided); "where the next tool can read it" claims a reach past the design file the record does not show yet; "tell which case it's in" claims an agent result; "written to outlast them" is a generic upbeat closer. Fact problems, fixed below.
- Final: A rule written for one tool's format dates with the tool. So each rule says what it decides, why and who approved it, all in one place. The reason also lets a rule stay a default. Buttons in a dialog usually fill the width, and a popover whose content calls for something else keeps its own rule. Given only the rule, an agent can follow it or break it, and the reason gives it something to judge by. The tools are still changing, which is why no rule is written for one of them.

## What's still open

**Eyebrow**
- Draft: What's still open
- Audit: his framework page's ending label, kept on purpose as the shared close. Sentence case. Kept.
- Final: What's still open

**Headline**
- Draft: The least settled part is how much an agent can do from the library alone, because fresh agents still make as many mistakes as before.
- Audit: "as many mistakes as before" overstates in one direction (the after runs scored a little higher); the record supports "about as many". 132 characters. Fact problem, fixed below.
- Final: The least settled part is what the library teaches an agent on its own, since fresh agents still make about as many mistakes.

**Body**
- Draft: Agents given only the library made about as many mistakes when the test ran again, so for now the checks and my review hold the standard the library doesn't yet carry alone. Some of the library's own components aren't fully wired to the roles, and the system's reach past the design file, into something other tools can read, is still being built. As agents get better at interpreting, more of what comes to me today can be carried by the system itself, and that's the direction it's built for.
- Audit: "that's the direction it's built for" is a generic send off; "hold the standard the library doesn't yet carry" is heavier than it needs to be. No new facts.
- Final: Agents given only the library made about as many mistakes when the test ran again as they did before, so for now the checks and my review do work the library can't yet do alone. Some of its own components aren't fully wired to the roles, and its reach past the design file, into something other tools can read, is still being built. As agents get better at interpreting, more of what comes to me today can sit in the system itself, and Mondai's design can grow with them.

## Fact check of the final lines

Each fact in the final copy, with its source. Mondai paths are in `/home/user/mondai`. N numbers are rows in `reference/design-system-cs/NUMBERS.md`.

| Fact in the copy | Section | Source |
| --- | --- | --- |
| Mondai hasn't launched | Hero | `site/mondai/framework/index.html`, hero ("Mondai hasn't launched") |
| A startup whose product is expected to have its own design system, built with the resources it has; room for the work | Hero | Frozen core idea, `asks/APPROVED.md` A2 (taken from his direction; CORE-2 marks it as not stated in any file) |
| AI could build inside a design file | Hero | `design-system-ai/RESEARCH.md` findings 1, 3 and 4 as cited in CORE-2; N18 |
| Starting kit: a button, a palette, four brand images, two typefaces; he built the system | Hero | `ANSWERS.md` items 1 and 4 |
| Role: Founding designer | Hero | `site/mondai/framework/index.html` meta row. The CS3 record says lead designer; flagged in the report |
| Colours are roles named for the job they do; pickers show roles only; raw values out of sight | Foundation, A part | `mondai/reference/DECISIONS.md` 17 Oct ("one name, one value, one job") and 22 Oct ("roles only in the pickers"); N32 |
| Components carry a line saying what they're for | Foundation, A part | N22 (105 of 106 described, 6 Nov) |
| One spacing ladder named by value; the job decides the step; a written guide says which step suits which job | Foundation, A part | `DECISIONS.md` 12 Nov ("The job decides the step, not the name ... the guide on Grids & spacing says which steps suit") |
| Rules keep their reason and who approved them, in one place | Foundation, A rule | `DECISIONS.md` entry format (Decided, Decided by, Why) and 24 Sep (rules files need his sign off) |
| Checks run on the design file; every build ends in his review | Foundation, Review | `DECISIONS.md` 8 Oct (built in Figma, reviewed by him); `ops/check-ledger.md`; N9, N14 |
| Features run as sprints from strategy to developer handoff | A feature | N1 to N5 |
| A mobile version ahead | A feature | `PRODUCT_KNOWLEDGE_ARCHIVE.md`, "Where the designs are ahead of this document" (mobile transition, about 120 screens) |
| Rules settled on real screens while sprints ran | A feature | `DECISIONS.md` 27 Sep (spacing set from previews of real screens); N1 (system work on days inside the Peer Connect sprint) |
| Agents build a feature's screens from the system | A feature, Review | `DECISIONS.md` 8 Oct (screens built in Figma from library components); N18; CORE-2 "where the case study is going" |
| Screens reach handoff already following the system after review | A feature | N9 (596, 97, then 0 and 0 faults handed off) |
| Agents place things by numbers rather than by eye; a grid kept as a guide was never snapped to; content frame edges land on a column | A screen | `DECISIONS.md` 2 Oct, "Content frames end on a column edge" |
| Faults a script finds: colour not bound to its role, spacing off the ladder, two primary buttons | Review | N9 ("unbound tokens, fixed text, missing text styles, off ladder spacing, two primary buttons") |
| A change isn't finished until its check is clean | Review | N9 method ("a Figma change ends only with the check clean") |
| Checks proven on planted mistakes before their pass counts | Review | N14, N15; `ops/check-ledger.md` |
| A correction goes where it can hold: a hook or check, a script, or a line for judgment | Review | `DECISIONS.md` 16 Oct ("A correction of his lands by what can hold it"); 22 Oct (names renamed for what they paint) |
| More arrives than one person can study closely | Review | CORE-2 condition 3 (its own reading, from `DECISIONS.md` 8 Oct and N12) |
| Buttons in a dialog usually fill; a popover whose content calls for otherwise keeps its own rule | A rule | `DECISIONS.md` 9 Oct |
| The ways of handing a system to AI kept changing | A rule | `design-system-ai/RESEARCH.md` findings 1, 3 and 4 as cited in CORE-2 (research as it stood on 2 Oct) |
| Agents given only the library made about as many mistakes when the test ran again | What's still open | N17 (mean 31 before, 35 after; 31 without two counts not the agents' doing) |
| Some library components aren't fully wired to the roles | What's still open | N25 (colour on roles 69.0%, 19 Oct) |
| Reach past the design file is still being built | What's still open | CORE-2 "Not verified, or limited" (N21 code names exist; a generated contract was a target on 2 Oct, no evidence it exists today) |

Readings, not facts, kept inside the bounds of CORE-2 "Not verified, or limited": the builder treated as the system's user and the one question it is designed around (a framing in the voice of his Action Hub line); that the checks and his review do work the library can't do alone (read from N17); that Mondai's design can grow as agents get better at interpreting (the frozen core's meaning of AI scalable). The copy claims no faster drawing (N6), no fewer review rounds (N12), no fewer repeated comments (N13) and no deadline.

## Round 2: JUDGE-2 fixes

2 Dec 2026. The humanizer skill was loaded with the Skill tool and run on every line these fixes changed, draft then audit then final, with the same voice sample (his two shipped pages) and the same two audit questions. Lines the fixes did not touch were left as they were. "Review" moved to after "A rule" with its eyebrow, headline, body, pressure and image unchanged, so it has no new entry. The changed copy lines passed `reference/cs2/check-copy.mjs --fragments` (CS2COPY_PASS), a scan found no em or en dash or spaced double hyphen and `node loop/check.mjs structures wave2/structure-b.md` printed STRUCTURES OK.

**Hero, meta row, Focus**
- Draft: Focus: An AI scalable design system.
- Audit: the judge's wording, which names the point of the frozen core plainly. A label, not a sentence, so no voice tells to fix. No new facts.
- Final: Focus: An AI scalable design system.

**Hero, Body, paragraph 1, last sentence**
- Draft: An agent building from a file written for designers fills the gaps with a guess.
- Audit: "every gap" claimed more than DECISIONS 2 Oct (a grid kept as a guide was never snapped to) and N17 show; "the gaps" keeps the consequence without the total. Nothing else in the line reads as AI written. No new facts.
- Final: An agent building from a file written for designers fills the gaps with a guess.

**Hero, Body, paragraph 2, the added sentence**
- Draft: It's meant to be AI scalable: Mondai's design can grow as AI's ability grows, and the quality of a screen doesn't rest on who or what drew it.
- Audit: two sentences in a row now open on "It's" ("It's meant to be", "It's still being built"), and "meant to be" hedges a point the frozen core states plainly ("CS3 is about an AI scalable design system: the one he built"). "I" belongs on the call, as in the sentence before. No new facts: the meaning is the frozen core's (APPROVED A2, "Mondai's design can grow as AI's ability grows, without the quality of the product resting on who or what drew a screen").
- Final: I made it AI scalable: Mondai's design can grow as AI's ability grows, and the quality of a screen doesn't rest on who or what drew it.

**A screen, Body, third sentence**
- Draft: An agent fills the gaps with a guess, and it places things by numbers rather than by eye, so a grid kept only as a guide never gets used.
- Audit: "each gap" is the same overclaim as "every gap" in the hero; "the gaps" matches the hero and stays inside DECISIONS 2 Oct. No new facts.
- Final: An agent fills the gaps with a guess, and it places things by numbers rather than by eye, so a grid kept only as a guide never gets used.

**What's still open, Body, last sentence**
- Draft: As agents get better at interpreting, more of what comes to me today can sit in the system itself, and Mondai's design can grow with them without a screen's quality resting on who or what drew it.
- Audit: one long sentence that bunches "with them without" and buries the quality line, which the fix asks the part to end on. "Without ... resting on" also leans on the frozen core's phrasing instead of saying it in the page's voice. Splitting it lets the last sentence land on the quality line. "Doesn't have to rest" keeps it a possibility, not a result, since N17 shows the library alone does not yet carry it. No new facts.
- Final: As agents get better at interpreting, more of what comes to me today can sit in the system itself. Mondai's design can then grow with them, and the quality of a screen doesn't have to rest on who or what drew it.

**The idea of this structure, last sentence (not page copy, changed to match the new order)**
- Draft: After the rule comes review, where a screen built from those parts meets the checks and his eye, and that turns the page to its close: the least settled part, where his pages close, followed by the shared next case study card.
- Audit: "close" three times in one sentence. No new facts.
- Final: After the rule comes review, where a screen built from those parts meets the checks and his eye, and from there the page ends where his pages end, on the least settled part, followed by the shared next case study card.

**Fact check of the changed lines**

| Fact in the copy | Section | Source |
| --- | --- | --- |
| The system is AI scalable, and what that means: design that grows as AI's ability grows, with screen quality not resting on who or what drew it | Meta row, hero, What's still open | Frozen core idea, `asks/APPROVED.md` A2. CORE-2 marks the meaning as a proposal of its own reading, and "Not verified, or limited" keeps it an aim: the record shows clean handoffs (N9) but not the library carrying quality alone (N17), so the ending says "doesn't have to rest", not that it no longer does |
| An agent building from a designer's file fills the gaps with a guess | Hero, A screen | `mondai/reference/DECISIONS.md` 2 Oct, "Content frames end on a column edge" (a grid kept as a guide was not used); N17 |

## Round 3: lead's fact fixes from JUDGE-2-round2 (3 Dec)

Clause edits only, no redraft. Each new clause audited for AI vocabulary, puffery, binary contrast, rule of three and false ranges; the three item lists of faults are the record's own (N9), kept as facts, not rhythm. Final text is in the structure file.

## Rewrite pass, round 1

3 Dec. Separate voice pass on copy written by another session. Humanizer loaded as a skill and run in full (draft, audit, final) on every copy line under "## The page": the Statement, both hero Body paragraphs sentence by sentence, and every Eyebrow, Headline and Body sentence. Each line was also checked for tense (present for what the system is, past for what happened, never shifted inside a sentence), passive voice, abstract nouns, tidy antitheses and slogans, phrasing repeated across sections and whether he would say it out loud. Voice sample: his shipped framework and Haven pages (`reference/cs2/review-2026-11-07/final-copy.md`, `reference/haven/final-copy.md`). Meaning, facts and each section's tactic (`plan-b.md`) kept; only the sound changed. Meta row, Image and Pressure lines are labels and briefs, not copy, and were left alone.

Format per line: Original, then Draft, Audit (the pattern found, or none) and Final. 54 lines read, 29 changed.

### Hero

**Statement**
- Original: Designed as one system that designers and AI agents both build Mondai's screens from.
- Draft: Designed as one design system for the designers and AI agents who build Mondai's screens.
- Audit: the original ends on a stranded "from" with a filler "both", which nobody says out loud; his statements run "Designed as a [thing] for [who]". The draft says "design" twice in three words.
- Final: Designed as one system for the designers and AI agents who build Mondai's screens.

**Body, paragraph 1, sentence 1**
- Original: Mondai is a startup that hasn't launched, and a product like it is expected to have a design system of its own.
- Draft: unchanged.
- Audit: none. "Is expected" is passive, but the expectation belongs to the market, not to a person or the system, and it is the checkpoint 1 wording of the why.
- Final: Mondai is a startup that hasn't launched, and a product like it is expected to have a design system of its own.

**Body, paragraph 1, sentence 2**
- Original: It built one with the resources it has, once AI agents could build screens straight into a Figma file.
- Draft: So it built one with the resources it had, once AI agents could build screens straight into a Figma file.
- Audit: tense shift inside the sentence (built, has). "So" ties it to the expectation before it, which is the checkpoint 1 logic.
- Final: So it built one with the resources it had, once AI agents could build screens straight into a Figma file.

**Body, paragraph 1, sentence 3**
- Original: A file made for designers leaves out what they already know, and an agent building from it has no one to ask.
- Draft: unchanged.
- Audit: none. Plain, concrete stake, and it reads aloud.
- Final: A file made for designers leaves out what they already know, and an agent building from it has no one to ask.

**Body, paragraph 2, sentence 1**
- Original: When I started, Mondai had a button, a palette, four brand images and two typefaces.
- Draft: unchanged.
- Audit: none. Same shape as his framework hero ("When I started on the MVP, ...").
- Final: When I started, Mondai had a button, a palette, four brand images and two typefaces.

**Body, paragraph 2, sentence 2**
- Original: I built the system from there and wrote into the file what a designer would just know, so Mondai's design can keep growing as agents get better at building from it.
- Draft: I built the system from there. I wrote into the file what a designer carries in their head, like what each colour is for and why each rule holds, so Mondai's design can keep growing as agents get better at building from it.
- Audit: abstract noun phrase ("what a designer would just know") with nothing to hold, and it echoes "what they already know" one sentence earlier. Two real examples from the page (colour roles, reasons under rules) give the reader something concrete; two, not three. "From there ... from it" in one sentence; splitting it puts the short "I" sentence on his call.
- Final: I built the system from there. I wrote into the file what a designer carries in their head, like what each colour is for and why each rule holds, so Mondai's design can keep growing as agents get better at building from it.

**Body, paragraph 2, sentence 3**
- Original: It isn't finished, so this case study shows what it does for a small team today and what it doesn't do yet.
- Draft: It isn't finished, so this case study shows what it does for a small team today and where it still falls short.
- Audit: mirrored antithesis ("what it does ... what it doesn't do"). The steal the thunder move (cs-t25) stays.
- Final: It isn't finished, so this case study shows what it does for a small team today and where it still falls short.

### The foundation

**Eyebrow**
- Original: The foundation
- Draft: unchanged.
- Audit: none. His framework page names its own section the same way.
- Final: The foundation

**Headline**
- Original: I set the system's colours and spacing by looking at Mondai's real screens.
- Draft: unchanged.
- Audit: none. A short "I" sentence on his call, present in the reader's ear.
- Final: I set the system's colours and spacing by looking at Mondai's real screens.

**Body, sentence 1**
- Original: I started from every colour the MVP screens paint, about 40,000 of them, sorted by the job each one does, like a title, an outline or a selected state.
- Draft: I started with every colour on the MVP screens, about 40,000 uses in all, and sorted them by the job each one did, like a title, an outline or a selected state.
- Audit: tense shift (started, paint, does). "40,000 of them" also read as 40,000 distinct colours; N30 counts about 40,000 paints, so "uses" keeps the fact true. "Sorted by" was a dangling participle with no subject.
- Final: I started with every colour on the MVP screens, about 40,000 uses in all, and sorted them by the job each one did, like a title, an outline or a selected state.

**Body, sentence 2**
- Original: Each job got one token at the shade the screens already used most for it, and where a job had several shades, I chose between them.
- Draft: Each job got one token, set to the shade the screens already used most for it. Where a job used several shades, I picked one.
- Audit: one long even sentence carrying two facts; the call he made ("I chose between them") was buried at the end. Split so the "I" sentence is short. "Picked" is plainer than "chose between them".
- Final: Each job got one token, set to the shade the screens already used most for it. Where a job used several shades, I picked one.

**Body, sentence 3**
- Original: Spacing came the same way.
- Draft: I set spacing the same way.
- Audit: subjectless "came", which hides who set it.
- Final: I set spacing the same way.

**Body, sentence 4**
- Original: On four real screens, 32 pixels looked right between two cards and 48 where one side of the gap was bare content, so the gap between two areas depends on what sits on either side of it.
- Draft: In previews of four product screens, 32 pixels looked right between two cards, and 48 where one side of the gap was bare content. The gap between two areas depends on what sits on either side of it.
- Audit: tense shift inside the sentence (looked, depends); split into what happened (past) and what the system does (present). "Real screens" repeated the headline's "real screens". "Previews" is the record's word (DECISIONS 27 Sep).
- Final: In previews of four product screens, 32 pixels looked right between two cards, and 48 where one side of the gap was bare content. The gap between two areas depends on what sits on either side of it.

### A feature

**Eyebrow**
- Original: Studio
- Draft: unchanged.
- Audit: none.
- Final: Studio

**Headline**
- Original: Mondai designs one feature at a time, and agents build each feature's screens in Figma from the library.
- Draft: unchanged.
- Audit: none. Present tense for how the product is built; a stranger can follow it.
- Final: Mondai designs one feature at a time, and agents build each feature's screens in Figma from the library.

**Body, sentence 1**
- Original: Each feature runs as a sprint, from strategy to developer handoff.
- Draft: unchanged.
- Audit: none.
- Final: Each feature runs as a sprint, from strategy to developer handoff.

**Body, sentence 2**
- Original: Studio, the latest, came to 42 screens built from library components, and I reviewed each one before handoff.
- Draft: unchanged.
- Audit: none. Past for what happened, a number with its feature.
- Final: Studio, the latest, came to 42 screens built from library components, and I reviewed each one before handoff.

**Body, sentence 3**
- Original: I settled the system's rules during sprints like that one, on real feature screens.
- Draft: I settled the system's rules in sprints like that one, on the screens each feature needed.
- Audit: "real" for the third time on the page, as a stand in for proof. Saying which screens does the work instead.
- Final: I settled the system's rules in sprints like that one, on the screens each feature needed.

**Body, sentence 4**
- Original: Every new feature brings screens the system hasn't held before, and a mobile version of roughly 120 screens is already being designed.
- Draft: Every new feature brings screens the system hasn't covered before, and the team is already designing a mobile version of about 120 screens.
- Audit: passive ("is already being designed") where the team can be the subject (archive: an active workstream with per designer sections). "Held" is an abstract verb for a system; "covered" is the word he'd say.
- Final: Every new feature brings screens the system hasn't covered before, and the team is already designing a mobile version of about 120 screens.

### A screen

**Eyebrow**
- Original: The grid
- Draft: unchanged.
- Audit: none.
- Final: The grid

**Headline**
- Original: An agent places a frame by its numbers rather than by eye, so a grid kept as a guide is one it never uses.
- Draft: An agent places a frame by its numbers, not by eye, so it never snaps to a grid that's only there as a guide.
- Audit: the second clause is a slogan inversion ("a grid kept as a guide is one it never uses"). The warrant (cs-t02) stays; the draft says what the agent does, in the record's terms (DECISIONS 2 Oct, it "never snapped anything to the guide"). "Not by eye" is the fact itself, not a decorative contrast, so it stays.
- Final: An agent places a frame by its numbers, not by eye, so it never snaps to a grid that's only there as a guide.

**Body, sentence 1**
- Original: A designer lines a frame up with the columns without being told.
- Draft: unchanged.
- Audit: none. A concrete picture any design lead recognises.
- Final: A designer lines a frame up with the columns without being told.

**Body, sentence 2**
- Original: An agent does only what the file says, and a grid described as something to check against reads to it as optional.
- Draft: An agent does only what the file says, so if the file calls the grid a guide to check against, the agent treats it as optional.
- Audit: "reads to it as optional" is stiff and nobody says it; passive participle ("described as"). The draft makes the file and the agent the subjects.
- Final: An agent does only what the file says, so if the file calls the grid a guide to check against, the agent treats it as optional.

**Body, sentence 3**
- Original: In Mondai's file the grid is a rule.
- Draft: unchanged.
- Audit: none. One short sentence for emphasis, used once.
- Final: In Mondai's file the grid is a rule.

**Body, sentence 4**
- Original: Spacing sets where an area starts, and its right edge lands on the nearest column edge unless it hugs its content.
- Draft: Spacing sets where an area starts. Its right edge lands on the nearest column edge, unless the area hugs its content.
- Audit: "it hugs its content" had an unclear "it" (spacing or the area). Split into two plain present sentences.
- Final: Spacing sets where an area starts. Its right edge lands on the nearest column edge, unless the area hugs its content.

**Body, sentence 5**
- Original: A build reads the grid, works out where the columns end and sizes each frame to fit.
- Draft: unchanged.
- Audit: none.
- Final: A build reads the grid, works out where the columns end and sizes each frame to fit.

### A part

**Eyebrow**
- Original: Colour picker
- Draft: unchanged.
- Audit: none.
- Final: Colour picker

**Headline**
- Original: A designer or an agent opening a colour picker sees only roles, each named for what it paints.
- Draft: Mondai's colour picker shows designers and agents only roles, each named for what it paints.
- Audit: a stacked participle subject ("A designer or an agent opening a colour picker") that has to be held in the head before the verb arrives. The picker as subject reads aloud in one breath.
- Final: Mondai's colour picker shows designers and agents only roles, each named for what it paints.

**Body, sentence 1**
- Original: Raw colour values used to make up about three quarters of every picker, so a builder could easily grab a raw shade instead of a role.
- Draft: unchanged.
- Audit: none. Past for the state before, with its count.
- Final: Raw colour values used to make up about three quarters of every picker, so a builder could easily grab a raw shade instead of a role.

**Body, sentence 2**
- Original: Taking them out changed no colour on any screen.
- Draft: I took them out, and no colour changed on any screen.
- Audit: the invisible designer: a gerund subject hides a call he made (DECISIONS 22 Oct).
- Final: I took them out, and no colour changed on any screen.

**Body, sentence 3**
- Original: The names have to be true as well.
- Draft: Each name also has to match what the role paints.
- Audit: slogan register ("have to be true"); the draft says the actual test a name is held to.
- Final: Each name also has to match what the role paints.

**Body, sentence 4**
- Original: Text/Placeholder painted 213 layers and only 2 were placeholders; the rest were times, dates and inactive labels, so it's called Text/Meta now.
- Draft: Text/Placeholder painted 213 layers, and only 2 of them were placeholders. The rest were times, dates and inactive labels, so I renamed it Text/Meta.
- Audit: a semicolon chain he wouldn't write, and the rename sat in a subjectless "it's called ... now". The precision with its derivation (cs-t11) is untouched.
- Final: Text/Placeholder painted 213 layers, and only 2 of them were placeholders. The rest were times, dates and inactive labels, so I renamed it Text/Meta.

**Body, sentence 5**
- Original: Components are held to the same standard: every one in the library but one carries a line saying what it's for.
- Draft: Components follow the same rule: every one in the library but one has a line that says what it's for.
- Audit: passive ("are held to the same standard") and the abstract "standard"; "carries" is the page's stock verb (the reader pass flagged "X carries Y" across Structure A).
- Final: Components follow the same rule: every one in the library but one has a line that says what it's for.

### A rule

**Eyebrow**
- Original: Dialog buttons
- Draft: unchanged.
- Audit: none.
- Final: Dialog buttons

**Headline**
- Original: Buttons in a dialog usually fill its width. The rule says why, for the popovers that need something else.
- Draft: Buttons in a dialog usually fill its width, and the reason written beside the rule tells an agent when a popover is different.
- Audit: the second sentence of the original doesn't parse on a first read ("says why, for the popovers"). The draft fixes that but repeats the body's last line. The final states the rule's two halves plainly, as the record has it (DECISIONS 9 Oct), and leaves the reason to the body.
- Final: Buttons in a dialog usually fill its width. A popover whose content needs something else keeps its own layout.

**Body, sentence 1**
- Original: Each rule in Mondai's decision log is written with its reason under it and who approved it.
- Draft: Every entry in Mondai's decision log gives the rule, its reason and who approved it.
- Audit: passive ("is written") where the log can be the subject. This is the "one instance, flagged as typical" move (cs-t33) and it stays.
- Final: Every entry in Mondai's decision log gives the rule, its reason and who approved it.

**Body, sentence 2**
- Original: When the written rule for buttons kept only the line that a container's padding is the grid, the dialogs agents built stopped filling, because nothing written down said they should.
- Draft: For a while the written button rule covered only padding, and the dialogs agents built stopped filling, since nothing in the file told them to.
- Audit: a long front loaded clause with a quoted rule inside it that shifts tense (kept, is), then "written rule ... written down" twice. The draft keeps the fact (DECISIONS 9 Oct: the written rule kept only the padding line, so built dialogs stopped filling) in one past tense sentence.
- Final: For a while the written button rule covered only padding, and the dialogs agents built stopped filling, since nothing in the file told them to.

**Body, sentence 3**
- Original: Now fill is the default, and a popover whose content calls for something else keeps its own layout.
- Draft: Fill is now written down as the default, with the popover exception beside it.
- Audit: the original repeated the new headline word for word. The draft keeps what changed in the file without restating it.
- Final: Fill is now written down as the default, with the popover exception beside it.

**Body, sentence 4**
- Original: The reason is what an agent has to go on when a popover doesn't fit the rule.
- Draft: unchanged.
- Audit: none. It lands the section's point once, in plain words.
- Final: The reason is what an agent has to go on when a popover doesn't fit the rule.

### Review

**Eyebrow**
- Original: Checks and review
- Draft: unchanged.
- Audit: none.
- Final: Checks and review

**Headline**
- Original: Agents build more than one person can study closely, so scripts check the Figma file before a screen reaches me.
- Draft: unchanged.
- Audit: none. Present tense, "me" on his part, says aloud.
- Final: Agents build more than one person can study closely, so scripts check the Figma file before a screen reaches me.

**Body, sentence 1**
- Original: The checks look for what a script can find, like text with no style, spacing off the ladder or two primary buttons on one screen.
- Draft: They catch the faults a script can see, like text with no style, spacing off the ladder or two primary buttons on one screen.
- Audit: near tautology ("the checks look for what a script can find") and "checks" repeated from the headline's "check". The three faults are the record's (N9), kept as facts.
- Final: They catch the faults a script can see, like text with no style, spacing off the ladder or two primary buttons on one screen.

**Body, sentence 2**
- Original: A change to the file isn't done until they come back clean, and a check only counts once it has caught mistakes planted on purpose.
- Draft: unchanged.
- Audit: none. "Planted on purpose" is a participle, but naming who plants would add a fact the record doesn't give for every check.
- Final: A change to the file isn't done until they come back clean, and a check only counts once it has caught mistakes planted on purpose.

**Body, sentence 3**
- Original: An earlier feature went to handoff with 596 of those faults across 99 screens.
- Draft: unchanged.
- Audit: none. A number with its starting point.
- Final: An earlier feature went to handoff with 596 of those faults across 99 screens.

**Body, sentence 4**
- Original: Studio went with none.
- Draft: unchanged.
- Audit: none. One short sentence after a long one, the only punch on the page.
- Final: Studio went with none.

**Body, sentence 5**
- Original: Everything a script can't judge still comes to me, and that part hasn't shrunk: Studio's last review round was its biggest.
- Draft: unchanged.
- Audit: none. The costly admission (re-t14), stated plainly.
- Final: Everything a script can't judge still comes to me, and that part hasn't shrunk: Studio's last review round was its biggest.

### What's still open

**Eyebrow**
- Original: What's still open
- Draft: unchanged.
- Audit: none. His framework page's own eyebrow.
- Final: What's still open

**Headline**
- Original: The least settled part is what the library teaches an agent by itself. Fresh agents still make about as many mistakes.
- Draft: The least settled part is what the library teaches an agent on its own. A fresh agent still makes about as many mistakes as before.
- Audit: "about as many mistakes" with no comparison leaves the skimmer asking "as what?". The draft adds one but runs to 131 characters, over the format's 130. "Came back flat" is the plain description CORE-2 uses for the test and needs no comparison.
- Final: The least settled part is what the library teaches on its own. Two tests of fresh agents building from it came back flat.

**Body, sentence 1**
- Original: I tested it by giving three fresh agents only the library and a known screen to build.
- Draft: unchanged.
- Audit: none.
- Final: I tested it by giving three fresh agents only the library and a known screen to build.

**Body, sentence 2**
- Original: The first test averaged about 31 mistakes a build and the second 35, or 31 without two counts the agents didn't cause.
- Draft: The first test averaged about 31 mistakes a build. The second averaged 35, or 31 without two counts the agents didn't cause.
- Audit: the elided "and the second 35, or 31" makes the reader hold three numbers at once. Split, one test per sentence. Numbers unchanged (N17).
- Final: The first test averaged about 31 mistakes a build. The second averaged 35, or 31 without two counts the agents didn't cause.

**Body, sentence 3**
- Original: Some things moved: every run now gets the date tile right, where none did before.
- Draft: Some things moved: every run in the second test got the date tile right, where none did in the first.
- Audit: tense shift (gets, did) about a finished test; "now" and "before" were loose against the two named tests.
- Final: Some things moved: every run in the second test got the date tile right, where none did in the first.

**Body, sentence 4**
- Original: Every run still misses the brightest text role.
- Draft: Every run in both missed the brightest text role.
- Audit: present tense for a result of past tests.
- Final: Every run in both missed the brightest text role.

**Body, sentence 5**
- Original: Until that changes, the checks and my review do work the library can't do alone.
- Draft: Until that changes, the checks and my review cover what the library can't.
- Audit: "do work ... can't do" doubles the verb and stumbles aloud.
- Final: Until that changes, the checks and my review cover what the library can't.

**Body, sentence 6**
- Original: Its own components aren't fully wired to the colour roles yet, and its reach past Figma, into files other tools can read, is still being built.
- Draft: The library's own components aren't fully wired to the colour roles yet, and it doesn't yet reach past Figma into files other tools can read.
- Audit: passive ("is still being built") and the abstract noun "reach"; "Its" had drifted from the library across two sentences. The draft says "yet" twice, so the first goes. The draft also matches the record: CORE-2 found no evidence the export exists today (N25 for the wiring).
- Final: The library's own components aren't fully wired to the colour roles, and it doesn't yet reach past Figma into files other tools can read.

### Outside the page

Asks covered, A8: the list of "I" verbs now matches the copy (started, built, wrote, set, picked, settled, reviewed, took out, renamed, tested). Not page copy.

### Final scan

- Dashes: none (check.mjs DASH rule). Oxford commas: none; every list of three ends "x, y and z" or "x, y or z". Sentence case throughout.
- Tense: every sentence that mixed tenses is now split or set in one tense. Present stays on what the system is and does (the grid rule, the gap rule, the picker, fill as default); past on what he did and what the tests found.
- Passives left: "is expected" (hero, the checkpoint 1 wording; the actor is the market) and "planted on purpose" (Review; naming the planter would add a fact).
- Repetition across sections: "real" now once (the foundation headline); "carries" gone from the page copy; no "who or what drew" line; "what they already know" (hero) no longer echoed.
- New facts: none. "Uses" (foundation) corrects "40,000 of them" to the record's count of paints (N30); "the team is already designing" follows the archive's live mobile workstream; "came back flat" is CORE-2's reading of N17; "doesn't yet reach past Figma" is CORE-2 line 84.
- `node loop/check.mjs structures wave2/structure-b.md`: STRUCTURES OK.

## Rewrite pass, round 2

3 Dec. Separate voice pass on the round 2 copy, which another session wrote after the three cold readers failed round 1. Humanizer loaded with the Skill tool and run in full (draft, audit, final) on every copy line under "## The page": the Statement, both hero Body paragraphs sentence by sentence, and every Eyebrow, Headline and Body sentence. Each line also checked for tense (present for what the system is, past for what happened, never shifted inside a sentence), passive voice, abstract nouns where a concrete one exists, tidy antitheses and slogans, phrasing repeated across sections and whether he would say it out loud. Voice sample: his shipped framework and Haven pages (`reference/cs2/review-2026-11-07/final-copy.md`, `reference/haven/final-copy.md`), read in full this session. Meaning, facts and each section's tactic (`plan-b.md`) kept. Facts behind reworded lines rechecked at the source: N30 (paints, his call where one job used several colours), N17 (known screen, saved reference), DECISIONS 27 Sep (four previews), 2 Oct (by numbers rather than by eye) and 6 Oct (acted on elements live on a component; everything else is a layout however often it repeats). Meta row, Image and Pressure lines are labels and briefs, not copy, and were left alone.

Format per line: Original, Draft, Audit (the pattern found, or none), Final. 64 lines read, 31 changed.

### Hero

**Statement**
- Original: Designed as a Figma library that designers and AI agents both build Mondai's screens from.
- Draft: Designed as a Figma library that Mondai's designers and AI agents build its screens from.
- Audit: the round 1 fault came back: a filler "both" and a stranded "from" nobody says aloud. The draft still strands it. His statements run "Designed as a [thing] for [who]".
- Final: Designed as a Figma library for the designers and AI agents who build Mondai's screens.

**Body, paragraph 1, sentence 1**
- Original: Mondai is a startup that hasn't launched, and its features already run to hundreds of screens.
- Draft: unchanged.
- Audit: none. Present tense on what Mondai is, plain, a number with its scale.
- Final: Mondai is a startup that hasn't launched, and its features already run to hundreds of screens.

**Body, paragraph 1, sentence 2**
- Original: A product like that needs a design system of its own, so Mondai built one with what it had: a small team and AI agents that could now build screens straight into Figma.
- Draft: A product like that needs a design system of its own. So Mondai built one with what it had: a small team and AI agents that could now build screens straight into Figma.
- Audit: tense shift inside one sentence (needs, built). Split. The draft then opens two sentences in the paragraph with "So"; the second one keeps it.
- Final: A product like that needs a design system of its own. Mondai built one with what it had: a small team and AI agents that could now build screens straight into Figma.

**Body, paragraph 1, sentence 3**
- Original: An agent can't ask what a colour is for or why a rule exists.
- Draft: unchanged.
- Audit: none.
- Final: An agent can't ask what a colour is for or why a rule exists.

**Body, paragraph 1, sentence 4**
- Original: Whatever the file doesn't say, it guesses, on every screen it builds.
- Draft: So it guesses at whatever the file leaves out, on every screen it builds.
- Audit: fronted clause and stacked commas make it land like a closing slogan; spoken order is subject first.
- Final: So it guesses at whatever the file leaves out, on every screen it builds.

**Body, paragraph 2, sentence 1**
- Original: When I started, Mondai had a button, a palette, four brand images and two typefaces.
- Draft: unchanged.
- Audit: none. His framework hero's opening shape.
- Final: When I started, Mondai had a button, a palette, four brand images and two typefaces.

**Body, paragraph 2, sentence 2**
- Original: I built the system from there and wrote into the file what a designer would just know: what each colour is for, what each component does and why each rule holds.
- Draft: I built the system from there and wrote those answers into the file, beside each colour, component and rule.
- Audit: abstract noun phrase ("what a designer would just know", flagged in round 1 and back again); a parallel "what each, what each, why each" triplet; and it repeats "what a colour is for ... why a rule" from two sentences up. "Those answers" reaches back across a paragraph break, so name them.
- Final: I built the system from there and wrote the answers an agent can't ask for into the file, beside each colour, component and rule.

**Body, paragraph 2, sentence 3**
- Original: Studio, a recent feature agents built from it, reached developers with none of the faults the system's checks look for.
- Draft: Studio, a feature agents built from it, reached developers with none of the faults the system's checks look for.
- Audit: "a recent Mondai feature" is repeated word for word in the Studio headline; the hero only needs to name it.
- Final: Studio, a feature agents built from it, reached developers with none of the faults the system's checks look for.

**Body, paragraph 2, sentence 4**
- Original: It isn't finished.
- Draft: unchanged.
- Audit: none. One short sentence, his steal the thunder move (cs-t25).
- Final: It isn't finished.

**Body, paragraph 2, sentence 5**
- Original: Two tests of agents building from the library alone, five weeks apart, came out about the same.
- Draft: I tested agents building from the library alone twice, and the second test came out about the same as the first.
- Audit: noun stack subject ("Two tests of agents building ...") with no person in it; "five weeks apart" is repeated in the last section's first line. "I" goes on his test; the detail stays where the test is told.
- Final: I tested agents building from the library alone twice, and the second test came out about the same as the first.

### The foundation

**Eyebrow**
- Original: Colour and spacing
- Draft: unchanged.
- Audit: none. A plain label, as his eyebrows are.
- Final: Colour and spacing

**Headline**
- Original: I built Mondai's colours and spacing from the screens it already had.
- Draft: unchanged.
- Audit: none. Short "I" sentence on his call, past tense.
- Final: I built Mondai's colours and spacing from the screens it already had.

**Body, sentence 1**
- Original: I started with every colour on the MVP screens, about 40,000 uses, and sorted them by the job each one did, like a title, an outline or a selected state.
- Draft: I started with the roughly 40,000 places a colour shows up on the MVP screens and sorted them by the job each one did, like a title, an outline or a selected state.
- Audit: the appositive "about 40,000 uses" interrupts the sentence and "uses" is a record word. The draft shifts tense inside the sentence (shows up, sorted).
- Final: I started with the roughly 40,000 places a colour showed up on the MVP screens and sorted them by the job each one did, like a title, an outline or a selected state.

**Body, sentence 2**
- Original: Each job got one token, set to the shade the screens already used most for it.
- Draft: unchanged.
- Audit: none.
- Final: Each job got one token, set to the shade the screens already used most for it.

**Body, sentence 3**
- Original: Where one job had several shades, I picked one.
- Draft: unchanged.
- Audit: none. Short "I" on his call; N30 records these jobs as left for his call.
- Final: Where one job had several shades, I picked one.

**Body, sentence 4**
- Original: Spacing came from the screens too.
- Draft: unchanged.
- Audit: none.
- Final: Spacing came from the screens too.

**Body, sentence 5**
- Original: On four real screens, 32 pixels was enough between two cards, and 48 looked right wherever one side of the gap was bare content.
- Draft: I previewed it on four real screens: 32 pixels was enough between two cards, and 48 looked right wherever one side of the gap was bare content.
- Audit: no one in the sentence, so "looked right" has no eye behind it. The reader is meant to leave knowing he ruled by eye; the previews were his (DECISIONS 27 Sep).
- Final: I previewed it on four real screens: 32 pixels was enough between two cards, and 48 looked right wherever one side of the gap was bare content.

**Body, sentences 6 and 7**
- Original: A card's border already keeps two areas apart. Bare text needs the space to do it.
- Draft: A card's border already keeps two areas apart, so bare text needs the extra space to do the same job.
- Audit: staccato pair that lands as a tidy antithesis (border does it, space does it). One plain sentence gives the reason about the design.
- Final: A card's border already keeps two areas apart, so bare text needs the extra space to do the same job.

### A feature

**Eyebrow**
- Original: Studio
- Draft: unchanged.
- Audit: none. Names the real thing.
- Final: Studio

**Headline**
- Original: Agents built all 42 screens of Studio, a recent Mondai feature, in Figma from the library.
- Draft: Agents built all 42 screens of Studio, a recent Mondai feature, in Figma using the library.
- Audit: two prepositional phrases stacked at the end ("in Figma from the library") read as a spec line, not speech.
- Final: Agents built all 42 screens of Studio, a recent Mondai feature, in Figma using the library.

**Body, sentence 1**
- Original: Studio is where a Mondai learner keeps their career work, like a resume, a cover letter and an elevator pitch.
- Draft: unchanged.
- Audit: none. Present tense on what the product is, concrete examples.
- Final: Studio is where a Mondai learner keeps their career work, like a resume, a cover letter and an elevator pitch.

**Body, sentence 2**
- Original: Every screen in it uses the library's components, and I reviewed them over five rounds before they went to developers.
- Draft: Every screen in it uses the library's components. I reviewed all 42 over five rounds before handoff.
- Audit: tense shift inside one sentence (uses, reviewed). "Went to developers" also appears twice in Review; "before handoff" ends the repeat.
- Final: Every screen in it uses the library's components. I reviewed all 42 over five rounds before handoff.

**Body, sentence 3**
- Original: Each new feature asks for screens the library hasn't seen.
- Draft: unchanged.
- Audit: none. Plain, and it plants the growing product (cs-t18).
- Final: Each new feature asks for screens the library hasn't seen.

**Body, sentence 4**
- Original: Mondai's designers are already building a mobile version of about 120 screens in the same file.
- Draft: unchanged.
- Audit: none.
- Final: Mondai's designers are already building a mobile version of about 120 screens in the same file.

### A screen

**Eyebrow**
- Original: The grid
- Draft: unchanged.
- Audit: none.
- Final: The grid

**Headline**
- Original: A designer lines a frame up with the grid without being told. An agent needs the file to say where the frame ends.
- Draft: An agent won't line a frame up with the grid by eye. Mondai's file tells it in numbers where each frame ends.
- Audit: a tidy mirrored antithesis (a designer does X, an agent needs Y), and the same designer against agent shape appears again in the colour picker section. The draft keeps a two part shape and "tells it in numbers" is stiff. The warrant (cs-t02) is the sentence a non designer wouldn't write: an agent misses a frame a few pixels short. Stated plainly, it is the headline.
- Final: An agent building a Mondai screen won't notice a frame that stops a few pixels short of a column.

**Body, sentence 1**
- Original: Mondai's desktop screens sit on 12 columns, each 104 pixels wide with 24 between them.
- Draft: unchanged.
- Audit: none.
- Final: Mondai's desktop screens sit on 12 columns, each 104 pixels wide with 24 between them.

**Body, sentences 2 and 3**
- Original: An agent works from numbers, so it won't notice a frame that stops a few pixels short of a column. The file gives it numbers instead.
- Draft: An agent goes by numbers, so that's what the file gives it.
- Audit: the warrant now sits in the headline, so repeating it here is a double; "instead" points at nothing. One spoken sentence keeps the reason.
- Final: An agent goes by numbers, so that's what the file gives it.

**Body, sentence 4**
- Original: The spacing rules set where an area starts, and its right edge goes on the nearest column edge, so a build reads the grid, works out where each column ends and sizes the frame to match.
- Draft: The spacing rules set where an area starts, and its right edge goes on the nearest column edge. To place a frame, an agent reads the grid, works out where each column ends and sizes the frame to match.
- Audit: three clauses chained with "and" and "so" in one breath; "a build reads" makes an abstract noun the actor where the agent is. The three verbs are the record's steps (DECISIONS 2 Oct), so they stay.
- Final: The spacing rules set where an area starts, and its right edge goes on the nearest column edge. To place a frame, an agent reads the grid, works out where each column ends and sizes the frame to match.

**Body, sentence 5**
- Original: When the file only called the grid a guide for checking alignment, agents lined nothing up with it.
- Draft: Back when the file only called the grid a guide for checking alignment, agents didn't line anything up with it.
- Audit: "lined nothing up with it" is written, not said.
- Final: Back when the file only called the grid a guide for checking alignment, agents didn't line anything up with it.

### A part

**Eyebrow**
- Original: Colour picker
- Draft: unchanged.
- Audit: none.
- Final: Colour picker

**Headline**
- Original: A colour called Text/Placeholder was painting 213 layers in Mondai's file. Only 2 of them were placeholders.
- Draft: unchanged.
- Audit: none. The count and its derivation are the hook (cs-t11); two plain sentences.
- Final: A colour called Text/Placeholder was painting 213 layers in Mondai's file. Only 2 of them were placeholders.

**Body, sentence 1**
- Original: The rest were times, dates and inactive labels.
- Draft: unchanged.
- Audit: none.
- Final: The rest were times, dates and inactive labels.

**Body, sentences 2 and 3**
- Original: A designer looking at the screen can see what that grey is really for. An agent only sees the name, so I renamed it Text/Meta.
- Draft: On the screen it's plain what that grey is for, but an agent only has the name to go on. I renamed it Text/Meta.
- Audit: the second designer against agent mirror on the page (see A screen); filler "really"; tense shift inside one sentence (sees, renamed). The rename gets its own short "I" sentence.
- Final: On the screen it's plain what that grey is for, but an agent only has the name to go on. I renamed it Text/Meta.

**Body, sentence 4**
- Original: The picker now offers nothing but these named roles.
- Draft: The picker now shows only roles like Text/Meta.
- Audit: "these named roles" points at nothing the reader has met as a set. The draft says Text/Meta twice in a row.
- Final: The picker now shows nothing but roles like that one.

**Body, sentence 5**
- Original: Raw shades used to fill about three quarters of it, and I took them out without changing the colour of a single layer.
- Draft: unchanged.
- Audit: none. Spoken, concrete, past for what he did.
- Final: Raw shades used to fill about three quarters of it, and I took them out without changing the colour of a single layer.

**Body, sentence 6**
- Original: Components get the same treatment: all but one in the library carry a line saying what they're for.
- Draft: It's the same with components: all but one in the library have a line saying what they're for.
- Audit: "get the same treatment" is stock phrasing; "carry" was cleared from the page in round 1 and crept back.
- Final: It's the same with components: all but one in the library have a line saying what they're for.

### A rule

**Eyebrow**
- Original: Components
- Draft: unchanged.
- Audit: none.
- Final: Components

**Headline**
- Original: In Mondai's library, an element becomes a component when a user can click it, open it or drag it.
- Draft: In Mondai's library, anything a user can click, open or drag is a component.
- Audit: rules document register ("an element becomes ... when"), with "it" three times. The plain verbs stay; the record says acted on elements live on a component (DECISIONS 6 Oct).
- Final: In Mondai's library, anything a user can click, open or drag is a component.

**Body, sentence 1**
- Original: Anything a user acts on needs hover and pressed states, and those live on a component.
- Draft: Each of those needs hover and pressed states, and states live on a component.
- Audit: "Anything a user" now echoes the headline word for word.
- Final: Each of those needs hover and pressed states, and states live on a component.

**Body, sentence 2**
- Original: So a list row someone clicks is a component even on the first screen it appears.
- Draft: So a list row someone clicks is a component even on the first screen it appears on.
- Audit: dropped preposition, which reads as a slip aloud.
- Final: So a list row someone clicks is a component even on the first screen it appears on.

**Body, sentence 3**
- Original: An element nobody acts on is a layout of library parts, however many screens it shows up on.
- Draft: A card nobody clicks stays a layout of library parts, however many screens it turns up on.
- Audit: abstract noun ("an element nobody acts on") where the section's own image names a concrete one (a repeated card nobody clicks).
- Final: A card nobody clicks stays a layout of library parts, however many screens it turns up on.

**Body, sentence 4**
- Original: On one redesign, agents marked 41 kinds of element as new components.
- Draft: unchanged.
- Audit: none. The real moment.
- Final: On one redesign, agents marked 41 kinds of element as new components.

**Body, sentence 5**
- Original: With this test, most elements stop at a component the library already has or at a layout, and anything truly new comes to me to approve.
- Draft: With the test in the file, most elements turn out to be a component the library already has or a plain layout. Anything new comes to me to approve.
- Audit: abstract verb ("stop at"), filler intensifier ("truly"), and a long chained sentence. Splitting gives his approval its own short line.
- Final: With the test in the file, most elements turn out to be a component the library already has or a plain layout. Anything new comes to me to approve.

### Review

**Eyebrow**
- Original: Checks and review
- Draft: unchanged.
- Audit: none.
- Final: Checks and review

**Headline**
- Original: Agents build more screens than I can study closely, so scripts check the file before a screen reaches me.
- Draft: unchanged.
- Audit: none. The page's one condition with its consequence; present throughout.
- Final: Agents build more screens than I can study closely, so scripts check the file before a screen reaches me.

**Body, sentence 1**
- Original: They look for the faults a script can see, like text with no style, spacing that's off the scale or two primary buttons on one screen.
- Draft: unchanged.
- Audit: none. The three faults are the record's own (N9), not rhythm.
- Final: They look for the faults a script can see, like text with no style, spacing that's off the scale or two primary buttons on one screen.

**Body, sentence 2**
- Original: An earlier feature, built before the checks ran on every change, went to developers with 596 of those faults across its 99 screens.
- Draft: unchanged.
- Audit: none.
- Final: An earlier feature, built before the checks ran on every change, went to developers with 596 of those faults across its 99 screens.

**Body, sentence 3**
- Original: Studio went with none, because no change to the file is finished until the checks pass.
- Draft: Studio went with none, because by then no change to the file counted as finished until the checks passed.
- Audit: tense shift inside one sentence (went, is). Past throughout keeps the cause attached to Studio.
- Final: Studio went with none, because by then no change to the file counted as finished until the checks passed.

**Body, sentence 4**
- Original: Everything a script can't judge still comes to me, and that part hasn't shrunk.
- Draft: Anything a script can't judge still comes to me, and that work hasn't shrunk.
- Audit: "that part" is a vague noun where "work" says what it is.
- Final: Anything a script can't judge still comes to me, and that work hasn't shrunk.

**Body, sentence 5**
- Original: Studio's fifth and last review round had 21 asks, more than any round before it.
- Draft: unchanged.
- Audit: none. The costly admission (re-t14) with no recovery clause.
- Final: Studio's fifth and last review round had 21 asks, more than any round before it.

### What's still open

**Eyebrow**
- Original: What's still open
- Draft: unchanged.
- Audit: none. His framework ending's eyebrow.
- Final: What's still open

**Headline**
- Original: Fresh agents rebuilding one of Mondai's screens from the library alone still make about 31 mistakes a build.
- Draft: unchanged.
- Audit: none. A finding with a number, present tense.
- Final: Fresh agents rebuilding one of Mondai's screens from the library alone still make about 31 mistakes a build.

**Body, sentence 1**
- Original: I ran the test twice, five weeks apart.
- Draft: unchanged.
- Audit: none. Now the only place "five weeks apart" appears.
- Final: I ran the test twice, five weeks apart.

**Body, sentence 2**
- Original: Each time, three fresh agents built the same known screen with nothing but the library and a reference of it.
- Draft: Each time, three fresh agents rebuilt the same existing screen with nothing but the library and a saved reference of it.
- Audit: "known screen" and "a reference of it" are the record's shorthand (N17) and don't say what they are to a stranger. "Rebuilt" matches the headline.
- Final: Each time, three fresh agents rebuilt the same existing screen with nothing but the library and a saved reference of it.

**Body, sentence 3**
- Original: The first test averaged about 31 mistakes a build.
- Draft: unchanged.
- Audit: none.
- Final: The first test averaged about 31 mistakes a build.

**Body, sentence 4**
- Original: The second averaged 35, or 31 without two counts the agents didn't cause.
- Draft: unchanged.
- Audit: none.
- Final: The second averaged 35, or 31 without two counts the agents didn't cause.

**Body, sentence 5**
- Original: Some things moved: every agent in the second test got the date tile right, where none had in the first.
- Draft: unchanged.
- Audit: none.
- Final: Some things moved: every agent in the second test got the date tile right, where none had in the first.

**Body, sentence 6**
- Original: Every agent in both missed the brightest text colour.
- Draft: unchanged.
- Audit: none.
- Final: Every agent in both missed the brightest text colour.

**Body, sentence 7**
- Original: The library's own components aren't fully wired to its colour roles yet, and it doesn't yet reach past Figma.
- Draft: The library's own components aren't fully wired to its colour roles, and it doesn't reach past Figma yet.
- Audit: "yet" twice in one sentence.
- Final: The library's own components aren't fully wired to its colour roles, and it doesn't reach past Figma yet.

**Body, sentence 8**
- Original: Until a test like this comes in lower, the checks and my review carry what the library can't teach, on Studio and on the mobile screens ahead.
- Draft: Until a test like this comes in lower, the checks and my review catch what the library can't teach, on Studio and on the mobile screens ahead.
- Audit: "carry" is the abstract verb the cold readers flagged across round 1; "catch" says what the checks and review do. The Chekhov payoff (the mobile screens) stays last.
- Final: Until a test like this comes in lower, the checks and my review catch what the library can't teach, on Studio and on the mobile screens ahead.

### Outside the page

Asks covered, A8: "previewed" added to the list of "I" verbs. A15: the A screen headline is now a plain finding about what an agent misses, not a two sentence contrast, and the line says so. Not page copy.

### Final scan

- Dashes: none (grep for em and en dashes and spaced double hyphens, and check.mjs). Oxford commas: none; every list ends "x, y and z" or "x, y or z". Sentence case throughout.
- Tense: the five sentences that shifted tense inside themselves (hero paragraph 1 sentence 2, foundation sentence 1 in draft, Studio sentence 2, the picker rename, Studio's handoff in Review) are split or set in one tense.
- Passives left: none in the page copy.
- Repetition across sections: one designer against agent contrast left on the page, in A part, and it no longer mirrors; "a recent Mondai feature" once; "five weeks apart" once; "went to developers" only in Review; "carry" gone again; no sentence repeats the headline above it.
- New facts: none. "Previewed" is DECISIONS 27 Sep (previews of four real screens); "places a colour showed up" restates N30's paints; "a card nobody clicks" is the section's own image and DECISIONS 6 Oct; "saved reference" is N17's wording.
- `node loop/check.mjs structures wave2/structure-b.md`: STRUCTURES OK.

## Rewrite pass, round 3

3 Dec. Separate voice pass on the round 3 copy, written by another session after three cold readers failed round 2 (`reader-pass/b-round2.md`). Humanizer loaded with the Skill tool and run in full (draft, audit, final) on every copy line under "## The page": the Statement, both hero Body paragraphs sentence by sentence, and every Eyebrow, Headline and Body sentence. Each line also checked for tense (present for what the system is, past for what happened, never shifted inside a sentence), passive voice, abstract nouns where a concrete one exists, tidy antitheses and slogans, phrasing repeated across sections and whether he would say it out loud. Voice sample: his shipped framework and Haven pages, read in full this session. Meaning, facts and each section's tactic (`plan-b.md`) kept. Facts behind reworded lines rechecked at the source: N30 (one token per job at the shade used most; jobs with several colours left for his call), N17 (three fresh agents, same saved reference), DECISIONS 2 Oct (M2.6 frame with reply time and student limit; agents place by numbers rather than by eye; old wording read as optional) and the Studio README (the learner's shelf: resume, cover letter, elevator pitch). Meta row, Image and Pressure lines are labels and briefs, not copy, and were left alone.

Format per line: Original, Draft, Audit (the pattern found, or none), Final. 63 lines read, 26 changed (one line in Colour picker became two).

### Hero

**Statement**
- Original: Designed as a Figma library that AI agents can build Mondai's screens from.
- Draft: Designed as a Figma library AI agents can build Mondai's screens with.
- Audit: stranded preposition at the end, the same fault round 2 fixed and the rewrite brought back; the draft only moves it. His statements end on the purpose ("finding their way into tech", "gain access to affirming environments").
- Final: Designed as a Figma library that AI agents can use to build Mondai's screens.

**Body, paragraph 1, sentence 1**
- Original: Mondai is a startup that hasn't launched, and five of its features already add up to about 300 screens.
- Draft: unchanged.
- Audit: none. Present for what Mondai is, a number with its scale.
- Final: Mondai is a startup that hasn't launched, and five of its features already add up to about 300 screens.

**Body, paragraph 1, sentence 2**
- Original: It needed a design system of its own, and AI agents had just become able to build screens straight into Figma, so I built one they could work from.
- Draft: It needed a design system of its own. AI agents had just become able to build screens straight into Figma, so I built one they could work from.
- Audit: three clauses chained on "and ... so", and "had just become able to" is a phrase nobody says aloud. Split; "could now" is the plain spoken form. Timing stays a clause, not the point (checkpoint 1).
- Final: It needed a design system of its own. AI agents could now build screens straight into Figma, so I built one they could work from.

**Body, paragraph 1, sentence 3**
- Original: When an agent builds in the file there's nobody to ask, and if the file doesn't say what a grey is for, it guesses.
- Draft: When an agent builds in the file, there's nobody to ask. If the file doesn't say what a grey is for, it guesses.
- Audit: "it guesses" can read as the file guessing; the nearest noun is "the file". Two conditions stacked in one sentence. Split and name the agent.
- Final: When an agent builds in the file, there's nobody to ask. If the file doesn't say what a grey is for, the agent guesses.

**Body, paragraph 2, sentence 1**
- Original: When I started, Mondai had a button, a palette, four brand images and two typefaces.
- Draft: unchanged.
- Audit: none.
- Final: When I started, Mondai had a button, a palette, four brand images and two typefaces.

**Body, paragraph 2, sentence 2**
- Original: I built the system from there and wrote into the file what an agent can't work out by looking: what each colour is for, where a panel should end, when something counts as a component.
- Draft: unchanged.
- Audit: the list after the colon runs three items with no "and", which reads as a clipped rule of three. The three are the page's argument (grey, panel, component), so they stay; the list closes on "and". The present inside the object clause is what the file says now, not a shift of the main verb.
- Final: I built the system from there and wrote into the file what an agent can't work out by looking: what each colour is for, where a panel should end and when something counts as a component.

**Body, paragraph 2, sentence 3**
- Original: Agents have since built whole features from it.
- Draft: unchanged.
- Audit: none.
- Final: Agents have since built whole features from it.

**Body, paragraph 2, sentence 4**
- Original: It isn't finished.
- Draft: unchanged.
- Audit: none. The stolen thunder (cs-t25), said once and plainly.
- Final: It isn't finished.

**Body, paragraph 2, sentence 5**
- Original: When I tested fresh agents on the library alone, they made about as many mistakes the second time as the first.
- Draft: When I tested fresh agents on rebuilding a screen from the library alone, they made about as many mistakes the second time as the first.
- Audit: "tested fresh agents on the library" is vague about what they did; the last section says it (rebuild an existing screen). The draft is stiff; say what he had them do.
- Final: When I had fresh agents rebuild a screen from the library alone, they made about as many mistakes the second time as the first.

### The foundation

**Eyebrow**
- Original: Colour and spacing
- Draft: unchanged.
- Audit: none.
- Final: Colour and spacing

**Headline**
- Original: I started with the screens Mondai already had, and the 40,000 or so places they painted a colour.
- Draft: I started with the screens Mondai already had and the roughly 40,000 places they used a colour.
- Audit: "painted" is Figma's word (paints), not a word a stranger uses for a screen; "places they painted a colour" doesn't parse on a first read. The draft keeps the awkward "and the places" pairing.
- Final: I started with the screens Mondai already had, which used a colour in about 40,000 places.

**Body, sentence 1**
- Original: I sorted those colours by the job each one did, like a title, an outline or a selected state.
- Draft: unchanged.
- Audit: none.
- Final: I sorted those colours by the job each one did, like a title, an outline or a selected state.

**Body, sentence 2**
- Original: I gave each job one colour, the shade the screens already used most for it.
- Draft: unchanged.
- Audit: none.
- Final: I gave each job one colour, the shade the screens already used most for it.

**Body, sentence 3**
- Original: Where a job used several shades, I picked one.
- Draft: Where one job used several shades, the pick was mine.
- Audit: as written it contradicts the sentence above (each job already got its most used shade, then he "picked one"). N30: jobs split across several colours were left for his call. The draft goes passive in spirit; keep "I" on the call.
- Final: Where one job was split across several shades, I picked which one stayed.

**Body, sentence 4**
- Original: Spacing came off real screens too.
- Draft: I took the spacing from real screens too.
- Audit: "came off" hides who did it and reads oddly aloud. "Took ... from" then "tried ... on" in the next line clash; "set ... on" matches it.
- Final: I set the spacing on real screens too.

**Body, sentence 5**
- Original: I tried the gaps on four of them.
- Draft: unchanged.
- Audit: none.
- Final: I tried the gaps on four of them.

**Body, sentence 6**
- Original: Two cards looked right 32 pixels apart, but text with no card around it needed 48 before it read as its own area.
- Draft: unchanged.
- Audit: none. What he saw, told as a moment (re-t37), not a principle; "read as" is how a designer says it.
- Final: Two cards looked right 32 pixels apart, but text with no card around it needed 48 before it read as its own area.

### Studio

**Eyebrow**
- Original: Studio
- Draft: unchanged.
- Audit: none.
- Final: Studio

**Headline**
- Original: Agents built all 42 screens of Studio, a recent Mondai feature, in Figma from the library.
- Draft: Agents built all 42 screens of Studio, a recent Mondai feature, straight from the library in Figma.
- Audit: two prepositional phrases stacked at the end ("in Figma from the library"). The hero already says the library is in Figma; the draft still stacks.
- Final: Agents built all 42 screens of Studio, a recent Mondai feature, from the library.

**Body, sentence 1**
- Original: Studio is where a Mondai learner keeps their career work: a resume, a cover letter, an elevator pitch.
- Draft: unchanged.
- Audit: three items with no "and" after a colon, a clipped rule of three that reads as a full list. The README lists more (goals, skill and tools repos, video entries), so these are examples.
- Final: Studio is where a Mondai learner keeps their career work, like a resume, a cover letter or an elevator pitch.

**Body, sentence 2**
- Original: Every screen in it is made of library parts.
- Draft: unchanged.
- Audit: none.
- Final: Every screen in it is made of library parts.

**Body, sentence 3**
- Original: The sprint took four working days from strategy to handoff, and I reviewed the screens in five rounds along the way.
- Draft: unchanged.
- Audit: "along the way" is filler; "from strategy to handoff" already sets the span.
- Final: The sprint took four working days from strategy to handoff, and I reviewed the screens in five rounds.

**Body, sentence 4**
- Original: Mondai's designers are already drawing a mobile version, about 120 screens, in the same Figma file.
- Draft: unchanged.
- Audit: none. The planted rifle (cs-t18), present tense.
- Final: Mondai's designers are already drawing a mobile version, about 120 screens, in the same Figma file.

### The grid

**Eyebrow**
- Original: The grid
- Draft: unchanged.
- Audit: none.
- Final: The grid

**Headline**
- Original: On the screen where a mentor sets how many students they'll take, a panel stopped short of a column.
- Draft: A panel stopped short of a column on the screen where a mentor sets how many students they'll take.
- Audit: tense shift inside one sentence (sets, they'll take, stopped); the draft keeps it. The screen's job can be named without a tensed verb.
- Final: On the mentor screen for setting a student limit, a panel stopped short of a column.

**Body, sentence 1**
- Original: I lined it up by hand.
- Draft: unchanged.
- Audit: none.
- Final: I lined it up by hand.

**Body, sentence 2**
- Original: Agents had never lined anything up with the grid, because the file only called it a guide for checking alignment.
- Draft: Agents had never lined anything up with the grid, because the file only called it a guide for checking alignment, and they read that as optional.
- Audit: the reason is split across two sentences, and the consequence ("optional") sat in the next one behind a tense shift. Moving it here keeps the whole past event in one past tense sentence.
- Final: Agents had never lined anything up with the grid, because the file only called it a guide for checking alignment, and they read that as optional.

**Body, sentence 3**
- Original: An agent places a frame by its numbers, not by eye, so it treated the grid as optional.
- Draft: An agent places a frame by its numbers, not by eye.
- Audit: tense shift inside one sentence (places, treated), and "X, not Y" is the tidy antithesis readers flagged in round 2 ("An agent goes by numbers"). "Rather than by eye" is the decision log's own wording and sits plainly against "by hand" above.
- Final: An agent places a frame by its numbers rather than by eye.

**Body, sentence 4**
- Original: Now the file tells an agent to read the grid, work out where each of the 12 columns ends and stretch every panel to the nearest one.
- Draft: unchanged.
- Audit: none. Present for what the file does now.
- Final: Now the file tells an agent to read the grid, work out where each of the 12 columns ends and stretch every panel to the nearest one.

### Colour picker

**Eyebrow**
- Original: Colour picker
- Draft: unchanged.
- Audit: none.
- Final: Colour picker

**Headline**
- Original: A colour called Text/Placeholder was painting 213 layers in Mondai's file. Only 2 of them were placeholders.
- Draft: A colour called Text/Placeholder coloured 213 layers in Mondai's file. Only 2 of them were placeholders.
- Audit: "was painting" is Figma jargon in a progressive tense nobody uses for a colour; the draft repeats colour twice. This is the page's peak (re-t19), so the finding stays and only the verb changes.
- Final: A colour called Text/Placeholder was on 213 layers in Mondai's file. Only 2 of them were placeholders.

**Body, sentence 1**
- Original: The rest were times, dates and inactive labels.
- Draft: unchanged.
- Audit: none.
- Final: The rest were times, dates and inactive labels.

**Body, sentence 2**
- Original: On a screen it's obvious what that grey is for, but an agent only sees the name.
- Draft: unchanged.
- Audit: none. A contrast, but it is the warrant (what the agent sees), said the way he'd say it.
- Final: On a screen it's obvious what that grey is for, but an agent only sees the name.

**Body, sentence 3**
- Original: I renamed it Text/Meta.
- Draft: unchanged.
- Audit: none.
- Final: I renamed it Text/Meta.

**Body, sentence 4**
- Original: I also took the raw shades out of the colour picker, where they had filled about three quarters of the list, and not a single layer changed colour.
- Draft: I also took the raw shades out of the colour picker. They had filled about three quarters of the list, and not a single layer changed colour.
- Audit: three clauses in one breath; "not a single layer" is a small manufactured punchline. Split; plain "no layer".
- Final: I also took the raw shades out of the colour picker. They had filled about three quarters of the list, and no layer changed colour when they went.

**Body, sentence 5**
- Original: A builder now picks only from colours named for their job.
- Draft: Anyone building a screen now picks only from colours named for their job.
- Audit: "a builder" is the abstract noun the brief warns about; the draft swaps it for a person and makes "their job" ambiguous (the builder's job). The picker is the concrete thing.
- Final: The picker holds only colours named for the job they do.

**Body, sentence 6**
- Original: When I started, 4 of the library's 94 components had a line saying what they were for.
- Draft: Components had the same problem. When I started, 4 of the library's 94 had a line saying what they were for.
- Audit: the jump from colours to components had no bridge, so the number lands cold. The draft's "problem" frames it as a fault to fix; say it plainly.
- Final: It was the same with components. When I started, 4 of the library's 94 had a line saying what they were for.

**Body, sentence 7**
- Original: Now 105 of 106 do.
- Draft: unchanged.
- Audit: none.
- Final: Now 105 of 106 do.

### Components

**Eyebrow**
- Original: Components
- Draft: unchanged.
- Audit: none.
- Final: Components

**Headline**
- Original: Agents marked 51 parts of one redesign as needing new library work. 44 of them needed none.
- Draft: unchanged.
- Audit: the second sentence opens on a numeral and lands as a staccato reveal, the same two beat shape as the Colour picker headline above it. One sentence breaks the echo.
- Final: Agents marked 51 parts of one redesign as needing new library work, and 44 of them needed none.

**Body, sentence 1**
- Original: Most were library parts placed together, like a past mentor's quote set beside a thin line, which agents had marked as a new component on three screens.
- Draft: Most were library parts placed together. A past mentor's quote set beside a thin line got marked as a new component on three screens.
- Audit: one sentence carries a "like" example and a "which" clause hanging off it. Split. The draft slips into passive ("got marked"); keep agents as the subject.
- Final: Most were library parts placed together. One was a past mentor's quote beside a thin line, which agents had marked as a new component on three screens.

**Body, sentence 2**
- Original: The rest were parts the library already had, or things the screen didn't need.
- Draft: unchanged.
- Audit: none.
- Final: The rest were parts the library already had, or things the screen didn't need.

**Body, sentence 3**
- Original: Today the file sorts them with one question: does a user click it, open it or drag it?
- Draft: Today an agent sorts them with one question: does a user click it, open it or drag it?
- Audit: "the file sorts" gives a file an action it can't take, the abstract subject readers flagged as rules document voice. The agent sorts; the question lives in the file. "Them" also pointed back at the 51, which splices this rule onto that audit (cs-t49).
- Final: Today an agent sorts each part with one question from the file: does a user click it, open it or drag it?

**Body, sentence 4**
- Original: A list row someone clicks needs a hover and a pressed state, so it gets built as a component from the first screen it appears on.
- Draft: unchanged.
- Audit: passive ("gets built") where the agent can be the subject.
- Final: A list row someone clicks needs a hover and a pressed state, so an agent builds it as a component from the first screen it appears on.

**Body, sentence 5**
- Original: The seven that were real work, six missing states on existing parts and one possible new part, came to me.
- Draft: The seven that were real work came to me: six missing states on existing parts and one possible new part.
- Audit: an appositive wedged between subject and verb. The draft fixes the order but "came to me" repeats the page's last sentence ("still comes to me"); here an "I" sentence on his own call fits better.
- Final: I took on the seven that were real work: six missing states on existing parts and one possible new part.

### Checks and review

**Eyebrow**
- Original: Checks and review
- Draft: unchanged.
- Audit: none.
- Final: Checks and review

**Headline**
- Original: Before a screen reaches me, scripts check it for every mistake they can see.
- Draft: unchanged.
- Audit: none.
- Final: Before a screen reaches me, scripts check it for every mistake they can see.

**Body, sentence 1**
- Original: They look for things like text with no style, spacing off the scale or two primary buttons on one screen.
- Draft: unchanged.
- Audit: none. The three faults are the record's own (N9).
- Final: They look for things like text with no style, spacing off the scale or two primary buttons on one screen.

**Body, sentence 2**
- Original: An earlier feature, built before the checks ran on every change, went to developers with 596 of those faults across its 99 screens.
- Draft: unchanged.
- Audit: none.
- Final: An earlier feature, built before the checks ran on every change, went to developers with 596 of those faults across its 99 screens.

**Body, sentence 3**
- Original: Studio went with none, because by then no change to the file counted as done until the checks came back clean.
- Draft: unchanged.
- Audit: none.
- Final: Studio went with none, because by then no change to the file counted as done until the checks came back clean.

**Body, sentence 4**
- Original: They are Mondai's own checks, so a zero only says Studio passed what the scripts look for.
- Draft: They're Mondai's own checks, so a zero only says what the scripts look for.
- Audit: tense shift inside one sentence (are, says, passed, look); "They are" is stiffer than he talks. The draft drops Studio. The inoculation (cs-t26) stays one sentence.
- Final: They're Mondai's own checks, so Studio's zero only covers what the scripts look for.

**Body, sentence 5**
- Original: My review didn't shrink.
- Draft: unchanged.
- Audit: none.
- Final: My review didn't shrink.

**Body, sentence 6**
- Original: Studio's last round had 21 asks, more than any round before it.
- Draft: unchanged.
- Audit: none. The costly admission (re-t14), no recovery clause.
- Final: Studio's last round had 21 asks, more than any round before it.

### What's still open

**Eyebrow**
- Original: What's still open
- Draft: unchanged.
- Audit: none.
- Final: What's still open

**Headline**
- Original: Fresh agents rebuilding one of Mondai's screens from the library alone still make about 31 mistakes a build.
- Draft: unchanged.
- Audit: none.
- Final: Fresh agents rebuilding one of Mondai's screens from the library alone still make about 31 mistakes a build.

**Body, sentence 1**
- Original: I ran the test twice, five weeks apart.
- Draft: unchanged.
- Audit: none.
- Final: I ran the test twice, five weeks apart.

**Body, sentence 2**
- Original: Each time, three fresh agents got the library and a saved copy of an existing screen and had to rebuild it.
- Draft: Each time, I gave three fresh agents the library and a saved copy of one existing screen to rebuild.
- Audit: "and had to rebuild it" trails off as a second "and". The draft fixes it but "I gave" repeats the foundation's "I gave each job".
- Final: Each time, three fresh agents got the library and a saved copy of one existing screen to rebuild.

**Body, sentence 3**
- Original: The first round averaged about 31 mistakes.
- Draft: unchanged.
- Audit: none.
- Final: The first round averaged about 31 mistakes.

**Body, sentence 4**
- Original: The second averaged 35, or 31 without two counts the agents didn't cause.
- Draft: unchanged.
- Audit: none.
- Final: The second averaged 35, or 31 without two counts the agents didn't cause.

**Body, sentence 5**
- Original: Some things moved: every agent in the second round got the date tile right, and none had in the first.
- Draft: unchanged.
- Audit: none.
- Final: Some things moved: every agent in the second round got the date tile right, and none had in the first.

**Body, sentence 6**
- Original: Every agent in both rounds missed the brightest text colour.
- Draft: unchanged.
- Audit: none.
- Final: Every agent in both rounds missed the brightest text colour.

**Body, sentence 7**
- Original: The library's own components aren't fully wired to its colour names yet, and none of it reaches past Figma.
- Draft: unchanged.
- Audit: none.
- Final: The library's own components aren't fully wired to its colour names yet, and none of it reaches past Figma.

**Body, sentence 8**
- Original: Until a fresh agent does better with the library alone, every Mondai screen still comes to me, the 120 mobile ones included.
- Draft: unchanged.
- Audit: "the library alone" is the third time in this section and the headline says it already; "fresh agent" is the fourth. Pointing back at the test says the same thing once.
- Final: Until fresh agents do better on this test, every Mondai screen still comes to me, the 120 mobile ones included.

### Outside the page

Asks covered, A8: the "I" verbs list now matches the copy (set, wrote, took on and had agents rebuild added; tested and put dropped). A15: the Components headline is now a count with its finding in one sentence. Not page copy.

### Final scan

- Dashes: none (scan for em and en dashes and spaced double hyphens, and check.mjs). Oxford commas: none; the two clipped three item lists (hero, Studio) now close on "and" or "or". Sentence case throughout.
- Tense: the four sentences that shifted tense inside themselves (the grid headline, the grid's "places ... treated", the review's "are ... passed", the hero's chained "needed ... had just become ... built") are split or set in one tense. The hero's "wrote into the file what ... is for" keeps the present inside the object clause on purpose: it is what the file says now.
- Passives left: "built before the checks ran" (Review) as a participle, kept because the feature, not the actor, is the point.
- Abstract nouns: "a builder" became the picker; "the file sorts" became an agent sorting; "painted" and "painting" (Figma's word) gone from both headlines.
- Repetition across sections: "came to me" now only in the last line; "I gave" once; "the library alone" twice (hero, last headline); the Colour picker and Components headlines no longer share a two beat reveal.
- New facts: none. "Split across several shades" is N30's jobs using several colours; "the mentor screen for setting a student limit" is DECISIONS 2 Oct (M2.6, reply time and student limit); "like a resume, a cover letter or an elevator pitch" is the Studio README; "rebuild a screen" in the hero is the last section's own test.
- `node loop/check.mjs structures wave2/structure-b.md`: STRUCTURES OK.
