# Humanizer log: Structure C

2 Dec 2026. The humanizer skill was loaded with the Skill tool and run on every copy line of `structure-c.md` (Statement, Body, Eyebrow and Headline lines), one line at a time: a draft, the audit ("what makes this read as AI written?" and "does it state a fact the sources do not hold?"), then the final. Voice sample: his two shipped pages, `site/mondai/framework/index.html` and `site/haven/index.html`, read in full today. Habits taken from them: short "I" sentences on what he did, the product in the present tense, reasons beside the design, contractions ("hasn't", "doesn't", "can't"), sentence length that varies, no dashes, no Oxford commas, sentence case. The finals are the lines in the structure file. After the pass, the extracted copy was run through `reference/cs2/check-copy.mjs --fragments` (CS2COPY_PASS) and the file through `loop/check.mjs structures` (STRUCTURES OK).

## Hero

**Statement**
- Draft: Designed as a system that designers and AI agents both build Mondai's screens from, along one path to handoff.
- Audit: preposition pile at the end ("from, along"); "both" is filler. No fact beyond the record.
- Final: Designed as one system that designers and AI agents follow to build Mondai's screens, from the first map to handoff.

**Body, paragraph one**
- Draft: Mondai is a startup that hasn't launched, and a product like it is expected to have a design system of its own, so it built one with the resources it has. There was room for the work, and AI had become able to build inside a design file, so the system had to hold Mondai's standard whoever or whatever draws a screen.
- Audit: "so ... so" twice in two sentences; "had to hold Mondai's standard" is abstract and leans on the frozen core's wording instead of saying what it means for a screen. The timing clause is right (room for the work, AI able to do it) and nothing says slow or short of people.
- Final: Mondai is a startup that hasn't launched, and a product like it is expected to have a design system of its own, so it built one with the resources it has. It was the time to do it: there was room for the work, and AI could now build inside a design file. So a Mondai screen can be drawn by a designer or by an agent, and it has to look like Mondai either way.

**Body, paragraph two**
- Draft: I started from a button, a palette, four brand images and two typefaces. This case study follows one screen along the path the system sets, from the first written map to developer handoff, with the craft at each point and where my review comes in. It ends on what the system already does for a small team and what is still being built.
- Audit: "with the craft at each point" is a vague abstraction. The from and to range is a real path, not a false range, so it stays.
- Final: I started from a button, a palette, four brand images and two typefaces. This case study follows one screen down the path the system sets, from its first written map to developer handoff, and shows what the system holds at each point and where my review comes in. It ends on what the system already does for a small team and what is still being built.

## One path

**Eyebrow**
- Draft: One path
- Audit: plain part name, sentence case. Kept.
- Final: One path

**Headline**
- Draft: Mondai keeps adding features, and every new screen takes the same path from a feature's flows to developer handoff.
- Audit: a condition and its consequence, his headline form. No tell found.
- Final: Mondai keeps adding features, and every new screen takes the same path from a feature's flows to developer handoff.

**Body**
- Draft: Each feature runs from strategy and flows to screens built in Figma, then to a handoff for developers. Between the flows and the handoff, the system shapes every point: what gets written down before anything is drawn, which parts a screen is made of, what the file is checked for, what a second agent looks for and what comes to me. Agents and I build in the same file from the same parts. The features keep arriving, so the path is drawn once here and walked one screen at a time.
- Audit: "shapes every point" is vague. "Agents and I build" claims he builds screens alongside agents; the record has agents building and him reviewing and editing in Figma, so the verb is changed to edit. The list of five is long, but each item is a real point on the path, so it stays.
- Final: Each feature runs from strategy and flows to screens built in Figma, then to a handoff for developers. The system sets what happens in between: what is written down before anything is drawn, which parts a screen is made of, what the file is checked for, what a second agent looks for and what comes to me. Agents build in the same file I edit in, from the same parts. The features keep arriving and each one's screens take this path, so it is drawn once here and then walked one screen at a time.

## Before a frame

**Eyebrow**
- Draft: Before a frame
- Audit: plain. Kept.
- Final: Before a frame

**Headline**
- Draft: Other products set what a control offers and Mondai sets how the page looks, so every screen starts as a written map.
- Audit: a principle, which differs from the headline shape of the part before. No tell found.
- Final: Other products set what a control offers and Mondai sets how the page looks, so every screen starts as a written map.

