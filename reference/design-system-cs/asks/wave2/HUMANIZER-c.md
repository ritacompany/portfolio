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

## Rewrite pass, round 1

Separate voice pass on the structure C copy (3 Dec), humanizer loaded through the Skill tool. Voice sample: the framework case study final copy and the Haven final copy. Every copy line was checked for the humanizer patterns plus tense (present for what the system is, past for what happened, no shift inside a sentence), passive voice, abstract nouns, tidy antitheses and slogans, repeats across sections and whether he would say it out loud. Meaning, facts and each section's tactic (plan-c.md) are kept. 24 copy lines; 15 changed. Facts were rechecked where the wording moved: the starting kit (ANSWERS 4), the 41 element types (DECISIONS 2 Oct), the shelf's handoff notes (handoff/notes.json), the clipping rule's three planted mistakes (check-ledger, 31 Oct), the two counts left out of the agent test (N17) and the reach past the design file (CORE-2 problem 4).

### Hero

**Statement**
- Draft: Designed as one system that Mondai's designers and AI agents both build screens from, in the same Figma file.
- Audit: none. Matches his "Designed as" line.
- Final: unchanged.

**Body, paragraph 1**
- Draft: Mondai is a startup, not yet launched, that helps people from underrepresented backgrounds find their way into tech. A product like it is expected to have a design system of its own, so Mondai built one with the resources it had. There was room for the work, and AI agents could now build inside a design file. Today agents build sprint screens alongside the designers, and every screen still has to look like Mondai.
- Audit: repeated phrasing; "the same file" sat in the Statement, here and in "From the library", three times in the first screenful. "Is expected" stays passive because the frozen core names no one doing the expecting.
- Final: as draft.

**Body, paragraph 2**
- Draft: When I started, the kit was a button, a palette, four brand images and two typefaces, and I built the system from there. This case study follows one screen from a recent sprint through each stop on its way to developers, and ends on what the system still can't do on its own.
- Audit: five item list of the stops (rule of three stretched) repeated what "The screen" and the path image show; "I built the system from" read as a materials list. His own opener shape is "When I started on the MVP, the curriculum was...".
- Final: as draft.

### The screen

**Eyebrow:** The screen. Audit: none. Unchanged.

**Headline**
- Draft: The shelf, the home screen of Mondai's Studio, took the same path to developers as every other Mondai screen.
- Audit: signposting ("This page follows") straight after the hero's "This case study follows"; the screen, not the page, is now the subject.
- Final: as draft.

**Body**
- Draft: Studio is where a learner keeps the work they make in Mondai: a resume, goals, skills, tools and video entries, plus a cover letter and an elevator pitch that unlock later. The shelf is one of the 42 screens the Studio sprint handed off. It wasn't the strongest screen in its round, which makes it a fair one to follow.
- Audit: "Every Mondai screen takes the same path" was the third saying of the path; moved into the headline once. "Home screen" moved to the headline.
- Final: as draft.

### From the library

**Eyebrow:** From the library. Audit: none. Unchanged.

**Headline**
- Draft: An agent built the shelf from library parts. A rule stops agents adding components the product doesn't need.
- Audit: tense shift inside one sentence ("built ... under a rule that stops"); "under a rule" stiff. Split into a past sentence and a present one, the way Haven's two sentence headlines run.
- Final: as draft.

**Body**
- Draft: The agent worked in the same Figma file I design in. It could use library components only, and it couldn't detach them. Left alone, an agent tends to make everything a component. On one redesign, an agent marked 41 kinds of element as new components. So when an element isn't plainly one component, a rule asks five questions in order, and only two answers change the library: a state the product is missing, or a behavior that shows up on three or more screens. Every component in the library but one also says what it's for, because an agent can't ask.
- Audit: tailing fragment ("with library components only and nothing detached"); abstract "make new library work"; the reason (agents make everything a component) arrived after the rule it explains; British "behaviour" on a page for a US reader whose shipped pages spell "color".
- Final: as draft.

