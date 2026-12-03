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