**Body**
- Draft: Before anything goes into the file, the builder writes down who arrives, the one thing they came to do and which things on the screen belong together. For each choice the screen asks of someone, several strong products are opened, so a convention can be told apart from one product's habit. Those references decide what a choice offers and what it is called. Layout, spacing, colour and type come from Mondai, and the nearest shipped Mondai screen is read before drawing, so the result looks like this product and no other. The words come first too: every string is written and checked before the frame exists.
- Audit: "are opened" hides who does it; "this product and no other" is a small flourish; "decide" is fine but "settle" reads plainer and keeps the page clear of decision language.
- Final: Before anything goes into the file, the builder writes down who arrives, the one thing they came to do and which things on the screen belong together. For each choice the screen asks of someone, the builder opens several strong products, so a convention can be told apart from one product's habit. Those references settle what a choice offers and what it's called. Layout, spacing, colour and type come from Mondai, and the nearest shipped Mondai screen is read before drawing, so the result reads as Mondai. The words come first too: every string is written and checked before the frame exists.

## From the library

**Eyebrow**
- Draft: From the library
- Audit: plain. Kept.
- Final: From the library

**Headline**
- Draft: An agent reads the library the way a new designer would, except that it can't ask what anything is for.
- Audit: no AI tell, but it is close in wording to Structure B's "A screen" headline, and three structures have to read as three writers. Rewritten around who picks from the library.
- Final: Designers and agents pick from one library, and since an agent can't ask what a part is for, every part says so.

**Body**
- Draft: Colours are named for the job they do, and the pickers offer only those jobs, so a builder reaches for a selected state and never for a shade. Each component carries a line saying what it is for. Spacing sits on one ladder named by its value, with a guide to which step suits which job, and content is placed by column on the grid, because an agent places things by numbers and not by eye. Nothing is detached from the library, so a screen stays tied to the parts it came from. The agent still can't ask, so anything the file leaves unsaid, it fills with a guess.
- Audit: "and never for a shade" and "and not by eye" are tailing negations; "rather than" carries both more plainly. "so ... so" in the last sentence.
- Final: Colours are named for the job they do, and the pickers offer only those jobs, so a builder reaches for a selected state rather than a shade. Each component carries a line saying what it is for. Spacing sits on one ladder named by its value, with a guide to which step suits which job, and content is placed by column on the grid, because an agent places things by numbers rather than by eye. Nothing is detached from the library, so a screen stays tied to the parts it came from. The agent still can't ask, and whatever the file leaves unsaid, it fills with a guess.

## On the file

**Eyebrow**
- Draft: On the file
- Audit: plain. Kept.
- Final: On the file

**Headline**
- Draft: A frame isn't finished while the design file still shows a fault a script can find, since more arrive than one person can read closely.
- Audit: "more arrive" has no clear subject; at 138 characters it runs past three lines at 840px.
- Final: No frame is finished while the file shows a fault a script finds, since more screens arrive than one person can study closely.

**Body**
- Draft: A check runs on the real design file for what a script can measure: a colour not bound to its job, spacing off the ladder, two primary buttons on one screen. A change to a frame ends only when that check comes back clean. Each check had to catch mistakes planted on purpose before its pass counted, so a clean result means something. The screens still keep coming faster than one reviewer can study each one, which is why the check runs before anyone looks.
- Audit: "so a clean result means something" is a manufactured punchline. "keep coming faster" brings in speed, which the page must not make a point of. The three examples match Structure B's list word for word, so they are swapped for three other fault kinds from the same check.
- Final: A check runs on the real design file for what a script can measure, like a raw value where a token belongs, text with no style or a gap off the ladder. A change to a frame ends only when that check comes back clean. Each check had to catch mistakes planted on purpose before its pass counted. There are still more screens than one reviewer can study closely, which is why the check runs before anyone looks.

## Beside my screens

**Eyebrow**
- Draft: Beside my screens
- Audit: plain, and says whose screens without a byline tone. Kept.
- Final: Beside my screens

**Headline**
- Draft: Before I see a screen, a second agent sets it beside the shipped Mondai screen it should match and tries my old corrections on it.
- Audit: a sequence, a third headline shape. At 130 characters it is at the limit; "Mondai" is implied.
- Final: Before I see a screen, a second agent sets it beside the shipped screen it should match and tries my old corrections on it.

