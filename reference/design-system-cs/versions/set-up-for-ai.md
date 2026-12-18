# Set up for AI to build from, round 1 (18 Dec)

The block under the approved hero. His 18 Dec yes: the problems overview is dropped (it can come back at the end if
needed), and outline sections 4 and 5 are one section that opens on its own problems from the history.

## Points

Images the points need: two. The system explaining itself (the colour picker offering jobs beside a component with its
description) and the rules around it (the screen brief beside one rule with its reason).

- **A. The problems, from the record.** On 20 Sep an agent's screens passed every check and still used buttons Mondai
  never had ("it's kind of pretending it is", `mondai/design-system-ai/STORY.md`, `cohorts/CHADWICK-SAID.md`); AI did
  not follow the rules it had, some of them written by AI ("It seems like you don't understand like simple rules, no
  matter how much access you have to these rules" and "That was 100% added by the AI", mondaihistory 2026-09-24
  messages 0000 and 0061); so he fixed its screens by hand (same, 0061). CONFIRMED.
- **B. The system explains itself.** Colours named for their job and the picker offering roles (N30, N32), components
  that say what they are for (N22: 4 of 94 on 1 Oct to 105 of 106 on 6 Nov), values with a name for code (N21: 0 of 235
  to 425 of 431). Tokens named once, not explained (his 18 Dec note). Weighed: a tokens tour, rejected 21 Nov.
  CONFIRMED: `../NUMBERS.md`.
- **C. The rules AI builds by.** One brief every building agent gets (`mondai/mondai/kit/SCREEN-BRIEF.md`), each job
  loading only its own rules with the reason beside each (`mondai/CLAUDE.md` Jobs), a rule example (dialog and popover
  buttons fill them, a default not a law, `mondai/reference/DECISIONS.md` 9 Oct), and new rules coming from his
  corrections (`mondai/CLAUDE.md` Working, Process). CONFIRMED.
- **D. Checks and his review stay for the next section.** Weighed: putting them here; the section would carry three
  problems' answers at once.

Left out: process story, colleague names, speed or days.

## Versions (round 1, as on the canvas 18 Dec)

A: problems beside the headline, then "in the system" and "around it" side by side, each over its image. B: the two problems as numbered points, then each answer as a row with its image, sides alternating. C: each problem beside the answer to it, both images at the end. Covers: A, B, C, D in all three.

Text (headline differs per version):

```json
{
 "eyebrow": "Set up for AI",
 "heads": {
  "A": "AI was building Mondai's screens from a system that couldn't tell it what anything was for.",
  "B": "AI couldn't build Mondai's screens well until the system told it what each part was for.",
  "C": "AI couldn't build well from our system, because the system didn't explain itself enough."
 },
 "problems": [
  "On one screen an agent passed every check I'd written and still used buttons Mondai has never had. It looked like the system but didn't use it.",
  "It didn't follow its rules either, and some of those rules were written by AI rather than by me."
 ],
 "sys": {
  "title": "In the system",
  "body": [
   "I set the system up to explain itself. I named colours for the job they do, and the colour picker offers the job, not the shade.",
   "Components say what they're for. 105 of 106 do now, up from 4 of 94.",
   "Tokens followed. 425 of 431 values now have a name for code."
  ],
  "img": "Image: the colour picker offering jobs such as selected, beside a component with its description."
 },
 "rules": {
  "title": "Around it",
  "body": [
   "Then I wrote down how AI should use it. Every agent that builds a Mondai screen starts from the same brief, and each kind of work loads only its own rules.",
   "Buttons in a dialog usually stretch across it, side by side. When that rule was written down without its reason, AI stopped stretching them at all, so now every rule carries its reason and its exceptions.",
   "The rules are mine, written from my own corrections."
  ],
  "img": "Image: the screen brief every building agent gets, beside one rule and its reason."
 }
}
```

Checks: copy guard pass; independent humanizer review (Sonnet) applied; two cold reader runs (`../reader-check/setup-r1/`), shared flags fixed: the "fixing by hand" line repeated the hero (cut), A's headline repeated its first line, "job" unexplained, the dialog rule example unclear, the closing line read as process. The fixed text is not rechecked.

## Round 1, humanizer pass (18 Dec)

He asked whether humanizer ran. It had run as an independent review on the first draft, but the lines rewritten after the reader check had no pass. Run now as the skill on the whole text (draft, audit, final): punchline closers, an X not Y line and three same shape headlines rewritten.

