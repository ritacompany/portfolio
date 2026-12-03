# Plan for Structure C, round 3 (3 Dec)

Spine kept: one screen followed along its real path, from the library to the check on the file to the second agent to his review to developer handoff, then what the system still can't do. The screen is ST2.1, the shelf in Studio (Intelligent Career Tools 1, handed off 31 Oct). Mondai paths are in `/home/user/mondai`; portfolio paths start `reference/`.

What changed from round 2, against the three cold reader reports:
- Every line the readers flagged is rewritten or cut: the hero statement now has a subject and a verb in the shape of Haven's statement; "because an agent can't ask" is gone as a refrain (planted once in the hero, paid off by events, never restated); the library growth rule is told as what the agent does and what I do; "rules that cry wolf" is gone; "one target that opens its item" is now a card you click, with Skills as the example; the 63 asks line, the "counts as done" rule line, the colours paragraph, the reach past the file line and the closing slogan are cut.
- Where readers started skimming (two stacked review anecdotes; the colours paragraph), the section now gives one moment with a turn in it (the clip correction the agents took too far) or is cut.
- Reader 3 could not see the system's craft: the shelf section now shows what the agent works from and may not do, and the ending shows what agents got right as well as wrong.
- Reader 2 wanted scale: the hero says small startup; the handoff gives 42 screens and the mobile set ahead.
- Tense: dated counts are all in the past ("In early October, 4 of 94 did. By November, 105 of 106 did."); the system and its parts are in the present.

Found while checking facts, outside this page: since 11 Nov the Mondai repo holds a copy of the Figma library published for Claude as a design system artifact, re-synced on every library change (`/home/user/mondai/design-system-ai/artifact/GATES.md` line 1; `RESYNC.md` lines 3 to 6). Round 2's line "there's no way yet to carry it past the file" was likely false. CORE-2 "Not verified, or limited" still says reach past the file is unverified, so the page now says nothing either way.

Gates for this round, checked before the report:
1. Every section gives the reader one real thing to hold, traced below to a file and line, and the shelf runs through all of them.
2. The headlines alone tell the story in six shapes: an event, a result with a small joke in it, a verdict, an action with a twist, an arrival with its count, an admission.
3. None of the 23 lines the three round 2 readers flagged survives in any form, and no new line repeats their patterns: policy sentences with no person, slogans or tidy closers, "because an agent can't ask" as a refrain, abstract nouns (target, item, asks, roles, raw values, layer).
4. Present tense for what the system is and does, past for what he did and what happened to the shelf; no tense shift inside a sentence; no passive where a person or the system can be the subject.
5. Every claim stays inside CORE-2 "Not verified, or limited": no faster drawing, no fewer review rounds (the page says they did not fall), the agent test flat, nothing claimed about reach past the file.
6. No sequence is compressed (cs-t49): the critic's link comes before his review (both 30 Oct); the clip rule is dated the day after review 2 (31 Oct); the agents' overcorrection is in review 5, later on 31 Oct; the 596 is dated a week after its sprint's handoff.
7. `node loop/check.mjs structures wave2/structure-c.md` prints STRUCTURES OK and `node loop/check.mjs frozen` prints FROZEN OK.

Frame (protocol section 1).
- Reader: a hiring manager or design lead for a senior or lead role, deciding in a scan whether he can be trusted with a system a team and agents build from.
- Argument: a design system agents build from has to answer the questions an agent can't ask, and this one does it at every stop a screen passes, with his eye last.
- Repeatable thing: an agent built the shelf, a script flagged only the word Studio, a second agent called it the weakest screen, and he took off every link, including the one the agent asked for.
- Stake: agents build real sprint screens, and whatever the system doesn't tell them they guess; a guess either gets caught on the way or reaches developers.