**Body**
- Draft: That agent reads the frame and never edits it. Every correction I've made before is tried again on the new screen, at its own place and anywhere the same thing appears, and a frame that doesn't look like the product next to it fails, whatever its own notes say. It fails a screen for only three things: a repeat of a past correction, a fault that would block or mislead someone, or a layout fault seen at a glance. Everything else is a note, and each real problem is fixed before the screen reaches me.
- Audit: an Oxford comma before "or a layout fault". "its own notes" is vague; the record calls it the screen's map. The list of three is the rule as written in the record, not padding.
- Final: That agent reads the frame and never edits it. Every correction I've made before is tried again on the new screen, at its own place and anywhere the same thing appears, and a frame that doesn't look like the product next to it fails, whatever its own map says. It fails a screen for only three things: a repeat of a past correction, a fault that would block or mislead someone or a layout fault seen at a glance. Everything else is a note, and each real problem is fixed before the screen reaches me.

## In review

**Eyebrow**
- Draft: In review
- Audit: plain. Kept.
- Final: In review

**Headline**
- Draft: Every screen still ends in my review, and each correction I make moves to whatever can hold it for the screens after.
- Audit: no tell found. "still" carries the standing condition into the headline.
- Final: Every screen still ends in my review, and each correction I make moves to whatever can hold it for the screens after.

**Body**
- Draft: I review in Figma, talking a screen through, selecting parts and editing them myself. A correction that must never happen again becomes a gate. One a script can decide becomes a check, proven on planted mistakes, and one that needs judgment becomes a written line for the builders. Every correction is kept and replayed, so a later change to how the work runs can't quietly undo it, and the rules agents follow change only with my approval. My eye is still the last point on the path, and the points before it are there so it lands on what they can't settle.
- Audit: "a script can decide" gives a script judgment; "test" is what it does. "lands on" is a small figure; "goes to" is plainer.
- Final: I review in Figma, talking a screen through, selecting parts and editing them myself. A correction that must never happen again becomes a gate. One a script can test becomes a check, proven on planted mistakes, and one that needs judgment becomes a written line for the builders. Every correction is kept and replayed, so a later change to how the work runs can't quietly undo it, and the rules agents follow change only with my approval. My eye is still the last point on the path, and the points before it are there so it goes to what they can't settle.

## At handoff

**Eyebrow**
- Draft: At handoff
- Audit: plain. Kept.
- Final: At handoff

**Headline**
- Draft: Screens reach developers already following the system, and the next feature, with a mobile version ahead, starts down the same path.
- Audit: 132 characters, over the limit. "a mobile version" shortens to "mobile" without losing the fact.
- Final: Screens reach developers already following the system, and the next feature, with mobile ahead, starts down the same path.

**Body**
- Draft: Before handoff, a closing audit checks every screen against its flows and against my reviews. The handoff sets marks and notes beside each screen, with a short panel to read before building. In the latest sprints the design file check had no fault of the agents' own left to pass on, where the first sprint it measured handed over hundreds. The product keeps growing one feature at a time, so the path is how Mondai's design grows with it on the resources it has.
- Audit: "hundreds" is a number at the idea level, where numbers are held back, and it sets up a before and after that reads as repair. Cut to the present fact.
- Final: Before handoff, a closing audit checks every screen against its flows and against my reviews. The handoff sets marks and notes beside each screen, with a short panel to read before building. In the latest sprints, the check on the design file found nothing of the agents' own left to pass on to developers. The product keeps growing one feature at a time, and the path is how Mondai's design grows with it on the resources it has.

## Still being built

**Eyebrow**
- Draft: Still being built
- Audit: plain, and it repeats the hero's closing words on purpose so the ending is signalled without "conclusion" language. Kept.
- Final: Still being built

**Headline**
- Draft: Given the library alone, a fresh agent still makes about as many mistakes, so for now the path holds the standard, not the library.
- Audit: the tailing "not the library" repeats the opening clause; 131 characters.
- Final: Given the library alone, a fresh agent makes about as many mistakes, so for now the whole path holds the standard.