### On the file

**Eyebrow:** On the file. Audit: none. Unchanged.

**Headline**
- Draft: A sprint has more screens than I can study closely, so a script checks each one first. On the shelf it found no real faults.
- Audit: tense shift inside one sentence ("has ... can study ... read"); "a script" twice; the result was missing, so a skimmer got the setup and no outcome.
- Final: as draft.

**Body**
- Draft: The check looks for spacing that isn't on a token, text without a style, values off the spacing ladder and two primary buttons on one screen. A change in Figma isn't finished until the check comes back clean. Its only flags on the shelf were seven for the word Studio, which it read as a stray capital because the feature's name wasn't on its list. A new rule joins the check only once it catches mistakes planted on purpose. Ten earlier rules came out because their flags were mostly wrong; one had flagged overflow 13 times and been right once.
- Audit: grammar mismatch ("reads the frame itself:" then a list of faults); "On the shelf it found none of those" now repeats the headline; "flagged" passive participle; "The check also dropped ten rules" gave the script an act a person or process did, so the rules now "came out".
- Final: as draft.

### Beside my screens

**Eyebrow:** Beside my screens. Audit: none. Unchanged.

**Headline**
- Draft: A second agent then set the shelf beside my Action Hub and called its composition the weakest of the set.
- Audit: none. A plain past event with a verdict in it.
- Final: unchanged.

**Body**
- Draft: This agent doesn't build anything. It opens each new frame in Figma beside the shipped screen of mine it should match, at the same zoom, and reads it without changing a thing. It fails a screen only for a repeat of one of my corrections, a fault that blocks or misleads a user, or a layout problem you can see at a glance. On the shelf, the type, mono labels and card borders matched mine. The resume tile was weaker: about 145 pixels of empty space in its left half, and its lines in a box inside another box. The agent also asked for a link at the foot of every tile, so the locked ones could say how to unlock them.
- Audit: "This agent builds nothing" landed as a slogan opener; five sentences in a row opened on "It"; "boxed inside a second box" repeated the word; tense shift inside a sentence ("asked ... would say what opens them"). The three fail reasons are the record's own list, kept as fact.
- Final: as draft.

### In review

**Eyebrow:** In review. Audit: none. Unchanged.

**Headline**
- Draft: I took the links off the shelf in review, and two other corrections from that round became rules by the next day.
- Audit: "review" twice; "My review took the links off" hid him behind his review. Now an "I" sentence on his call.
- Final: as draft.

**Body**
- Draft: I review in Figma: I talk a screen through, select parts and edit some myself. The links I removed from the shelf included the one the second agent asked for. A link that opens your toolkit and one that explains what unlocks a cover letter look alike and do different things. So each card became one target that opens its item, with a line saying what the item is. No script reads for that, so calls like it stay with me. Two other corrections from the same review went into the system. Frames that clipped the edges of text, which I'd flagged before, became a rule in the check after it caught all three mistakes planted to test it. A question about grid margins became a written rule: draw every desktop screen with the sidebar open.
- Audit: string of -ing phrases ("talking ... selecting ... editing"); passive "the links had to go"; tidy echo "didn't stay with me" against "calls like that stay with me" closing the same section as a punchline; "proven on three planted mistakes" passive and abstract. The reason his eye stays last now sits next to the link call it explains, not at the end of the section.
- Final: as draft.

### At handoff

**Eyebrow:** At handoff. Audit: none. Unchanged.

**Headline**
- Draft: The shelf reached developers on 31 Oct with notes beside it and none of the faults the check looks for.
- Audit: "with ... and with" padding; "notes and marks" doubled what the body names.
- Final: as draft.