### Hero
Reader question: Who is this, what did he make, and why should I care if I've never heard of Mondai?
After this section they believe: he built Mondai's design system himself from a thin kit, set it up so AI agents build real screens in the same file he designs in, and the page will show one screen going through it and admit what doesn't work.
Tactic: cs-t17 The nut graf, with cs-t18 Chekhov's rifle planted. The first paragraph gives the situation and the stake (an agent can't ask, so it guesses); the second gives what he did and what the page will show. The planted line goes off without being restated: in "The shelf" (components that say what they're for), in "In review" (agents take a correction further than meant) and in "Still being built" (agents with the library alone).
Concrete anchor: the starting kit, a button, a palette, four brand images and two typefaces (`reference/design-system-cs/ANSWERS.md` line 8; he built it, line 5); a startup, not launched, needing its own system, AI newly able to build in a design file (`reference/design-system-cs/asks/APPROVED.md` line 13); who Mondai serves, told without its AI (`/home/user/mondai/mondai/reference/PRODUCT_KNOWLEDGE_ARCHIVE.md` line 11); agents build in the Figma file he reviews in (`/home/user/mondai/mondai/reference/DECISIONS.md` line 673 and the entry under it).

### The shelf
Reader question: What screen am I watching, and what does an agent actually get to build it from?
After this section they believe: an agent built a real screen from library parts it can't change or add to, nearly every part now says what it's for, and new parts still come through him.
Tactic: cs-t11 Precision with its derivation. Two counts, each with its starting point: components that say what they're for, 4 of 94 in early October to 105 of 106 by November, and the 41 kinds of element one agent marked as new components, which is why agents list what's missing instead of adding it.
Concrete anchor: Studio and the shelf, a learner's resume, skills and video entries (`/home/user/mondai/intelligent-career-tools-1/README.md` lines 3 to 5); round 1 built by agents from one brief (`/home/user/mondai/intelligent-career-tools-1/screens/BUILD-BRIEF.md` line 1); library components only, never detached (`/home/user/mondai/mondai/kit/SCREEN-BRIEF.md` line 86); components with a description, 4 of 94 on 1 Oct, 105 of 106 on 6 Nov (`reference/design-system-cs/NUMBERS.md` lines 236 to 239, N22); the 41 element types and the rule that only a missing state or new behaviour is library work, listed for his approval (`/home/user/mondai/mondai/reference/DECISIONS.md` lines 588 to 591).

### The check
Reader question: Agents make mistakes. Does anything catch them before a person has to look?
After this section they believe: a script reads every frame for what a script can measure, it found nothing on the shelf but its own blind spot, and he keeps it worth reading by taking out rules that are often wrong.
Tactic: re-t13 Pratfall effect, with cs-t03 Qualify the scope. A clean result first (competence), then the check's own small blunder on the shelf (the feature's name read as a stray capital), then the count of rules he cut for being wrong. The scope of the check is stated as what a script can measure.
Concrete anchor: the shelf's result, no unbound spacing, no off ladder values, no style overrides, Studio flagged seven times as a false positive (`/home/user/mondai/intelligent-career-tools-1/screens/CRITIQUE-R1-A.md` lines 20 to 23); what the check finds (`reference/design-system-cs/NUMBERS.md` line 106, N9); ten rules cut on measured false alarms, overflow right 1 of 13 (`/home/user/mondai/ops/check-ledger.md` line 25).

### Beside my screens
Reader question: A script can't tell whether a screen looks right. Who checks that before he does?
After this section they believe: a second agent that builds nothing compares each new frame with his own screen, the system held on the shelf where it should (type, labels, borders), and the agent was blunt and specific about what didn't.
Tactic: re-t37 Show the artifact, skip the adjective. The second agent's own findings on the shelf stand in for any claim that the review is rigorous. It also plants the link it asked for, which goes off in the next section (cs-t18). cs-t38 The curse of knowledge: the Action Hub is glossed in one clause.
Concrete anchor: each frame set beside his shipped screen at the same zoom, the critic reads and never writes (`/home/user/mondai/mondai/kit/SCREEN-BRIEF.md` lines 115 to 120); ten frames read (`/home/user/mondai/intelligent-career-tools-1/screens/CRITIQUE-R1-A.md` lines 6 and 7); the shelf beside his Action Hub, type, mono labels and card borders match, composition the weakest of the set, about 145 of empty band, box in a box, a link for locked tiles (`CRITIQUE-R1-A.md` lines 100 to 121); the Action Hub as the screen of a learner's week (`reference/cs2/review-2026-11-07/final-copy.md` line 48).