**Body**
- Draft: The names and descriptions carry less on their own than the check, the second agent and my review around them. Some of the library's own components aren't fully wired to the system yet, and its reach past the design file, into something other tools can read, is still being built. The ways of handing a system to AI changed more than once this year and will change again, so the reasons are kept beside the rules in one place, not in any one tool's format. As AI gets better at reading a design, more of what reaches me today can be held earlier on the path, and the quality of a screen can rest less on who or what drew it.
- Audit: "will change again" states a prediction as fact; "are still changing" is what the record supports. "not in any one tool's format" is a tailing negation. The last sentence is a forward look tied to the frozen core, not a generic upbeat close, so it stays.
- Final: The names and descriptions carry less on their own than the check, the second agent and my review around them. Some of the library's own components aren't fully wired to the system yet, and its reach past the design file, into something other tools can read, is still being built. The ways of handing a system to AI changed more than once this year and are still changing, so the reasons sit beside the rules in one place rather than in any one tool's format. As AI gets better at reading a design, more of what reaches me today can be held earlier on the path, and the quality of a screen can rest less on who or what drew it.

## Fact table

Mondai paths are in `/home/user/mondai`. N numbers are rows in `reference/design-system-cs/NUMBERS.md`.

| Fact on the page | Where | Source |
| --- | --- | --- |
| Mondai has not launched | Hero | opening of `site/mondai/framework/index.html` |
| A startup, expected to have a system of its own, built with the resources it has; the time to do it, room for the work | Hero | the frozen core idea (`asks/APPROVED.md` A2); CORE-2 marks these as from his direction, with the record narrower |
| AI could now build inside a design file | Hero | CORE-2 sources: `design-system-ai/RESEARCH.md` findings 1, 3 and 4; N18 |
| Starting kit: a button, a palette, four brand images, two typefaces | Hero | `ANSWERS.md` item 4 (Heebo and IBM Plex Sans; mono added later) |
| Each feature runs from strategy and flows to Figma screens to developer handoff | One path | `.claude/skills/new-work/SKILL.md` (stage table); `DECISIONS.md` 8 Oct; N1 to N5 |
| Agents build in Figma; he reviews and edits in the same file | One path, In review | `DECISIONS.md` 8 Oct (built in Figma; he reviews in Figma, talking, selecting, editing himself) |
| A written map before building: who arrives, the primary action, what belongs together; nothing placed until it exists | Before a frame | `mondai/kit/SCREEN-BRIEF.md`, Before building (map gate) |
| Several products opened per choice; references set what an element offers, Mondai sets layout, spacing, colour and type; his nearest shipped screen read first | Before a frame | `DECISIONS.md` 8 Oct, References set what an element offers; SCREEN-BRIEF `pattern` and `his screen` lines |
| Copy written and checked before the frame; frames carry the sheet's words | Before a frame | SCREEN-BRIEF, Building (copy first) |
| Colours named for their job; pickers offer roles only | From the library | `DECISIONS.md` 17 Oct and 22 Oct; N32 |
| Components carry a line saying what they are for | From the library | N22 (105 of 106 described on 6 Nov) |
| Spacing on one ladder named by value, with a guide to steps by job | From the library | `DECISIONS.md` 12 Nov |
| Content placed by column on the grid because an agent places by numbers | From the library | `DECISIONS.md` 2 Oct, Content frames end on a column edge; SCREEN-BRIEF, Building |
| Library components only, never detached | From the library | SCREEN-BRIEF, Building |
| Designers and agents both pick from the library | From the library | `DECISIONS.md` 22 Oct ("people and agents pick from the Color roles only") |
| A check on the design file for unbound tokens, fixed text, missing text styles, off ladder spacing | On the file | N9 (what the check finds) |
| A Figma change ends only with the check clean | On the file | N9 method (the later sprints built under that rule) |
| Checks proven on planted mistakes before their pass counts | On the file, In review | N14; `ops/check-ledger.md`; `DECISIONS.md` 16 Oct |
| More work arrives than one lead can study closely | On the file | CORE-2 problem 3 (`DECISIONS.md` 8 Oct; N12) |
| A different agent critiques each frame, reads and never writes, sets it beside his shipped screen at the same zoom, tests his past corrections at their screen and wherever the same thing appears | Beside my screens | SCREEN-BRIEF, After building, before he sees it |
| It fails a screen only on a repeat, a blocking or misleading fault or a layout fault seen at a glance; the rest are notes; real problems fixed before he sees it | Beside my screens | SCREEN-BRIEF, the verdict line and its last line |
| A correction lands as a gate, a check proven on planted mistakes or a line for judgment; every correction is a replay case guarding process changes | In review | `DECISIONS.md` 16 Oct |
| Rules agents follow change only with his approval | In review | `DECISIONS.md` 20 Aug (approval gate) and 24 Sep (rules files need sign off) |
| A closing audit checks every screen against flows and his reviews | At handoff | N10 |
| Handoff marks and notes beside each screen, a panel to read before building, one type scale | At handoff | `mondai/kit/README.md` (handoff marks); `DECISIONS.md` 18 Nov |
| Screens reach handoff already following the system; latest sprints, no fault of the agents' own left by the check | At handoff | N9 (Mentor events 0 of the agents' own, Studio 0) |
| The product keeps growing, a mobile version ahead | One path, At handoff | CORE-2 (about 300 screens across five sprints; mobile transition of about 120 screens in the archive) |
| A fresh agent given the library alone makes about as many mistakes | Still being built | N17 (about 31 before, 35 after; 31 without two counts) |
| Some library components not fully wired | Still being built | N25 (as of 19 Oct) |
| Reach past the design file still being built | Still being built | CORE-2, Not verified (code names N21; the contract was a target, not found as existing) |
| The ways of handing a system to AI changed more than once this year | Still being built | CORE-2 problem 4 (`design-system-ai/RESEARCH.md`) |
| Reasons kept beside the rules in one place | Still being built | `DECISIONS.md` entry format (Why and Decided by lines); the archive opening |

