# Plan for Structure B, round 3 (3 Dec)

Written section by section before each section's copy in `structure-b.md`. Rewritten whole each round. Round 3 answers the three cold readers who failed round 2 (`reader-pass/b-round2-run1.md` to `run3.md`). All three remembered Text/Meta and liked the flat test at the end. All three skimmed the grid body (a spec sheet of column widths with no person in it), two skimmed or flagged the component section as a rules document, and the hero lines they flagged were generic ("A product like that needs..."), coy ("Mondai built one with what it had"), circular (Studio graded by the system's own checks) or jargon ("Focus: An AI scalable design system").

## The frame (protocol section 1)

- Who reads it and what they decide: a hiring manager or design lead for a senior or lead product design role, mostly in New York, who has never seen Mondai and decides in a scan whether he can be trusted with a system a team and AI agents build from.
- The argument, which a reasonable person could dispute: a design system agents build from has to put in the file what a designer would just see (what a grey is for, where a panel ends, when something is a component), and what the file still can't teach has to be caught by a script or come to a person.
- The one thing they repeat: Text/Placeholder painted 213 layers and only 2 were placeholders, so he renamed it Text/Meta, because an agent only sees the name. Second: one redesign flagged 51 parts as library work and 44 needed none.
- The stake: an agent has nobody to ask, so whatever the file leaves out, it guesses.

## What changed from round 2, and why

- Every flagged line is rewritten or cut. The rule sentences readers marked as a rules document ("In Mondai's library, anything...", "states live on a component", "A card nobody clicks stays...", "The spacing rules set where an area starts...") are gone; each rule now arrives through a real moment from the records.
- The grid section now opens on a moment from the decision log: the mentor screen where a panel stopped short of its column and he lined it up by hand. The column widths are cut from the copy.
- The component section now opens on a counted moment from the component audit (51 marks, 44 needing no library work) with one named example, a past mentor's quote block that agents had marked as a new component.
- The hero drops the coy third person line and the circular Studio result. Its result is now plain (agents built all 42 Studio screens from the library) and the handoff count moves to Review, where it is qualified as the system's own checks. Focus becomes disciplines, the way his two shipped pages fill that field.
- Review inoculates against the reader 3 doubt (his own checks grading his own work) in one sentence.
- The last line pays off the mobile screens planted in Studio with a plain fact (every Mondai screen still comes to him), not an abstract clause.
- Tense: no sentence mixes present and past; the round 2 lines that did ("it's plain... but... I renamed", "when I started... now... do") are split.

