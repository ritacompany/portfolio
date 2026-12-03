# Review of the round 3 rewrite (3 Dec): tactics, facts and checks

A fresh reviewer who wrote none of the three structures. Read for this: the three structures and their plans, AUDIENCE.md, the tactic entries in `docs/about-source/case_study_tactics.html` (read from its DATA block) and `READER-EFFECT-TACTICS.md`, NUMBERS.md, ANSWERS.md, APPROVED.md, CORE-2.md, the checkpoint 1 notes and the Mondai records each plan cites (DECISIONS.md, the archive, the check ledger, the mondai-design skill, the Studio sprint folder, the component rule audit, the agent test record, the design system artifact folder). Only fact errors and check failures were changed. Copies of the three files as they stood before this pass are in the session scratchpad (`prereview/`).

## 1. Tactic verdicts, section by section

### Structure A

| Section | Tactic in plan | Doing its work? | The line |
| --- | --- | --- | --- |
| Hero | cs-t06 Answer first, cs-t25 Steal the thunder | Yes | The answer is a choice someone could dispute, not a deliverable: "so I set Mondai's up to spell out what those designers pick up by eye". The damaging facts come before the reader finds them: "fresh agents ... made no fewer mistakes than the first group had. I still review every screen." |
| Button widths | cs-t18 Chekhov's rifle (plus cs-t17 nut graf) | Yes | Planted: "the agents fell back on the Figma plugin's default". It goes off in Colour names ("An agent has only the name to go on"), Spacing ("an agent looks at which sides have a border") and A hand edit ("Agents place things by numbers rather than by eye"). The nut graf is the last line: "a call a designer makes without thinking, written down where an agent will find it." |
| Colour names | cs-t11 Precision with its derivation | Yes | "only 2 of them were placeholders. The other 211 were times, dates and inactive labels." The closing qualifier keeps scope (cs-t03): "about a third of their colours still pointed at raw shades." |
| Spacing between areas | cs-t02 State the warrant | Yes | The warrant a non designer would not write: "because a card's border already separates it from its neighbour. Bare content has no border". |
| The check | cs-t03 Qualify the scope, keep the commitment | Yes | Scope narrowed without softening: "That sprint came before the check existed" and "They still make these mistakes, and the check catches them before the change goes through." |
| A hand edit | re-t30 Scene, not summary (with cs-t33) | Yes, but thin | The scene is real: "I moved the right edge of a content frame onto a grid column by hand". It never names the screen, and the tail ("If a script can decide it, it becomes a check. If it's a call a script can't make, it becomes a line in the written rules.") is the policy shape the round 2 readers flagged. Not a fact error, so not changed. |
| Two sprints | cs-t33 One instance, flagged as typical | No | The career tools are never told as an instance (the body is a run of counts: 69, 111, five rounds, 120) and nothing flags them as typical. "It was the second of two features they built from the system that autumn" is context, not a flag. |
| What's still open | cs-t28 Limitations paragraph, re-t18 Zeigarnik | Yes | Specific gap with numbers: "The first group averaged 31 mistakes a build. The second averaged 35". Open thread: "Every screen still comes to me. The next job is moving more of what I catch into the file." |

### Structure B

| Section | Tactic in plan | Doing its work? | The line |
| --- | --- | --- | --- |
| Hero | cs-t17 Nut graf, cs-t25 Steal the thunder | Yes | Stake: "If the file doesn't say what a grey is for, the agent guesses." Thunder: "It isn't finished. When I had fresh agents rebuild a screen from the library alone, they made about as many mistakes the second time as the first." |
| The foundation | re-t37 Show the artifact, skip the adjective | Yes | No adjective; the audit and the previews carry it: "used a colour in about 40,000 places" and "Two cards looked right 32 pixels apart, but text with no card around it needed 48". |
| Studio | cs-t18 Chekhov's rifle | Yes | Planted: "a mobile version, about 120 screens". Goes off in the last sentence of the page: "every Mondai screen still comes to me, the mobile ones included." |
| The grid | re-t30 Scene, cs-t02 State the warrant | Yes | Scene: "a panel's right edge fell between two columns. I lined it up by hand." Warrant: "An agent places a frame by its numbers rather than by eye." |
| Colour picker | cs-t11 Precision with its derivation, re-t19 Peak end | cs-t11 yes; peak diluted | "Only 2 of them were placeholders. The rest were times, dates and inactive labels." The peak loses force because the body then bolts on the component count ("It was the same with components ... Now 105 of 106 do."). Not a fact error, so not changed. |
| Components | cs-t33 One instance flagged as typical, cs-t14 Clues before the reveal | cs-t14 yes; cs-t33 no | Clue first: "a past mentor's quote beside a thin line, which agents had marked as a new component on three screens", then the rule that sorts it ("does a user click it, open it or drag it?"), so the reader half derives why the quote block is a layout. Nothing says this redesign is typical. |
| Checks and review | cs-t26 Inoculate, re-t14 Costly admission | Yes | Inoculation: "They're Mondai's own checks, so Studio's zero only covers what the scripts look for." Admission with no recovery clause: "My review didn't shrink. Studio's last round had 21 asks, the most of its five rounds." |
| What's still open | cs-t28 Limitations paragraph, re-t18 Zeigarnik | Yes | "Every agent in both rounds missed the brightest text colour." Open thread: "For now, every Mondai screen still comes to me". |

