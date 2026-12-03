# Plan for Structure A, round 3 (3 Dec)

Spine kept: where his calls live in the system (names, written reasons, checks on the file, his review) and how a correction moves into the one that can hold it. Broad order kept: situation, the agent that reads the file literally, a name, a written rule with its reason, the check, his review and how a correction moves, the system at work, where it stops.

Changes from round 2, from the three cold reader reports (reader-pass/a-round2-run1 to run3):
- Eyebrows name the thing (Button widths, Colour names, Spacing between areas, The check, A hand edit, Two sprints) instead of the category (Names, Written rules, Checks, My review), which all three readers read as a taxonomy. The four places now show in what each body says, not in labels.
- The line announcing the four places is cut (flagged by all three as a framework slide). So are "Every rule in the system has a reason like this", "A check has to catch mistakes hidden in a copy of real screens before it counts", "Their rules only change when I sign off", "Any designer could see that at a glance", "As they get better at reading it, Mondai's design can grow with them" and "The last two sprints got there with none of the agents' faults left for the check to find".
- The hero statement is a full "Designed as a way for..." line in Haven's shape, not a noun stack. The hero says what this system does that others don't (it spells out what a designer would pick up by eye, for a reader that can't ask) and gives the result up front.
- The spacing headline is a reader question a stranger follows, not a rule in numbers. The planted mistake check is told as what he needed before he trusted one check, with what that check looks for.
- The ending is one test (three counts), one detail and one admission. The library wiring gap moved to "Colour names", where it qualifies the rename; the export point is cut.
- The career tools sprint is told end to end in its own headline, so the hero's "two features in October" is not repeated.

Gates, checked before the report:
1. Every section gives the reader one real thing to hold, traced below to a file and line.
2. The headlines alone tell the story, and no two share one shape.
3. No line the round 2 readers flagged survives in any form, and no policy sentence, framework announcement, aphorism or tidy antithesis replaces one.
4. Present tense for what the system is and does, past for what he did and what happened, never both in one sentence.
5. Every claim stays inside CORE-2 "Not verified, or limited": no faster drawing, no fewer review rounds, the agent test flat, component wiring unfinished.
6. Humanizer's full pass (draft, audit, final) run on all copy; no em or en dash, no Oxford comma, sentence case.
7. `node loop/check.mjs structures wave2/structure-a.md` prints STRUCTURES OK and `node loop/check.mjs frozen` prints FROZEN OK.

Frame (protocol section 1). Reader: a hiring manager or design lead for a senior or lead role, mostly in New York, deciding in a scan whether he can be trusted with a system a team and agents build from. Argument: a design system AI builds from has to write down what a designer knows by sight, and the work is getting each call into the place an agent will meet it. Repeatable thing: a colour called Text/Placeholder sat on 213 layers and only 2 were placeholders; 80 of 145 buttons came out shrunk to their labels. Stake: agents build real sprint screens from it, and what the file leaves unsaid they fill with a default.

Paths starting `mondai/` or `.claude/` are in `/home/user/mondai`; NUMBERS and ANSWERS are in `/home/user/portfolio/reference/design-system-cs/`.

### Hero
Reader question: Who is this, what did he make, why should I care and is there any result?
After this section they believe: he built Mondai's design system himself from a thin kit, set it up to spell out for AI agents what a designer would see by eye, has a clean handoff result and says up front that the agents aren't making fewer mistakes and every screen still comes to him.
Tactic: cs-t06 Answer first, with cs-t25 Steal the thunder. The first screen gives what he built, what makes it different and one result, so the page below reads as proof; the flat agent test and his review load are named before the reader finds them.
Concrete anchor: Mondai unlaunched and who it serves, told without its AI (`mondai/reference/PRODUCT_KNOWLEDGE_ARCHIVE.md` line 11; `asks/wave1/CORE-2.md` line 9); the starting kit (`ANSWERS.md` line 8, item 4); 106 components, 105 described (`NUMBERS.md` lines 236 to 242, N22); agents building in Figma this year (`asks/wave1/CORE-2.md` line 56, from RESEARCH findings 1, 3 and 4); 0 agent faults at handoff in the two October sprints (`NUMBERS.md` lines 105 to 111, N9); repeat test no better (`NUMBERS.md` lines 174 to 183, N17); every build reviewed by him (`mondai/reference/DECISIONS.md` line 673, 8 Oct).

### Button widths
Reader question: Why would a design system need to be any different because an AI builds from it?
After this section they believe: an agent takes the file exactly as written and fills its silences with a default, so what a designer knows by sight has to be written into the file.
Tactic: cs-t18 Chekhov's rifle. The literal reader is planted once with a picture a stranger can see, buttons shrunk to their labels, and fires in every later section: the name an agent goes by, the reason it reads, the check it can't skip, the edge it never snapped to. The last line is the nut graf (cs-t17) for the whole page in one plain sentence.
Concrete anchor: built through the Figma plugin, screens came out on hug, 80 of 145 buttons on one feature; fill by default, hug only for content sized things (`mondai/reference/DECISIONS.md` lines 531 to 537, 25 Sep); buttons outside a container one or two columns, 104 or 232 (`DECISIONS.md` line 549, 26 Sep amend; `.claude/skills/mondai-design/SKILL.md` lines 179 to 190).

### Colour names
Reader question: Isn't naming colours by role just semantic tokens, which every system has?
After this section they believe: he checks names against what they actually paint on real screens, because an agent has only the name, and he says plainly where the library hasn't caught up.
Tactic: cs-t11 Precision with its derivation. A count with where it came from (2 of 213, the other 211 times, dates and inactive labels) reads as a judgment on the real file, where a token explainer would read as junior. The closing qualifier (about a third, October) keeps the claim scoped (cs-t03).
Concrete anchor: Text/Placeholder renamed Text/Meta, 2 of its 213 layers placeholders; primitives left every picker, having been about three quarters of it; 81 roles became 80 (`DECISIONS.md` lines 246 to 249, 22 Oct; `NUMBERS.md` lines 290 to 295, N32); colour on roles 69.0% inside the library's components, 19 Oct (`NUMBERS.md` lines 260 to 266, N25).

### Spacing between areas
Reader question: A name can't settle a layout. What does an agent do on a screen nobody drew?
After this section they believe: his rules keep their reason with their numbers, and the reason is what lets an agent handle a pairing the rule never pictured.
Tactic: cs-t02 State the warrant. The rule in numbers, then the warrant a non designer couldn't write (a card's border does the separating, bare content has no edge), then why an agent needs the warrant and not only the numbers.
Concrete anchor: areas side by side 32 where both edges are cards, 48 where either edge is bare content, chosen from previews of four real screens at one margin, 176 (`DECISIONS.md` lines 545 to 550, 27 Sep); the agents' rule points to the why and the previews (`.claude/skills/mondai-design/SKILL.md` lines 154 to 159).