### In review
Reader question: What does he still do himself, and what happens to what he catches?
After this section they believe: his review changes the design in ways neither the check nor the second agent would, and what he catches goes into the system fast, though an agent takes a correction exactly as far as it is written.
Tactic: cs-t18 Chekhov's rifle. Two rifles go off: the link the second agent asked for (he takes it off with all the others) and the hero's agent that can't ask (the agents take his clip correction too far and stop cropping photos). cs-t27 Put the agent in the sentence keeps "I" on his calls and "the agents" on theirs.
Concrete anchor: review 2 on 30 Oct (`/home/user/mondai/intelligent-career-tools-1/screens/REVIEW-2.md` line 1); shelf cards become one clickable card with a line saying what each holds, locked cards not clickable and saying what unlocks them (`/home/user/mondai/intelligent-career-tools-1/CLOSEOUT.md` lines 21 and 22, R2.1 and R2.2; `handoff/notes.json` line 3); clipping flagged before, on 22 Oct (`REVIEW-2.md` line 17); check rule 13 for clipping on 31 Oct (`/home/user/mondai/ops/check-ledger.md` line 70); review 5 later on 31 Oct asks for clipping only where a picture is cropped, and the fix turns clip on for picture frames (`screens/REVIEW-5.md` line 1 and Asks row 10; `CLOSEOUT.md` line 64, R5.10).

### At handoff
Reader question: What do developers get, and did any of this change what reaches them?
After this section they believe: the shelf reached developers with notes on how each card behaves and with nothing the check can find, against 596 problems on an earlier sprint, for a reason stated plainly.
Tactic: cs-t12 Before and after asserts a cause, used honestly. The 596 has its date and what it was measured on, and the cause of the zero is named (Studio was drawn with the check running after every change), so the pair claims only what it can back. No speed or review round claim rides on it.
Concrete anchor: the shelf's notes and hover mark (`/home/user/mondai/intelligent-career-tools-1/handoff/notes.json` lines 3 and 4; `handoff/marks.json` line 3); 42 screens, 31 Oct (`reference/design-system-cs/NUMBERS.md` line 46, N2); 0 faults handed off against 596 on 99 screens, measured 16 Oct, Studio built under the rule that a Figma change ends with the check clean (`NUMBERS.md` lines 105 to 109, N9); the mentor sprint's handoff on 9 Oct (`NUMBERS.md` line 65, N4); mobile, roughly 120 screens (`/home/user/mondai/mondai/reference/PRODUCT_KNOWLEDGE_ARCHIVE.md` lines 592 to 594).

### Still being built
Reader question: What doesn't work yet, and will he say so plainly?
After this section they believe: agents given the library alone did no better on a second test, though they fixed one thing and kept missing another; review rounds haven't fallen; he measured it and says so.
Tactic: cs-t28 The limitations paragraph, with re-t18 Zeigarnik. Specific gaps with their numbers let every earlier claim stand, and the page ends on the shelf's cards asked for again, a thread left open instead of a summary.
Concrete anchor: the agent test, a fresh agent given the library and a saved picture of the mentor home screen M4.1 (`/home/user/mondai/design-system-ai/evidence/AGENT-TEST-BEFORE.md` lines 27 to 33); about 31 a build on 22 Oct, 35 on 28 Nov, 31 without the two counts not of the agents' doing; date tile right 3 of 3 against 0 of 3; brightest text role missed every run before and after (`reference/design-system-cs/NUMBERS.md` lines 174 to 182, N17); Studio's five rounds, the fifth the largest at 21 asks, on 31 Oct (`NUMBERS.md` lines 133 and 137, N12); the shelf's cards asked for again in round 5 as a repeat of round 2 (`/home/user/mondai/intelligent-career-tools-1/screens/REVIEW-5.md` line 13).