**Body**
- Draft: Before handoff, a close out checks every screen against its flows and against each ask from my review rounds, one row each. The shelf went to developers in flow order. Its notes tell them each card opens its item and a locked card says what opens it. The hover state sits on the next frame, with a mark showing it covers the whole card. All 42 of Studio's screens reached handoff clean. When the check first ran, on an earlier sprint drawn before it was part of finishing a change, it found 596 faults across 99 screens. The next feature takes the same path, and a mobile version of about 120 screens is still to come.
- Audit: tense shift inside one sentence (past "went over" with present notes); "each card is one target that opens its item" repeated "In review" word for word; "none of the faults the check on the file finds" repeated the headline; "one built before any change had to end clean" hard to say out loud; "went over" and "is ahead" vague.
- Final: as draft.

### Still being built

**Eyebrow:** Still being built. Audit: none. Unchanged.

**Headline**
- Draft: The shelf's cards came back in my last review round, and agents given only the library did no better on a second test.
- Audit: tense shift inside one sentence ("came back ... still makes"); "about as many mistakes" had no comparison point for a skimmer.
- Final: as draft.

**Body**
- Draft: Studio's fifth review round was its biggest, at 21 asks, and one of them repeated something I'd asked of the shelf's cards in round two. The system hasn't cut the number of rounds a sprint takes. Fresh agents given only the library built the same test screen in October and again in late November. They made about 31 mistakes a build the first time and 35 the second, or 31 without two kinds of mistake they didn't cause. Some library components aren't fully wired to the color roles yet. The tools for handing a design system to AI changed more than once in 2026, and a way to carry this one into tools outside Figma is still being built. Until an agent does better from the library alone, the check, the second agent and my review are what keep a screen like the shelf looking like Mondai.
- Audit: abstract noun "the system's reach past the Figma file"; "two counts they didn't cause" unclear to an outsider; British "colour". "Is still being built" stays passive: the record does not say who builds it, and CORE-2 states it in those words. The last line keeps the hero's "look like Mondai" as the page's bookend (plan-c gate A16) and the record's three item list.
- Final: as draft.

### Check

`node loop/check.mjs structures wave2/structure-c.md`: STRUCTURES OK. `node loop/check.mjs frozen`: FROZEN OK. Scanned the page for em and en dashes, double hyphens, Oxford commas and British spellings: none.

## Rewrite pass, round 2

Separate voice pass on the round 2 structure C copy (3 Dec), humanizer loaded through the Skill tool. Voice sample: the framework case study final copy and the Haven final copy (short "I" sentences on his calls, the product in the present tense, one to three sentences a paragraph). Each copy line was checked for the humanizer patterns plus tense (present for what the system is, past for what happened, no shift inside a sentence), passive voice, abstract nouns, tidy antitheses and slogans, repeats across sections and whether he would say it out loud. Meaning, facts and each section's tactic (plan-c.md) are kept. A line here is the Statement, each Eyebrow and Headline, and each Body paragraph: 29 lines, 19 changed. Facts rechecked where the wording moved: Studio and the shelf (intelligent-career-tools-1 README lines 3 to 5), the 41 element types and his approval of library work (DECISIONS, 2 Oct; the redesign is not dated there, so "that same week" is dropped), 4 of 94 on 1 Oct and 105 of 106 on 6 Nov (N22), the composition verdict (CRITIQUE-R1-A), the shelf's handoff notes (handoff/notes.json), the two counts in the 35 that were not the agents' doing (N17, a colour that moved under them and a scorer artifact, so "fault" and not "library changes"), and the reach past the file (CORE-2: a target on 2 Oct with no evidence it exists, so "no way yet" and not "still being built").

### Hero

**Statement**
- Draft: Designed as the library and the checks that let AI agents build Mondai's screens alongside its designers.
- Audit: rule of three ("the parts, rules and checks") with the vaguest word first; "library" is the named thing the page follows. Keeps his "Designed as" shape.
- Final: as draft.

**Body, paragraph 1**
- Draft: Mondai is a startup that helps people from underrepresented backgrounds find their way into tech, and it needs a design system of its own before it launches. In 2026 AI agents started building screens inside Figma, so the system had to work for them too. An agent can't ask what a part is for. It builds from what the system tells it and guesses the rest, and when it guesses wrong, the screen stops looking like Mondai.
- Audit: aphorism formula ("a guess is how a screen stops looking like Mondai"); vague "a product like it"; stiff "became able to build"; five sentences cut to four so the hero stays two paragraphs.
- Final: as draft.