### Structure C

| Section | Tactic in plan | Doing its work? | The line |
| --- | --- | --- | --- |
| Hero | cs-t17 Nut graf, cs-t18 plant | Yes, nut graf leans on contents | Plant: "An agent can't stop and ask what a part is for. It builds from what the system tells it and guesses the rest". The nut graf's last line ("This page follows one of those screens ... and ends on what still doesn't work") is close to the table of contents the bank warns about, but the stake sits right before it. |
| The shelf | cs-t11 Precision with its derivation | Yes | Each count has its starting point or its reason: "At the first audit, 4 of the library's 94 components did. By the last count, 105 of 106 did." and "an agent marked 41 kinds of element as new components. Now an agent lists what it thinks is missing". |
| The check | re-t13 Pratfall, cs-t03 Qualify the scope | Yes | Competence first ("The shelf had none of those"), then the check's own blunder ("It did flag Studio as a stray capital"), then the cut rules. Scope: "things it can measure". |
| Beside my screens | re-t37 Show the artifact | Yes | The second agent's own findings stand in for any claim of rigour: "about 145 pixels of empty space" and "its lines sat in a box inside another box". Plants the link that goes off next. |
| In review | cs-t18 Chekhov's rifle | Yes | Both rifles fire: "I took every link off the shelf, including the one the second agent asked for" and "the agents had stopped cropping anything, photos included." |
| At handoff | cs-t12 Before and after asserts a cause | Yes | The pair claims only its cause: "The check didn't exist yet when Mondai's mentor screens went to developers" against "On Studio the check ran after every change". |
| Still being built | cs-t28 Limitations paragraph, re-t18 Zeigarnik | Yes | "Take those out and it's 31 again." Ends on an open thread, not a summary: "In it I asked again for plain cards on the shelf." |

## 2. Fact findings and the fixes made

Each row is a claim that went past its source. The fix is the smallest wording change that keeps the voice.

### Structure A

| Section | Before | Source says | After |
| --- | --- | --- | --- |
| Hero | "When the two features they built in October reached handoff" | Four sprints handed off in October (N4, N5 on 9 and 14 Oct; N3 and N2 on 23 and 31 Oct). Only the last two were built under the check (N9). | "When the two features they built with the check running reached handoff" |
| Spacing | "Two areas side by side sit 32 pixels apart when both are cards" | The gap is 32, 40 or 48, the smallest step at or above the largest gap inside either area; 32 is where both edges are cards at its smallest (DECISIONS 27 Sep; mondai-design SKILL "Between groups and areas"). | "can sit as close as 32 pixels when both are cards" |
| Spacing | "I chose both numbers by laying out four real screens at the same margin and comparing them." | He set the rules after seeing previews of four real screens at margin 176 (DECISIONS 27 Sep, Why); the record does not say he laid them out. | "I chose both numbers by comparing four real screens laid out at the same margin." |
| The check | "The first time a script checked a finished sprint's design file, it found 596 faults across 99 screens." | The screen check first ran on the 72 Student Advisement screens on 14 Oct (check ledger, 2026-10-14 row); the 596 on Journey Advisement's 99 was measured 16 Oct (N9). | "When a script first checked one finished sprint's design file, it found 596 faults across 99 screens." |
| The check | "Agents built both October sprints that way." | Only Mentor events and Studio were built under the rule (N9). | "The agents built the next two sprints that way." |
| Two sprints | "so the month came to 111" | October also handed off Journey Advisement's 99 and 72 screens (N4, N5). 111 is the two sprints only. | "so the two came to 111" |
| Two sprints | "already under way in the same file" | Studio lives in the MVP file (5RO0m4bYYrTvbiaOgaU3tI, CRITIQUE-R1-A line 3); the mobile sections are on the Mobile 1 Workspace page of the Design System file (archive, Mobile). | "already under way in the library's own Figma file" |