### The check
Reader question: Agents still miss written rules. How is the standard held across hundreds of screens, and is the check itself any good?
After this section they believe: a script checks every agent change for what it can measure, the clean October handoffs come from that rule rather than from better agents, and he tested the check on planted mistakes before trusting it.
Tactic: cs-t03 Qualify the scope, keep the commitment. The 596 is the starting point with its cause (built before the check existed); the clean result is credited to the rule; "the agents still make these mistakes" narrows the claim without softening it.
Concrete anchor: 596 faults on 99 screens, the first run on a finished sprint, measured after the fact; later sprints built under the rule that a Figma change ends only with the check clean (`NUMBERS.md` lines 105 to 111, N9); what the check looks for (`NUMBERS.md` line 106); agents still make raw value and spacing mistakes (`NUMBERS.md` lines 179 to 180, N17); label check 5 of 6 on planted mistakes in copies of a real census, 6 of 6 after a fix (`NUMBERS.md` lines 158 to 164, N15).

### A hand edit
Reader question: What is left for him, and how does one correction of his reach the next screen?
After this section they believe: a fix he makes by hand goes into a rule or a check, so he makes it once and every agent after gets it, which is how the system grows with the agents.
Tactic: re-t30 Scene, not summary. One real moment, the frame edge he moved by hand, carries the whole route of a correction into the system, then one line flags it as typical (cs-t33) without a policy sentence.
Concrete anchor: he aligned the right edge of the M2.6 content frame to a column by hand; the old wording called the grid a guide to check alignment; agents place by numbers, not by eye, and never snapped to it; the rule now ends content frames on the nearest column edge and builds work out the column edges first (`DECISIONS.md` lines 615 to 620, 2 Oct); a correction becomes a hook or script if a script can decide it, a written line if only judgment can (`DECISIONS.md` line 724, 16 Oct).

### Two sprints
Reader question: Does this hold up on real product work, or is it a library exercise?
After this section they believe: agents built two whole features from the system in October, he reviewed them, and a bigger test is already under way.
Tactic: cs-t33 One instance, flagged as typical. One sprint, the career tools, is told end to end in the headline (strategy to handoff, 42 screens, built by agents from the library); the other is one number beside it. No speed claim.
Concrete anchor: career tools (Studio) 42 screens, handoff approved 31 Oct (`NUMBERS.md` lines 46 to 52, N2; `intelligent-career-tools-1/README.md` lines 8 to 11); mentor events 69 screens (`NUMBERS.md` lines 54 to 60, N3); five review rounds (`NUMBERS.md` line 133, N12); a mobile transition of roughly 120 screens with live sections in the Design System file (`PRODUCT_KNOWLEDGE_ARCHIVE.md` lines 592 to 595).

### What's still open
Reader question: What doesn't work yet, and will he say so in numbers I can follow?
After this section they believe: he tested the system against itself, reports a flat result plainly with what was counted, admits his review hasn't shrunk and knows what comes next.
Tactic: cs-t28 The limitations paragraph, with re-t18 Zeigarnik. Specific gaps with their numbers let every earlier claim stand, and the last line leaves the open question (every screen still comes to him) as the next job.
Concrete anchor: three fresh agents, mean 31 in October, 35 in late November, 31 without the renamed colour and the icon matching counts; date tile right 3 of 3 against 0 of 3; brightest text role missed every run (`NUMBERS.md` lines 174 to 183, N17). Career tools five rounds against the mentee sprint's five, built before the check (`NUMBERS.md` lines 130 to 137, N12).

## Humanizer pass (draft, audit, final), summary
Audit of the draft found: two tense shifts inside one sentence (the plugin default; "I never laid out" inside a present sentence), a repeated "now", "the check... the check" in one sentence, an ambiguous "after it", "side by side" twice in one body and the hero's "and" joining two unrelated facts. All fixed in the final. No number, date or name appears that is not in the anchors above.