**Body, paragraph 2**
- Draft: When I started, Mondai's kit was a button, a palette, four brand images and two typefaces. I built the system from there. Agents now build sprint screens from it in the same Figma file I design in. This case study follows one of those screens, the shelf in Mondai's Studio, from the library to developers, and ends on what the system can't do yet.
- Audit: none. Past for what he did, present for what agents do; matches his "When I started on the MVP" opener and his hero's closing line on what the page shows.
- Final: unchanged.

### The shelf

**Eyebrow:** The shelf. Audit: none. Unchanged.

**Headline**
- Draft: An agent built the first Studio shelf entirely from parts in my library.
- Audit: tacked on participle ("using only parts from my library").
- Final: as draft.

**Body, paragraph 1**
- Draft: Studio is where a learner keeps what they make in Mondai. The shelf is its front page, with a card for each kind of work. The agent built it in Figma from library components. It isn't allowed to detach or redraw them.
- Audit: tense shift inside one sentence ("built it ... from components it isn't allowed to detach"); "make" and "made" in one sentence.
- Final: as draft.

**Body, paragraph 2**
- Draft: At the start of October, 4 of the library's 94 components said what they were for. Now 105 of 106 do, because an agent can't ask.
- Audit: the count ran backwards (today, then where it started), so the starting point read as an afterthought; "carry a line saying what" repeated "a short line saying what" in "In review". Now in time order, and the planted "an agent can't ask" lands last.
- Final: as draft.

**Body, paragraph 3**
- Draft: The agent can't add a component on its own either. On one redesign, an agent marked 41 kinds of element as new components. The library grows for only two reasons, a state the product is missing or a behavior that shows up on three or more screens, and I approve each one.
- Audit: "That same week" pointed at a date the record does not give for the redesign; "Now" opened a sentence in two paragraphs running; British "behaviour" on a page whose voice sample spells "color".
- Final: as draft.

### The check

**Eyebrow:** The check. Audit: none. Unchanged.

**Headline**
- Draft: A script checked the shelf next. Its only flag was the word Studio, seven times.
- Audit: none. The small joke the tactic needs (cs-t03 with the pratfall), said plainly.
- Final: unchanged.

**Body, paragraph 1**
- Draft: A sprint has more screens than I can study closely, so a script reads every frame first and looks for things like spacing off the scale or two primary buttons on one screen. It found none of those on the shelf. It did flag Studio as a stray capital, because nobody had added the feature's name to its list.
- Audit: dangling "first, for things like"; "none" with nothing for it to count.
- Final: as draft.

**Body, paragraph 2**
- Draft: Before I trust a new rule, it has to catch mistakes planted on purpose. Rules that cry wolf come out. Ten have gone so far, including one that flagged overflow 13 times and was right once.
- Audit: policy voice ("A new rule has to ... and the check drops rules"); gave the script an act it does not do, cutting its own rules; "Ten have gone that way" then a separate sentence for the example.
- Final: as draft.

### Beside my screens

**Eyebrow:** Beside my screens. Audit: none. Unchanged.

**Headline**
- Draft: A second agent set the shelf beside my Action Hub and called its layout the weakest of the ten screens it read.
- Audit: overstated the record, which calls the shelf's composition the weakest, not the screen as a whole.
- Final: as draft.

**Body, paragraph 1**
- Draft: This agent doesn't build anything. It opens each new frame at the same zoom as the shipped screen of mine it should match, and writes down what doesn't hold up.
- Audit: slogan opener ("This agent builds nothing"); "at the same zoom" stranded as an aside at the end of the clause it belongs to.
- Final: as draft.