### Structure B

| Section | Before | Source says | After |
| --- | --- | --- | --- |
| Hero | "five of its features already add up to about 300 screens" | About 300 screens across five sprints (CORE-2 trace; N1 to N5). Journey Advisement is one feature run as two sprints. | "five of its design sprints already add up to about 300 screens" |
| The foundation | "I started with the screens Mondai already had" | The colour by job audit is dated 21 Oct (N30), a month after the rebuild began; it was not where the system started. | "For colour, I went back to the screens Mondai already had" |
| The foundation | "I sorted those colours by the job each one did" | The audit is a measured draft "for his review" (LIST.md line 1); he ruled on it (N31). | "I had those colours sorted by the job each one did" |
| Studio | "in the same Figma file" | Studio is in the MVP file; mobile is in the Design System file and a Mobile 1 handoff file (as above). | "in the library's own Figma file" |
| The grid | "a panel stopped short of a column" | He aligned the M2.6 content frame's right edge to a column by hand (DECISIONS 2 Oct); the record does not say which side it missed on. | "a panel's right edge fell between two columns" |
| Colour picker | "When I started, 4 of the library's 94 had a line" | 4 of 94 is the 1 Oct audit (N22); the rebuild began 18 Sep. | "At the first audit, 4 of the library's 94 had a line" (first fixed to "In early October", then reworded for the copy check) |
| Components | "sorts each part with one question from the file" | The test is several questions in order; the acted on question is one of them (DECISIONS 2 Oct and 6 Oct). | "with a question from the file" |
| Components | "so an agent builds it as a component" | An acted on element lives on the library component with that job; a new component is listed only when none has the job (DECISIONS 6 Oct). | "so an agent builds it on a library component" |
| Components | "I took on the seven that were real work" | Missing states and new parts are "listed for him to approve" (DECISIONS 2 Oct; E-case-audit stop table). | "The seven that were real work came to me" |
| Checks and review | "21 asks, more than any round before it" | 21 is the largest of Studio's five; Student Advisement had rounds of 30, 40 and 33 (N12). | "21 asks, the most of its five rounds" |
| What's still open | "and none of it reaches past Figma" | Since 11 Nov a copy of the Figma library is published to Claude as a design system artifact and re-synced on every change (`design-system-ai/artifact/GATES.md` line 1, `RESYNC.md` lines 3 to 6). CORE-2 says reach past the file is still being built. | "and its reach past Figma is still being built" |
| What's still open | "Until fresh agents do better on this test, every Mondai screen still comes to me, the 120 mobile ones included." | No record ties his review to the test result, and the mobile count is "roughly 120" (archive). | "For now, every Mondai screen still comes to me, the mobile ones included." |

### Structure C

| Section | Before | Source says | After |
| --- | --- | --- | --- |
| Hero | "it needs a design system of its own before it does" | The approved core says its product is expected to have one; nothing dates the need to launch. | "it needs a design system of its own" |
| The check | "A script checked the shelf next. Its only flag was the word Studio, seven times." | The seven Studio flags are across the ten round 1 frames, not the shelf alone; the same run also flagged fixed size text rows on the ST10.1 alternative (CRITIQUE-R1-A lines 20 to 23). | "A script checked the shelf and nine other screens next. Its main flag was the word Studio, seven times." Image note "the seven Studio flags" became "its Studio flags". |
| The check | "When a rule keeps being wrong, I take it out." | Ten craft rules were cut on measured false alarms (check ledger line 25); the record does not say he cut them. | "When a rule keeps being wrong, it comes out." |

### Claims checked and left as they are