```json
{
 "eyebrow": "Set up for AI",
 "heads": {
  "A": "AI was building Mondai's screens from a system that couldn't tell it what anything was for.",
  "B": "Before AI could build a real Mondai screen, the system needed to say what each part was for.",
  "C": "Screens AI built could pass my checks and still not look like Mondai."
 },
 "problems": [
  "One agent's screens passed every check I'd written, and they still had buttons Mondai has never used. It copied how the system looked and skipped the parts underneath.",
  "It also ignored rules it had been given, and some of the rules it was working from were ones AI had written itself."
 ],
 "sys": {
  "title": "In the system",
  "body": [
   "So I set the system up to explain itself. Every colour is named for the job it does, so the colour picker shows choices like selected.",
   "105 of 106 components now say what they're for, up from 4 of 94. The tokens came along with that, and 425 of 431 values have a name for code."
  ],
  "img": "Image: the colour picker offering jobs such as selected, beside a component with its description."
 },
 "rules": {
  "title": "Around it",
  "body": [
   "Then I wrote down how AI should use it. Every agent that builds a Mondai screen starts from the same brief and loads only the rules for the kind of work it's doing.",
   "Each rule keeps its reason and its exceptions next to it. Buttons in a dialog usually stretch across it, and when that rule lost its reason, AI stopped stretching them at all.",
   "Every rule in there came out of a correction I made."
  ],
  "img": "Image: the screen brief every building agent gets, beside one rule and its reason."
 }
}
```

Headlines made three lines each (his 18 Dec note; the guard now refuses any other count), humanizer run as the skill on them:

- A: AI was building Mondai's screens from a system that couldn't tell it what anything was for, so it copied the look instead.
- B: Before AI could build a real Mondai screen, the system had to say what each part was for and how AI should use it.
- C: Screens AI built could pass every check I had and still not look like Mondai, because the system never said what each part was for.

## Round 2 (18 Dec)

His notes on round 1 (version C, his words in `.claude/harness/words/cs3.md`, 18 Dec 16:47 and 16:51), read back:

1. "Checks" is an insider word the page has not explained, so it cannot open the section. A reader who doesn't work
   with AI may not know what a check is.
2. Every line was a reversal ("did X and still Y", "instead", "X, not Y"): this, but this. It reads as AI writing.
3. Write the problems plainly, the way he would tell a friend.
4. Headlines run exactly three lines at their width (16:41).

Point A changed (the problems, from the record), said plainly and with no checks:

- **A. The problems, from the record.** AI was building our screens and got basic parts of Mondai wrong: buttons in
  shapes the product doesn't use, a sidebar and avatars it doesn't have (`mondai/cohorts/REBUILD.md` lines 82 to 85,
  `mondai/design-system-ai/STORY.md`). It didn't follow the rules it had: the dialog button rule was in the rules and
  AI dropped it, so dialog buttons never filled (`mondai/mondai/reference/DECISIONS.md` 2026-10-09, his words there).
  It added rules of its own he never wrote (mondaihistory 2026-09-24 ai design assistance struggles, message 0061).
  CONFIRMED. Weighed: opening on the 20 Sep check that passed the fake; out, because checks are not explained until
  the next section (his note 1). Weighed: repeating that he fixed screens by hand; out, the hero says it.
- B, C and D unchanged. B's line on tokens names them once. C's rule example now sits on both sides: the problem (AI
  dropped the dialog rule) and the answer (the rule says filling is the usual case, so a popover can differ).