**Body, paragraph 2**
- Draft: The shelf's type, mono labels and card borders matched my Action Hub. The resume card didn't. Its left half had about 145 pixels of empty space, and its lines sat in a box inside another box. The agent also asked for a link on each locked card, so a learner could find out how to unlock it.
- Audit: none. Past throughout; the three matched parts are the record's own list; one short sentence for the turn, not a run.
- Final: unchanged.

### In review

**Eyebrow:** In review. Audit: none. Unchanged.

**Headline**
- Draft: I took every link off the shelf, including the one the second agent asked for.
- Audit: "In my review" repeated the eyebrow "In review" word for word.
- Final: as draft.

**Body, paragraph 1**
- Draft: A link that opened the learner's toolkit and a link that explained a locked card looked the same and did different things. Now each card is one target that opens its item, with a short line saying what the item is. A locked card just says what unlocks it. A script can't tell two links apart by what they do, so every screen still comes to me last.
- Audit: slogan closer ("which is why every screen still ends with me", abstract "ends with me"); one sentence carried three clauses.
- Final: as draft.

**Body, paragraph 2**
- Draft: Two other things I raised in that review changed the system the next day. I'd first flagged frames clipping the edges of text eight days before. A rule for it joined the check once it caught all three mistakes planted to test it. My question about grid margins became a standing rule: draw desktop screens with the sidebar open.
- Audit: abstract "went into the system" with no person; the clipping rule was one nested sentence with the flag buried in a clause. Split so "I" sits on what he flagged and the rule on what it caught.
- Final: as draft.

### At handoff

**Eyebrow:** At handoff. Audit: none. Unchanged.

**Headline**
- Draft: On 31 Oct the shelf and 41 other Studio screens went to developers, and the check found no faults in any of them.
- Audit: emphasis padding ("without a single fault the check could find") that is hard to say out loud.
- Final: as draft.

**Body, paragraph 1**
- Draft: Before anything goes to developers, there's a written answer for every one of the 63 asks from my five Studio reviews. The shelf's notes tell developers what each card opens and what a locked card says instead. Its hover state is on the next frame, marked to cover the whole card.
- Audit: process language ("needs a row saying what happened to it", the "one row each" readers flagged in round 1); "each card opens its item and a locked card says what opens it" repeated "In review" almost word for word.
- Final: as draft.

**Body, paragraph 2**
- Draft: When the check first ran, on 16 Oct, it went back over a sprint handed off a week earlier and found 596 faults across 99 screens. Since then, every change in Figma has to pass the check before it counts as done. Studio was the second sprint drawn that way. A mobile version of about 120 screens is still to come.
- Audit: policy statement ("a change in Figma isn't done until the check passes it"), the line readers flagged in round 1 in nearly the same words.
- Final: as draft.

### Still being built

**Eyebrow:** Still being built. Audit: none. Unchanged.

**Headline**
- Draft: An agent with only the library still doesn't build a screen well.
- Audit: none. A plain admission, inside CORE-2 (the agent test came back flat).
- Final: unchanged.

**Body, paragraph 1**
- Draft: My review rounds haven't gone down. Studio took five, and the last one, on handoff day, was the biggest, with 21 asks. In it I asked again for plain cards on the shelf.
- Audit: "haven't fallen" reads as written, not said; "the fifth, on handoff day, was the biggest at 21 asks" stacked three commas.
- Final: as draft.

**Body, paragraph 2**
- Draft: At the last count, almost a third of the colors inside the library's own components still point at raw values instead of named roles. The tools that promise to build faithfully from a design system read it from code. This one lives in Figma, and there's no way yet to carry it past the file.
- Audit: passive with no actor ("is still being built"), which also claimed work in progress the record does not show and echoed the eyebrow; one sentence chained three clauses with "and ... so"; British "colours".
- Final: as draft.

**Body, paragraph 3**
- Draft: One test gives fresh agents nothing but the library and a known screen to build. In October they made about 31 mistakes a build. In late November a new set made 35, though a few of those weren't the agents' fault. That's the number the system exists to bring down, and it hasn't moved yet.
- Audit: dangling modifier ("a new set made 35, a few of them not the agents' doing" read as a few of the agents).
- Final: as draft.