Not claimed anywhere on the page, per CORE-2 "Not verified, or limited": faster drawing (N6), fewer review rounds (N12), fewer repeated comments (N13), any deadline, that anyone other than him builds with the agent setup, or N23.

## Round 2: the JUDGE-2 fixes

2 Dec 2026. The humanizer skill was loaded with the Skill tool again and run on every line changed for the four Structure C fixes in `JUDGE-2.md`: a draft, the audit ("what makes this read as AI written?" and "does it state a fact the sources do not hold?"), then the final, which is the line now in `structure-c.md`. Same voice sample as round 1. Lines the judge did not mark are unchanged. After the pass the extracted page copy was run through `reference/cs2/check-copy.mjs --fragments` (CS2COPY_PASS) and the file through `loop/check.mjs structures` (STRUCTURES OK).

### Hero

**Statement** (the map is no longer a point on the path, fix 1)
- Draft: Designed as one system that designers and AI agents follow to build Mondai's screens, from the library to handoff.
- Audit: "from the library to handoff" reads as a false range, since the library is not a stop a screen leaves. No new fact.
- Final: Designed as one system that designers and AI agents follow to build Mondai's screens, from the first frame to handoff.

**Body, paragraph two**, second sentence
- Draft: This case study follows one screen down the path the system sets, from the parts it is built from to developer handoff, and shows what the system holds at each point and where my review comes in.
- Audit: "built from to" stacks prepositions and is hard to say aloud. No new fact.
- Final: This case study follows one screen down the path the system sets, from its first frame to developer handoff, and shows what the system holds at each point and where my review comes in.

**Image**
- Draft: One Mondai screen from a recent sprint as it reached handoff, with the check result and the review comment it passed through on the way.
- Audit: the map is dropped because the page no longer shows it. Plain; no tell.
- Final: as the draft.

### One path

**Body** (fix 1 and fix 3: the list of points and the written map go)
- Draft: Each feature runs from strategy and flows to screens built in Figma, then to a handoff for developers. The system sets what happens in between. Agents build in the same file I edit in, from the same parts. The features keep arriving and each one's screens take this path, so it is drawn once here and then walked one screen at a time.
- Audit: "The system sets what happens in between." standing alone reads as a staccato beat. Joined to the next sentence it carries more. Facts as round 1 (new-work stage table, DECISIONS 8 Oct).
- Final: Each feature runs from strategy and flows to screens built in Figma, then to a handoff for developers. The system sets what happens in between, and agents build in the same file I edit in, from the same parts. The features keep arriving and each one's screens take this path, so it is drawn once here and then walked one screen at a time.