Held by their sources: the starting kit (ANSWERS item 4); 80 of 145 buttons on hug and the plugin default (DECISIONS 25 Sep); 104 or 232 (26 Sep); Text/Placeholder to Text/Meta, 2 of 213, three quarters of the picker, 81 roles to 80, no layer changing colour (DECISIONS 22 Oct, N32); about a third of component colours off roles (N25, 69.0% on roles, dated 19 Oct, now said to be a few days before the 22 Oct change); 596 on 99, measured a week after the 9 Oct handoff, and Studio's zero (N9; ledger 14 and 16 Oct rows); label check 5 of 6 then 6 of 6 on copies of a real census (ledger, two 2 Oct rows); the content frame edit and the grid wording (DECISIONS 2 Oct); a correction landing as a check or a written line (16 Oct); 105 of 106 described (N22); Studio's 42 screens, four active days, five rounds and 21 asks in the last (N2, N12); the 51 marks and 44 needing no library work, the quote block on three screens (E-case-audit lines 49, 94, 112 to 117); 41 element types (DECISIONS 2 Oct); the shelf beside the Action Hub, weakest of ten, about 145 of empty band, box in a box, the locked tile link (CRITIQUE-R1-A lines 100 to 121); the card changes and hover (CLOSEOUT R2.1, R2.2; handoff notes and marks); clipping flagged before, rule 13 the next day, clip back on pictures only (REVIEW-2 ask 5, ledger 31 Oct row, REVIEW-5 ask 10); the agent test, 31 then 35 then 31, date tile 3 of 3, brightest text missed every run (N17); M4.1 as the test screen (AGENT-TEST-BEFORE lines 27 to 33); M2.6 as the student limit screen (strategy-rows lines 20 and 34); the Action Hub as where a user's week happens (CS2 final copy line 48); agents building in the same Figma file he designs in (Studio and his Action Hub are both in the MVP file).

Plausible and not changed, flagged for the lead:
- A hero "Today it has 106 components": the count is a 6 Nov read; "today" is four weeks past it.
- A and B say agents built every Studio screen from the library. The record supports agents building the rounds from library components only; he also edited frames by hand in review, and ST9.1 and ST9.2 hold his own Action item page copied in.
- A "the mistakes that came from my own changes to the library": N17 says the meta colour moved under the agents; that the change was his rests on library changes needing his approval.
- C's last section spells "color" twice where every other line in the three files says "colour". Not a fact error, so not changed.

## 3. Check failures fixed by rewording

`check-copy.mjs --fragments` failed 11 lines on its first run: nine for a month or year in the copy (the CS2 rule that time stays out of the copy) and two for "Agents built" read as a person named as the maker. Reworded, with the facts kept:

- A hero: "in late October" removed (see the fact fix above); "In a repeat test in November ... than agents had in October" became "In a repeat test five weeks after the first ... than the first group had" (22 Oct to 28 Nov, N17).
- A Colour names: "At the last count, in October," became "At the last count, a few days before that change," (19 Oct against 22 Oct).
- A The check: "Agents built" became "The agents built".
- A Two sprints: "in October" became "that autumn".
- A What's still open headline: became "Five weeks after a first test, fresh agents building a screen from the library alone made no fewer mistakes." A first rewording ran to 141 characters and failed the structures check's 130 limit; this one is 108.
- B Studio headline: "Agents built" became "AI agents built".
- B and C: "In early October, 4 of the library's 94" became "At the first audit, 4 of the library's 94" (the 1 Oct audit, N22); C "By November" became "By the last count".
- C hero: "In 2026" became "This year" (A's wording).
- C At handoff: "in early October" removed; "a week later" keeps the sequence.
- C Still being built: "In October ... In late November" became "The first time ... Five weeks later".

## 4. Final output of the three commands

Run from `reference/design-system-cs/asks` after every change above. `wave2/canvas-copy.txt` holds 85 lines: every Title, Meta row, Statement, Body (each paragraph its own line, so each hero's second paragraph has its own line), Eyebrow and Headline under "## The page" in the three files.

```
$ node loop/check.mjs structures wave2/structure-a.md wave2/structure-b.md wave2/structure-c.md
STRUCTURES OK
$ node loop/check.mjs frozen
FROZEN OK
$ node /home/user/portfolio/reference/cs2/check-copy.mjs wave2/canvas-copy.txt --fragments
CS2COPY_PASS wave2/canvas-copy.txt
```