### Check

`node loop/check.mjs structures wave2/structure-c.md`: STRUCTURES OK. `node loop/check.mjs frozen`: FROZEN OK. Scanned the page for em and en dashes, double hyphens, Oxford commas and British spellings: none. The copy before this pass is kept at the session scratchpad as structure-c.before-r2.md.

## Rewrite pass, round 3

Separate voice pass on the round 3 structure C copy (3 Dec), humanizer loaded through the Skill tool. Voice sample: the framework case study final copy and the Haven final copy (short "I" sentences on his calls, the product in the present tense, one to three sentences a paragraph, reasons stated about the design). Each copy line was checked for the humanizer patterns plus tense (present for what the system is, past for what happened, no shift inside a sentence), passive voice, abstract nouns, tidy antitheses and slogans, repeats across sections and whether he would say it out loud. Meaning, facts and each section's tactic (plan-c.md) are kept. A line here is the Statement, each Eyebrow and Headline, and each Body paragraph: 31 lines, 13 changed. Two round 2 fixes had come back in the round 3 draft (the tacked on participle in the shelf headline and "In my review" repeating its eyebrow); both are fixed again. Facts rechecked where the wording moved: the critique of the shelf (CRITIQUE-R1-A lines 100 to 121: type, mono labels and card borders match; the resume tile half empty; locked tiles go nowhere), the 596 (NUMBERS N9 and N4: Journey Advisement, mentor experience, handed off 9 Oct, measured 16 Oct), the Studio zero (N9: built under the rule that a Figma change ends with the check clean) and the agent test (N17). One fact fix: the round 3 draft said the extra mistakes in the November run "came from library changes made between the runs". N17 names two counts that were not the agents' doing, a text color that moved in the library and an icon matching artifact in the scorer, so the line now names both. The before copy is kept at the session scratchpad as structure-c.before-r3.md.

### Hero

**Statement**
- Draft: Designed as a way for AI agents to build Mondai's screens from the same parts and rules its designers use.
- Audit: none. Haven's "Designed as a way for" shape with a subject and a verb; "parts and rules" is plain.
- Final: unchanged.

**Body, paragraph 1**
- Draft: Mondai is a small startup that helps people from underrepresented backgrounds find their way into tech. It hasn't launched yet, and it needs a design system of its own before it does. In 2026 AI agents started building screens inside Figma, so the system had to work for them as well as for people. An agent can't stop and ask what a part is for. It builds from what the system tells it and guesses the rest, and when it guesses wrong, the screen stops looking like Mondai.
- Audit: vague referent ("a product like this needs its own design system") that reads as a general claim about a category instead of a fact about Mondai. The rest holds: past for when agents arrived, present for how an agent behaves.
- Final: as draft.

**Body, paragraph 2**
- Draft: When I started, Mondai's kit was a button, a palette, four brand images and two typefaces. I built the system from there. Agents now build sprint screens from it, in the same Figma file I design in. This page follows one of those screens, the shelf in Mondai's Studio, from an agent's first version to the developers, and ends on what still doesn't work.
- Audit: one sentence carried "built" and "build" across a tense change ("I built the system from there, and agents now build"); split so his past act and the agents' present one each get a sentence. "From its first build" was a third "build" in two lines.
- Final: as draft.

### The shelf

**Eyebrow:** The shelf. Audit: none. Unchanged.

**Headline**
- Draft: An agent built the first Studio shelf in Figma, and every part on it came from my library.
- Audit: tacked on participle ("using only parts from my library"), the same pattern round 2 removed.
- Final: as draft.

**Body, paragraph 1**
- Draft: Studio is where a learner keeps what they make in Mondai, like their resume, their skills and the videos they record. The shelf is its front page, with a card for each.
- Audit: none. Present for the product, three real things a learner keeps, glossed for a reader who has never seen Mondai.
- Final: unchanged.