### Hero
Reader question: what is this, whose is it, and why should I care before I scroll?
After this section they believe: Mondai needed its own design system, he built it from a thin kit so agents could build screens from it, agents built a whole feature from it and he says plainly the library alone doesn't teach them enough yet.
Tactic: cs-t17 The nut graf, with cs-t25 Steal the thunder. Paragraph one gives the situation and the stake (an agent has nobody to ask and guesses what a grey is for); paragraph two gives what he did, one plain result (agents have built whole features from it, with Studio's 42 screens saved for the next section) and the flat test before the reader can find it.
Concrete anchor: the starting kit, a button, a palette, four brand images and two typefaces (`reference/design-system-cs/ANSWERS.md:8`, item 4); Mondai hasn't launched (`site/mondai/framework/index.html:46`); about 300 screens across five features (`reference/design-system-cs/NUMBERS.md:38` to `:75`, N1 to N5, and `asks/wave1/CORE-2.md:53`); Studio's 42 screens (`NUMBERS.md:46` to `:52`, N2); agents have built whole features from it (Studio, N2); two flat agent tests, 22 Oct and 28 Nov (`NUMBERS.md:174` to `:183`, N17); AI able to build in Figma during 2026 (`CORE-2.md:56`).

### The foundation
Reader question: he says he built it himself from almost nothing, so where did the values come from?
After this section they believe: he took the values from Mondai's own screens and settled them by looking at real screens, not from a template.
Tactic: re-t37 Show the artifact, skip the adjective. No word like careful or rigorous; the audit count and the four screen previews do the work, and the spacing reason is told as what he saw on the screens (two cards at 32, bare text needing 48), not as a principle.
Concrete anchor: about 40,000 colour paints on the MVP screens sorted by job, one token per job at the shade used most, several shades for one job left for his call (`NUMBERS.md:274` to `:280`, N30); previews of four real screens, 32 where both edges are cards, 48 where one edge is bare content (`/home/user/mondai/mondai/reference/DECISIONS.md:548`, 27 Sep entry, Why line).

### Studio
Reader question: is this a showcase library, or does real work get built from it?
After this section they believe: agents build whole features from it, he reviews every round, and the product is about to grow by another 120 screens.
Tactic: cs-t18 Chekhov's rifle. The mobile version of about 120 screens is planted here and goes off in the last sentence of the page.
Concrete anchor: Studio, 42 screens in 4 active days (`NUMBERS.md:46` to `:52`, N2); what Studio is (`/home/user/mondai/intelligent-career-tools-1/README.md:3` to `:5`); built in Figma from library components (`DECISIONS.md:673`, 8 Oct); five review rounds (`NUMBERS.md:133`, N12); mobile transition of roughly 120 screens with designer sections in the Design System file (`/home/user/mondai/mondai/reference/PRODUCT_KNOWLEDGE_ARCHIVE.md:594` to `:596`).

### The grid
Reader question: what actually changes when an agent builds the screen instead of a designer?
After this section they believe: an agent doesn't see what a designer sees at a glance, so even where a panel ends has to be written into the file as something it can work out.
Tactic: re-t30 Scene, not summary, carrying cs-t02 State the warrant. The section opens on one real moment (a panel on a mentor screen that missed its column, lined up by hand) and the warrant a non designer would not write follows from it: an agent places a frame by its numbers, not by eye, so a grid the file calls a guide never gets used.
Concrete anchor: the M2.6 content frame (a mentor's reply time and student limit) aligned to a column by hand; the old wording called the grid a guide, agents read it as optional and never snapped anything to it because an agent places by numbers rather than by eye; builds now read the grid, work out the column right edges and size the frame to the nearest one (`DECISIONS.md:615` to `:621`, 2 Oct); M2.6 is the screen with the student cap and reply time (`/home/user/mondai/journey-advisement/closeout/strategy-rows.md:20` and `:34`); 12 columns (`DECISIONS.md:542`).

### Colour picker
Reader question: what does a builder actually pick from when it reaches for a colour?
After this section they believe: every colour in the picker is a role whose name has to be true, because a name is all an agent sees, and the same goes for components.
Tactic: cs-t11 Precision with its derivation, as the headline, and re-t19 Peak end rule: this is the page's peak, the one fact all three round 2 readers repeated, so it keeps its headline and loses its stiff lines.
Concrete anchor: Text/Placeholder renamed Text/Meta, 2 of 213 layers on placeholders, the rest times, dates and inactive labels; primitives cleared from every picker, about three quarters of it, no layer changing colour (`DECISIONS.md:246` to `:250`, 22 Oct; `NUMBERS.md:290` to `:296`, N32); components with a description, 4 of 94 to 105 of 106 (`NUMBERS.md:236` to `:242`, N22).

### Components
Reader question: what stops agents from filling the library with one off parts?
After this section they believe: agents over call new components, he has a line that sorts them, and only the few real ones reach him.
Tactic: cs-t33 One instance, flagged as typical, with cs-t14 Clues before the reveal. One redesign stands for the pattern (agents mark too much as new), told with its count and one named example (a quote block); the reader sees most marks were parts placed together before the line that sorts them arrives.
Concrete anchor: the redesign files carried 51 distinct marks saying the library needed work; 4 not needed, 12 an existing component as is, 28 a layout of existing parts, so 44 of 51 needed no library work; 6 missing states and 1 candidate new part went to him (`/home/user/mondai/journey-advisement/research/component-rule/E-case-audit.md:49` and `:112` to `:117`; `ANSWER.md:29` to `:39`); the quote block, a past mentor's words on a left rule, marked as a new component, a layout across 3 screens (`E-case-audit.md:94`); anything a user clicks needs hover and pressed states and lives on a component, a list row included (`DECISIONS.md:652` to `:657`, 6 Oct). The click rule is introduced as how the file reads today, not as the rule that sorted the 51 marks, so the two moments are not spliced (cs-t49).

### Checks and review
Reader question: who catches what the agents get wrong, and is there proof it works?
After this section they believe: scripts catch what a script can see, handoffs got clean on that measure, the measure is the system's own, and his own review hasn't shrunk.
Tactic: cs-t26 Inoculate against the interview question, with re-t14 The costly admission. The doubt reader 3 raised (his own checks grading his own work) is named and answered in one sentence; then the review count that didn't fall, with no recovery clause.
Concrete anchor: faults the Figma check knows, handed off: 596 on 99 screens for Journey Advisement, measured after the fact, none for Studio, built under the rule that a change ends only with the check clean (`NUMBERS.md:105` to `:110`, N9); Studio's five rounds, 8, 9, 13, 12 and 21 asks (`NUMBERS.md:133`, N12).

### What's still open
Reader question: what doesn't it do yet, and how would he know when it does?
After this section they believe: the library alone doesn't yet teach an agent to build well, he measured that and says so, and every screen still comes to him until it does.
Tactic: cs-t28 The limitations paragraph, with re-t18 Zeigarnik effect. One specific gap with its numbers and what did and didn't move, then the open condition left open; Chekhov's rifle from Studio (the 120 mobile screens) goes off in the last sentence as a plain fact.
Concrete anchor: three fresh agents each time with only the library and a saved reference: about 31 mistakes on 22 Oct, 35 on 28 Nov, 31 without two counts the agents didn't cause; date tile right 3 of 3 against 0 of 3; brightest text role missed every run (`NUMBERS.md:174` to `:183`, N17); components not fully wired to the roles (`NUMBERS.md:260` to `:266`, N25); reach past the design file not found (`asks/wave1/CORE-2.md:84`); every build at Mondai comes to him for review (`CORE-2.md:25` and `:62`, from `DECISIONS.md:673`).