### Before a frame

Removed (fix 1). Its one kept clause, the nearest shipped Mondai screen read before drawing, now sits in "From the library". The written map, the references from other products and the copy pass are off the page.

### From the library

**Body** (fix 1 fold and fix 3)
- Draft: Colours are named for the job they do, so a builder reaches for a selected state rather than a shade. Each component carries a line saying what it is for, and spacing and placement are set in numbers, because an agent places things by numbers rather than by eye. Nothing is detached from the library, and the nearest shipped Mondai screen is read before drawing, so the result reads as Mondai. The agent still can't ask, and whatever the file leaves unsaid, it fills with a guess.
- Audit: "numbers ... numbers" in one sentence is a repeat a reader hears; "so ... so" across the first and third sentences. The ladder guide, the column rule and the pickers detail are step lists for the words stage. Facts: DECISIONS 17 and 22 Oct, N32 (roles only, so "never a shade" holds); N22; DECISIONS 12 Nov and 2 Oct; SCREEN-BRIEF (library only, his screen read first).
- Final: Colours are named for the job they do, so a builder reaches for a selected state and never a shade. Each component carries a line saying what it is for, and spacing and placement are set as values, because an agent places things by numbers rather than by eye. Nothing is detached from the library, and the nearest shipped Mondai screen is read before drawing, so the result reads as Mondai. The agent still can't ask, and whatever the file leaves unsaid, it fills with a guess.

### On the file

**Body**, first two sentences (fix 3: the kinds of fault go)
- Draft: A check runs on the real design file for what a script can measure. A change to a frame ends only when that check comes back clean.
- Audit: two short sentences with the same subject read flat; one sentence holds the rule and its consequence together. Facts N9 (what the check finds, the clean rule).
- Final: A check runs on the real design file for what a script can measure, and a change to a frame ends only when that check comes back clean.

### Beside my screens

**Headline** (fix 1 and fix 4)
- Draft: Before I see a screen, a second agent sets it beside the shipped screen it should match.
- Audit: states what the agent does each time, which reads as something that held every round; NUMBERS records close out before his review in 0 of 14 rounds. The path as the subject makes it how the work is set.
- Final: Before a screen comes to me, the path sets it beside the shipped Mondai screen it should match.

**Body**
- Draft: A second agent reads the new frame next to that screen at the same zoom, and a frame that doesn't look like the product beside it fails. That agent reads and never edits, and it fails a screen only for a few kinds of fault, leaving everything else as a note. Each real problem is fixed before the screen reaches me.
- Audit: the limits run to three clauses where the fix asks for one; "Each real problem is fixed" reads as a record of every round. "fails" twice. Facts: SCREEN-BRIEF lines 115 to 117 (beside his screen, same zoom, a frame unlike the product is a finding), line 120 (reads and never writes), lines 138 to 143 (the verdict and the fix before he sees it). No claim that it ran on any given round.
- Final: A second agent reads the new frame next to that screen at the same zoom, and a frame that doesn't look like the product beside it counts as a fault. It reads without editing and fails a screen only for a few kinds of fault. The path is set so that anything real it finds is fixed before the screen reaches me.

**Image**
- Draft: A new frame at the same zoom as the shipped Mondai screen it was set beside, with the note the second agent left on it.
- Audit: the past correction is dropped with the replay beat. Plain.
- Final: as the draft.

### In review

**Body** (fix 3: the gate, check and written line sort goes)
- Draft: I review in Figma, talking a screen through, selecting parts and editing them myself. Each correction goes to whatever can hold it for the screens after. Every correction is kept and replayed, so a later change to how the work runs can't quietly undo it, and the rules agents follow change only with my approval. My eye is still the last point on the path, and the points before it are there so it goes to what they can't settle.
- Audit: the second sentence repeats the headline word for word in idea. Cut. Facts: DECISIONS 9 Oct, 16 Oct, 20 Aug and 24 Sep.
- Final: I review in Figma, talking a screen through, selecting parts and editing them myself. Every correction is kept and replayed, so a later change to how the work runs can't quietly undo it, and the rules agents follow change only with my approval. My eye is still the last point on the path, and the points before it are there so it goes to what they can't settle.

### At handoff