**Body, paragraph 2**
- Draft: The agent can't detach a component or redraw one, so it has to pick the right one. That only works if each component says what it's for. In early October, 4 of the library's 94 components did. By November, 105 of 106 did.
- Audit: broken causal link ("can't detach a component, so each component has to say what it's for" skipped the step between them, choosing the right part); the missing step is now its own short sentence. Dated counts stay in the past.
- Final: as draft.

**Body, paragraph 3**
- Draft: It can't add components either. On an earlier redesign, an agent marked 41 kinds of element as new components. Now an agent lists what it thinks is missing, and I say which ones join the library.
- Audit: none. "I" sits on his call; the agent's act and his are separate clauses; no policy voice.
- Final: unchanged.

### The check

**Eyebrow:** The check. Audit: none. Unchanged.

**Headline**
- Draft: A script checked the shelf next. Its only flag was the word Studio, seven times.
- Audit: none. The small joke the tactic needs, said plainly.
- Final: unchanged.

**Body, paragraph 1**
- Draft: A sprint has more screens than I can study closely, so a script reads every frame first. It looks for things it can measure, like spacing off the scale, text with no style or two primary buttons on one screen. The shelf had none of those. It did flag Studio as a stray capital, because nobody had added the feature's name to its list.
- Audit: repetition ("script" three times in four sentences, "what a script can measure" then "The script flagged"); "It did flag" carries the turn from clean result to blunder that the pratfall tactic needs.
- Final: as draft.

**Body, paragraph 2**
- Draft: That one was easy to wave off. When a rule keeps being wrong, I take it out. Ten have gone so far, including one that flagged text overflow 13 times and was right once.
- Audit: none. "I" on his call, a real count and a real rule with its hit rate (check ledger line 25); conversational opener he would say aloud.
- Final: unchanged.

### Beside my screens

**Eyebrow:** Beside my screens. Audit: none. Unchanged.

**Headline**
- Draft: A second agent set the shelf beside my Action Hub and called its layout the weakest of the ten screens it read.
- Audit: none. A verdict in the agent's own terms, inside the record (composition the weakest of the set).
- Final: unchanged.

**Body, paragraph 1**
- Draft: This agent doesn't build anything. It opens each new frame next to the screen of mine it's meant to match, at the same zoom, and writes down what doesn't hold up. For the shelf, that was my Action Hub, where learners spend most of their week.
- Audit: slogan opener ("This agent never builds anything", the cadence round 2 softened); stiff "the screen of mine it should match"; "the screen learners spend most of their week on" ended on a preposition after a long noun phrase. The gloss now matches his framework page ("Most of a user's week happens on one screen").
- Final: as draft.

**Body, paragraph 2**
- Draft: The shelf's type, mono labels and card borders matched the Action Hub. The resume card didn't hold up. Its left half had about 145 pixels of empty space, and its lines sat in a box inside another box. The agent also noticed the locked cards led nowhere and asked for a link on each, so a learner could find out how to unlock it.
- Audit: vague referent ("matched mine"); "The resume card didn't" read as "didn't match", where the record says its composition was weak, so it now pays off "what doesn't hold up" from the paragraph before. Comma moved so "so a learner could" attaches to the request.
- Final: as draft.

### In review

**Eyebrow:** In review. Audit: none. Unchanged.

**Headline**
- Draft: I took every link off the shelf, including the one the second agent asked for.
- Audit: repetition ("In my review" repeated the eyebrow "In review", the same fix as round 2).
- Final: as draft.

**Body, paragraph 1**
- Draft: Each card ended in a link. On an open card it took you to that part of Studio, and on a locked card it explained what would unlock it. The two looked the same and did different things.
- Audit: none. Past throughout; the last line is the reason, stated about the design, not a tidy antithesis with a slogan's rhythm.
- Final: unchanged.