Layouts kept from round 1 (he didn't comment on them): A two halves, B problems first, C problem beside answer.
Sub point labels renamed so a label no longer repeats its title: 01. The system, Every part says what it's for;
02. The rules, How AI should use it. B's problem labels: 01. Wrong parts, 02. Wrong rules. Covers: A, B, C, D in all three.

Text, shared by all three versions except the headline:

```json
{
 "eyebrow": "Set up for AI",
 "heads": {
  "A": "AI was building Mondai's screens, and it kept getting basic parts of the product wrong and following rules I never wrote.",
  "B": "Once AI was building our screens, two problems showed up fast: the wrong parts on the screen and rules nobody on our team had set.",
  "C": "AI was drawing buttons and sidebars Mondai doesn't have, and some of the rules it worked from were ones it had written itself."
 },
 "problems": [
  "It drew our buttons in shapes Mondai doesn't use, and it added a sidebar and avatars the product doesn't have.",
  "It also didn't follow the rules it was given. We had a rule that buttons in a dialog fill its width. AI dropped that rule, and from then on they never filled.",
  "AI had also added rules of its own to its files."
 ],
 "sys": {
  "label": "01. The system",
  "title": "Every part says what it's for",
  "body": [
   "So I set the system up to explain itself. Each colour is named for what it's used for, such as selected. Those names are the only ones the colour picker shows.",
   "105 of 106 components now have a note saying what they're for, up from 4 of 94. And 425 of 431 values have a token name that code can use."
  ],
  "img": "Image: the colour picker offering colour names such as selected, beside a component with its description."
 },
 "rules": {
  "label": "02. The rules",
  "title": "How AI should use it",
  "body": [
   "Then I wrote down how AI should use the system. Every agent that builds a Mondai screen gets the same brief and loads only the rules for the job it's doing.",
   "Each rule now comes with its reason and the cases where it doesn't apply. The dialog rule says filling is the usual case, so AI keeps it for dialogs and leaves room for a popover that needs a different layout.",
   "When I correct something, that correction becomes a rule."
  ],
  "img": "Image: the screen brief every building agent gets, beside one rule and its reason."
 }
}
```

Humanizer, run as the skill (draft, audit, final) on every line: the round 1 reversals rewritten as plain statements
("and still", "instead", "copied the look", "not by me" gone); a "like selected, and" line split; A's first headline
repeated its first line (buttons twice) and was rewritten. Copy guard: CS2COPY_PASS. Headlines at three lines (A 121
characters at 720, B 130 and C 126 at 840).

Reader check, three Sonnet runs on all three versions (`../reader-check/setup-r2/`, `result.txt`): B PASS. A FAIL on
image order (each image sat above the text it shows): fixed, images now under their text. C FAIL on three shared flags:
the headline and first problem both named buttons and sidebars (headline rewritten: "AI was building our screens and
getting Mondai wrong in basic ways, and some of the rules it worked from were ones it had written itself.", 137
characters at 840, three lines); "It also" lost its subject after the system answer (now "AI also didn't follow the
rules it was given."); both images at the end sit away from their text (kept: that is C's layout, he can rule on it).
Humanizer run again as the skill on the two changed C lines; no change. The fixed text is not rechecked. The
independent Sonnet humanizer review did not run this round: the session's agent limit held it after the three
reader runs (it counted held launches), so it is owed on his next turn.

## Round 3 (18 Dec)

His note on round 2, read back:

1. It reads reactive: things were messed up, so I fixed them. The work was proactive and should read that way.
2. The mistakes are true, but they were part of the iterative process, not what set the work off.

Point A changed. **A. The plan, then what the first tests showed.** Decided: open on the plan. He meant AI to build the
first version of our screens in Figma, with a designer finishing them (mondaihistory 2026-07-28 streamlining team work
tracking, message 0054: "claude can create those designs inside figma and then the designer just has to do touch
ups/proper implementation of the design system"; `mondai/design-system-ai/PLAN.md`, 2 Oct objective). The first
tests (20 Sep) showed what that needed: wrong button shapes, an invented sidebar and avatars, a dropped dialog rule,
rules AI added itself (sources as round 2). CONFIRMED. Weighed: problems first (round 2); out on his note 1. The record
shows the October work came after the 20 Sep tests, so no version claims the setup came before every mistake.

Versions: A plan first (plan and tests beside the headline), B what it had to say (headline names the two needs; the
plan and the first tests as numbered points), C tests shaped it (headline on the tests; each finding beside its
answer). Covers: A, B, C, D in all three. "So I set" and "Then I wrote" became "I set" and "I also wrote", and "Each
rule now comes" lost its "now", so the answers read as part of the plan.

Headlines:
- A: Once I knew AI would be building Mondai's screens, I set the system up to tell it what every part is for and how to use it.
- B: I planned for AI to build Mondai's screens from the design system, so every part had to say what it's for and every rule had to give its reason.
- C: Our first tests showed what AI does with a system that doesn't explain itself, and that shaped how I set ours up for it.

New lines (the rest as round 2):
- The idea was for AI to build the first version of our screens in Figma, so a designer would only need to finish them.
- The first tests showed what that would take. AI drew buttons in shapes Mondai doesn't use and added a sidebar and avatars the product doesn't have. (C drops its first sentence; its headline says it.)
- It also dropped our rule that buttons in a dialog fill its width, and it added rules of its own that I never wrote. (C starts it with "AI also".)
- I set the system up to explain itself. / I also wrote down how AI should use the system. / Each rule comes with its reason and the cases where it doesn't apply.

Humanizer run as the skill on every new line: B's headline and plan line both said "I planned", so the plan line
became "The idea was"; C's tests sentence repeated its headline and was cut there. Copy check pass; headlines three
lines (A 123 at 720, B 144 and C 120 at 840).

Reader check, three Sonnet runs (`../reader-check/setup-r3/result.txt`): all three failed on process story (Q3, 3 of 3):
"The first tests showed what that would take" (A, B) and C's headline on the tests. Fixed: the findings now open
"In the first tests, AI drew buttons..."; C's headline is now "I wanted a designer's time to go into finishing
screens, so the system had to be clear enough for AI to build the first version on its own." (139 at 840) and its
plan paragraph is cut, since the headline carries it; C's second finding opens "In the same tests". B's answer labels
renumbered 03 and 04 (2 of 3 flagged the repeated 01). C's images at the end kept as its layout (2 of 3).
Independent humanizer review on Sonnet (`../reader-check/setup-r3/humanizer-review.txt`): the "rules of its own that
I never wrote" tail read as a mild reversal, now "and it wrote some rules of its own"; the teaser line cut as above;
C's headline read as the most reactive, rewritten as above; proactive ranking B, A, C. Humanizer run again as the
skill on the changed lines. The fixed text is not rechecked by readers.

## Round 4 (18 Dec)

His notes on round 3, read back:

1. The opening restates what the hero now says (I planned for AI and set the system up for it), so it reads as
   filler and the step from the hero is confusing.
2. B's headline still had the two-beat ("every part had to say what it's for and every rule had to give its reason"),
   the same AI pattern coming back.

Process fix for note 2: `fixes/2026-12-18-two-beat-sentences.md` (the copy check the canvas guard runs now fails two
joined clauses built the same way; humanizer names the shape).

Points changed. A (the first tests) moves to the next section, how the system holds my standard, where the checks
are: in three reader runs the test findings read as process story (Q3), and the independent review read them as
reactive, which his note 1 of round 3 rules out. This section now shows only what he built, B and C, and opens on
something the hero has not said. D unchanged.

Versions (full text in `set-up-for-ai-r4.json`):
- A, the picker first: "Mondai's colour picker only offers names like selected, so people and AI pick a colour by what it does on the screen." Counts beside it, then the rules beside the brief image.
- B, the brief first: "Every agent that builds a Mondai screen starts from one brief, which points it to the rules for the job it's doing." Rules row, then the system row.
- C, the count first: "Almost every component in Mondai's design library now carries a note saying what it's for: 105 of 106, up from 4 of 94." System and rules side by side.

Rules lines: "Each rule lists its reason and its exceptions. The dialog rule, for one, says buttons usually fill the
dialog, which leaves a popover free to use its own layout." "Each correction I make becomes a new rule."

Checks: humanizer as the skill on every line; copy check (with the two-beat check) pass; headlines three lines. First
reader check on a draft that still had the tests: all three failed (process story, test lines out of place); the
independent Sonnet humanizer review flagged two-beat lines and the tests as reactive (`../reader-check/setup-r4/`).
After the changes above, a second reader check, three runs: A, B and C all PASS (`../reader-check/setup-r4b/result.txt`).

## Round 5 (18 Dec, written by the parent session on his direction)

His note: this is setup, not the meat; one short section, said plainly: first things first, he worked with Claude to
tokenize the system and define roles, then briefly what that work defined. Tactics: case t31 (scene for minutes,
summary for months: summary here, the scenes come later) and tact t39 (name the actual thing: Claude, tokens,
roles). Authorship per `../ANSWERS.md` item 17. Facts: N21 (425 of 431), N22 (105 of 106), N32 (roles in the picker).
The rules AI builds by move to the next section with the checks.

Eyebrow: Setting it up
Headline: First things first, AI needed a system it could read, so I worked with Claude to tokenize ours and give every colour a role.
Body: We named each colour for the job it does on a screen. The colour picker now offers those names, like selected, so whoever picks a colour picks it by what it's for. Almost every value now has a token name code can use, 425 of 431. Components got the same care: 105 of 106 carry a short note on what they're for.
Image: Image: the colour picker offering role names such as selected, with their token names beside them.

A: text beside the image. B: headline, two small sub points, image under. C: headline and body side by side, image
wide under. Checks: humanizer as the skill on every line in the publishing turn; copy check pass (reversal and
two-beat checks included); headlines three lines (guard). Reader check not run on this round yet.

## Round 6 (18 Dec)

His note: not just colour; say the token system had to be set up properly before anything else, what we took from other systems and why, then the kinds of tokens briefly as cards. Sources: `mondai/design-system-plan/research/R4-patterns-ten-systems-2026-09-25.md` (ten systems), `mondai/mondai/reference/DECISIONS.md` 17 Oct (one name, one value, one job; Primer, Atlassian and Polaris; 76 roles; radius XS to 2XL; layout grid) and 22 Oct (leaner systems would recolour his screens), N21, N24.

```json
{
 "eyebrow": "Setting it up",
 "head": "Before AI could build anything for Mondai, our tokens had to be set up properly, and I worked with Claude to get there.",
 "p1": "First I looked at how ten mature design systems structure their tokens, Primer, Atlassian and Polaris among them. They name a token by what it paints, then its job and its state. Each name stands for one value, and I used that rule for ours.",
 "p2": "The leaner systems I looked at would have recoloured Mondai's screens, so the values I'd designed stayed as they were. Today 425 of 431 values have a token name code can use.",
 "cards": [
  {
   "label": "Colour",
   "title": "Roles by job",
   "body": "76 roles named for what they paint, like text, icons, actions and progress, each with its states."
  },
  {
   "label": "Type",
   "title": "Sizes from tokens",
   "body": "Each of the 19 text styles takes its size from a token."
  },
  {
   "label": "Space",
   "title": "Spacing and radius",
   "body": "The spacing steps I set, and corner radius named by size, XS up to 2XL."
  },
  {
   "label": "Layout",
   "title": "Grid values",
   "body": "The gap between related items follows the grid on every screen size."
  }
 ]
}
```

A: intro, then four cards in a row. B: intro left, cards 2 by 2 right. C: intro left, token types as rows right. Checks: humanizer as the skill this turn; copy check pass; headlines three lines (guard). Reader check not run yet.

## Round 7 (18 Dec)

His notes on round 6: the three were one draft in three layouts; the research read as if he started with no knowledge (junior); keep the opening and the concept. Three different takes: A the structure he chose, B the names and why they matter to AI (real token names, `mondai/mondai/reference/DECISIONS.md` 17 and 22 Oct), C what he took from mature systems beside what he kept (22 Oct: leaner systems would recolour his screens). The canvas guard now refuses versions that share more than 70% of their words (check 6).

```json
{
 "eyebrow": "Setting it up",
 "A": {
  "head": "Before AI could build for Mondai, our tokens had to be set up properly, so I gave them the structure mature systems share.",
  "body": [
   "Working with Claude, I compared how ten mature systems name their tokens and chose the model Primer, Atlassian and Polaris use. A name says what the token paints, then its job and its state. Each name stands for one value.",
   "Today 425 of 431 values have a token name code can use."
  ],
  "cards": [
   [
    "Colour",
    "Roles by job",
    "76 roles named for what they paint, each with its states."
   ],
   [
    "Type",
    "Sizes from tokens",
    "All 19 text styles take their size from a token."
   ],
   [
    "Space",
    "Steps and radius",
    "The spacing steps I set, and corner radius named by size."
   ],
   [
    "Layout",
    "Grid values",
    "Gaps between related items follow the grid on every screen."
   ]
  ]
 },
 "B": {
  "head": "AI picks a token by its name, so I set up every name in Mondai's system to say what the token paints and the job it does.",
  "body": [
   "The colour picker shows only these roles, to people and AI alike. Working with Claude, we renamed the ones that didn't match their job. Text/Heading painted titles and nav labels, so it became Text/Title."
  ],
  "cards": [
   [
    "Text",
    "Text/Title",
    "Titles and nav labels."
   ],
   [
    "Text",
    "Text/Meta",
    "Times, dates and other small detail."
   ],
   [
    "Border",
    "Border/Selected",
    "The outline on anything selected."
   ],
   [
    "Radius",
    "Radius/M",
    "Corner radius, named by its size."
   ]
  ]
 },
 "C": {
  "head": "Mondai's tokens use the structure that mature design systems share, while every value inside them is one I designed for Mondai.",
  "intro": "Working with Claude, I compared ten mature systems and set ours up from the parts that fit Mondai.",
  "took": [
   "What I took",
   "The naming model Primer, Atlassian and Polaris share. A token's name says what it paints, then its job and its state. The colour picker offers roles only."
  ],
  "kept": [
   "What I kept",
   "The palette, spacing steps and type sizes I had designed. Leaner systems like Radix, Material 3 and shadcn would have recoloured Mondai's screens."
  ]
 }
}
```

Checks: humanizer as the skill this turn; copy check pass; guard pass (three lines, sameness). Reader check not run yet.

## Round 8 (18 Dec)

His notes on round 7: we did much more than four kinds of token; no specific numbers; no explaining what a token is (junior); say every existing component was updated to the tokens, with AI; headlines read melodic, like a novel, not a case study; B unclear; C leaned on other systems, which he had said not to emphasise; two headlines reused the same wording. Start from A, three new versions on it. Scope from `mondai/design-system-plan/token-cleanup/STATE-2026-11-11.md` (collections Color, Size, Layout with desktop, tablet and mobile modes, Typography, Content; primitives kept out of the pickers) and the MVP re-link (`mondai/design-system-plan/CHATS.md`).

```json
{
 "eyebrow": "Setting it up",
 "A": {
  "head": "Mondai's token system covers colour, size, layout, type and shared content, and every component in the library now uses it.",
  "body": [
   "Claude and I set it up together, using the structure the most established design systems have in common as our starting point. Then we updated every existing component to use the new tokens."
  ],
  "cards": [
   [
    "Colour",
    "Roles for what each colour paints. The raw palette stays out of the pickers."
   ],
   [
    "Size",
    "Spacing, padding, radius and border widths on one scale."
   ],
   [
    "Layout",
    "Grids and margins that switch between desktop, tablet and mobile."
   ],
   [
    "Type",
    "Text styles that take their sizes from the system."
   ],
   [
    "Content",
    "Shared content such as calendar times and weekdays."
   ],
   [
    "Components",
    "Every existing component updated to the new tokens."
   ]
  ]
 },
 "B": {
  "head": "Setting up the tokens properly came first, because AI builds with whatever values the system puts in front of it.",
  "body": [
   "I set the pickers up to offer roles, kept the raw palette out of reach and moved every existing component onto the new tokens. Claude did much of the moving while I set the structure and checked the result."
  ],
  "cards": [
   [
    "In the pickers",
    "Only roles show up, so whoever picks a colour picks it by its job."
   ],
   [
    "Across screen sizes",
    "Layout values switch between desktop, tablet and mobile by themselves."
   ],
   [
    "In every component",
    "Each existing component points at the tokens it should use."
   ]
  ]
 },
 "C": {
  "head": "Claude and I rebuilt the token system across the whole library, then moved every component Mondai already had onto it.",
  "body": [
   "The structure follows what the most established design systems share. The values are the ones I designed, so Mondai still looks like Mondai."
  ],
  "lists": [
   [
    "What's tokenized",
    [
     "Colour roles",
     "Spacing, padding, radius and borders",
     "Layout for each screen size",
     "Type sizes",
     "Shared content like calendar times"
    ]
   ],
   [
    "What changed in the library",
    [
     "Every component updated to the new tokens",
     "The raw palette out of the pickers",
     "Names that say what each token is for"
    ]
   ]
  ]
 }
}
```

Checks: humanizer as the skill this turn; copy check pass; guard pass. Reader check not run yet.


## Approved (18 Dec): round 8 C, with his changes

Headline framed as the first thing he had to do, polish in place of rebuild; the values line cut; body made heavier. In the Master under the hero; he will adjust the layout.

- Eyebrow: Setting it up
- Head: The first thing I had to do was polish the token system, and I used Claude to do it across the whole library.
- Body: I based the structure on what the most established design systems have in common, then fitted Mondai's existing colours, spacing and type into it. Claude moved every component in the library onto the new tokens while I set the structure and reviewed the result.
- Body: The pickers now offer only tokens named for their job, so anyone building a screen, person or AI, chooses from the same set.
- List, What's tokenized: Colour roles; Spacing, padding, radius and borders; Layout for each screen size; Type sizes; Shared content like calendar times
- List, What changed in the library: Every component updated to the new tokens; The raw palette out of the pickers; Names that say what each token is for

Checks: humanizer as the skill this turn; copy check pass; guard pass. Reader check not run.