**Body**, first three sentences (fix 3: the panel goes to the words stage)
- Draft: Before handoff, a closing audit checks every screen against its flows and my reviews, and the screens go to developers with marks and notes beside them. In the latest sprints, the check on the design file found nothing of the agents' own left to pass on to developers.
- Audit: "developers" twice; "a closing audit checks" is a step name. Facts N10, `mondai/kit/README.md` and DECISIONS 18 Nov, N9.
- Final: Before handoff, every screen is checked against its flows and my reviews, and it goes to developers with its marks and notes beside it. In the latest sprints, the check on the design file found nothing of the agents' own left to pass on.

### Still being built

**Body** (fix 2 and fix 3)
- Draft: When the agent test was run again, fresh agents given only the library made about as many mistakes as the first time, while screens from the latest sprints, built with the check and my review, reached handoff with none of the check's faults of their own. Some components aren't fully wired yet, and the reach past the design file is still being built. The ways of handing a system to AI keep changing, so the reasons sit beside the rules rather than in one tool's format. As AI gets better at reading a design, more of what reaches me today can be held earlier on the path, and the quality of a screen can rest less on who or what drew it.
- Audit: 123 words, past the idea level; "the agent test" repeats what the headline already set up; "as the first time", "today" and "on the path" add length and nothing else. The second agent is left out of the comparison, since its verdict was not a gate on 4 Nov (N16) and nothing measured what it holds. Facts: N17 (about 31 before, 35 after, 31 without two counts), N9 (Mentor events and Studio, none of the agents' own), N25, CORE-2 Not verified (reach past the design file), CORE-2 problem 4.
- Final: When the test was run again, fresh agents given only the library made about as many mistakes, while screens from the latest sprints, built with the check and my review, reached handoff with none of the check's faults of their own. Some components aren't fully wired yet, and the reach past the design file is still being built. The ways of handing a system to AI keep changing, so the reasons sit beside the rules and not in one tool's format. As AI gets better at reading a design, more of what reaches me can be held earlier, and a screen's quality can rest less on who or what drew it.

### Lines outside the page

The title line ("from its first frame"), the idea of the structure (the written map dropped from its list), Built from (the screen brief, the Action Hub echo and the references restraint replaced by the critic's limits) and Asks covered (A9, A14, A15, A16 and a JUDGE-2 fixes line) were changed to match the page. Audit: no tells beyond plain working prose; the counts were recounted on the file (six of seven parts carry a pressure; "Beside my screens" is the one that opens on what the path sets).

### Fact table, round 2

Rows of the round 1 table that are no longer on the page: the written map; several products opened per choice and references setting what an element offers; copy written before the frame; the critic testing his past corrections; the critic's three fail reasons by name; the gate, check and written line sort; the handoff panel. They stay valid as sources for the words stage. New or changed facts:

| Fact on the page | Where | Source |
| --- | --- | --- |
| The nearest shipped Mondai screen is read before drawing | From the library | SCREEN-BRIEF, `his screen` line |
| Spacing and placement are set as values | From the library | `DECISIONS.md` 12 Nov (ladder named by value); 2 Oct (content frames end on a column edge) |
| A second agent sets a frame beside the shipped screen at the same zoom; unlike the product is a fault | Beside my screens | SCREEN-BRIEF lines 115 to 117 |
| It reads without editing and fails a screen only for a few kinds of fault | Beside my screens | SCREEN-BRIEF line 120 and the verdict line (138 to 141) |
| The path is set so that real problems are fixed before he sees a screen | Beside my screens | SCREEN-BRIEF line 143, stated as the rule; NUMBERS What is not measured yet (close out before his review in 0 of 14 rounds), so nothing claims it held each round |
| Fresh agents given only the library made about as many mistakes when the test was run again | Still being built | N17 |
| Latest sprints' screens reached handoff with none of the check's faults of their own | Still being built, At handoff | N9 |
| The critic's verdict was not yet a gate on 4 Nov, so it is left out of the comparison | (kept off the page) | N16 |

## Round 3: lead's fact fixes from JUDGE-2-round2 (3 Dec)

Clause edits only, no redraft. Each new clause audited for AI vocabulary, puffery, binary contrast, rule of three and false ranges; the three item lists of faults are the record's own (N9), kept as facts, not rhythm. Final text is in the structure file.