**Body, paragraph 2**
- Draft: So now the whole card is the button. Click Skills and you're in your skills. Each card has a line saying what's inside. A locked card can't be clicked and just says what unlocks it.
- Audit: one sentence chained three clauses with "and ... and"; split into two so the open card and the locked card each get a line.
- Final: as draft.

**Body, paragraph 3**
- Draft: In the same review I pointed out frames cutting off the edges of text, which I'd flagged once before. The next day the check had a rule for it. By my last review, later that day, the agents had stopped cropping anything, photos included. So I asked for cropping back on pictures and nowhere else.
- Audit: "I also" left the time unclear against "The next day" and "later that day"; "In the same review" anchors it (review 2, 30 Oct; rule 31 Oct; review 5 later on 31 Oct). The last sentence ran the overcorrection and his fix together; split so the turn lands. "Anything at all" was emphasis padding.
- Final: as draft.

### At handoff

**Eyebrow:** At handoff. Audit: none. Unchanged.

**Headline**
- Draft: On 31 Oct the shelf went to developers with 41 other Studio screens, and the check found no problems in any of them.
- Audit: overclaim ("nothing wrong" read as nothing wrong at all, where the check only finds what a script can measure); "problems" matches the body's 596.
- Final: as draft.

**Body, paragraph 1**
- Draft: The shelf's notes tell developers what each card opens and what a locked card says instead. Its hover state sits on the next frame, marked to cover the whole card.
- Audit: none. Present for what the handoff holds; two concrete things a developer gets.
- Final: unchanged.

**Body, paragraph 2**
- Draft: The check didn't exist yet when Mondai's mentor screens went to developers in early October. When it first ran over them a week later, it found 596 problems across 99 screens, things like spacing typed in by hand and text with no style. On Studio the check ran after every change, so nothing it could find was left for developers to trip over.
- Audit: passive with the actor hidden ("Studio was drawn with the check running"); tense shift inside one sentence ("was drawn ... nothing it can find was left"). The check is now the subject, in the past throughout.
- Final: as draft.

**Body, paragraph 3**
- Draft: A mobile version of about 120 screens is still ahead.
- Audit: none. One plain line, present for what is ahead.
- Final: unchanged.

### Still being built

**Eyebrow:** Still being built. Audit: none. Unchanged.

**Headline**
- Draft: An agent with only the library still doesn't build a screen well.
- Audit: none. A plain admission, inside CORE-2 (the agent test came back flat).
- Final: unchanged.

**Body, paragraph 1**
- Draft: I test this by giving three fresh agents the library and a picture of Mondai's mentor home screen, and nothing else. In October they averaged about 31 mistakes a build. In late November three new agents averaged 35. A few of those weren't their doing: a text color changed in the library between the runs, and the scoring script misread some icons. Take those out and it's 31 again.
- Audit: passive with no actor ("library changes made between the runs"), and a fact drift: N17 names two counts not of the agents' doing, a text color that moved in the library and an icon matching artifact in the scorer, not library changes alone. The long sentence is split so the 35 stands before the caveat.
- Final: as draft.

**Body, paragraph 2**
- Draft: Some things did get better. Every agent got the date tile right this time, where before none had. Every one still missed the brightest text color.
- Audit: none. "Some things" is accurate (N17: the date tile and the mono label size both improved); one gain and one miss, both concrete.
- Final: unchanged.

**Body, paragraph 3**
- Draft: My review rounds haven't gone down either. Studio took five, and the last one, on handoff day, was the biggest, with 21 changes. In it I asked again for plain cards on the shelf.
- Audit: none. Inside CORE-2 (no fewer review rounds); ends on the shelf's cards asked for again, a thread left open rather than a send off.
- Final: unchanged.

### Check

`node loop/check.mjs structures wave2/structure-c.md`: STRUCTURES OK. `node loop/check.mjs frozen`: FROZEN OK. Scanned the page for em and en dashes, double hyphens, Oxford commas and British spellings: none on the page ("colours" appears only in the Built from and Asks covered notes, which are not page copy).
