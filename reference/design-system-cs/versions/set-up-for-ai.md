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
