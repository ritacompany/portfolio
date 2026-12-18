# How the Marques page organizes concepts, and what CS3 takes from it

Read on 18 Dec 2026 from nayaramarques.com/design-system in Playwright at 1440 and 390 wide: the DOM, computed styles,
the inline SVG of her three chapter figures and the scripts that play them. Her text and images are not copied here;
chapter names are paraphrased the way `../../synthesis/REFERENCES.md` already does. Screenshots are on the private
review page only. The control list for the editor is `CONTROLS.md` and `controls.json` in this folder. This is
analysis for the editor and the outline, not case study copy.

Statements are marked where it matters: measured (read from the page), estimate (read off her raster picture),
inferred (my reading). The full split is at the end.

## The short answer

Her page is organized around one picture. A five step flow sits right under the opening, and chapters 2 to 6 are
those five steps in order, under the same names: the step names in the diagram's data are her chapter titles word for
word (measured). Everything before the steps explains why the flow exists; everything after it tests it, scales it
and limits it. Three signals keep the reader placed: a sticky contents rail, a step bar under every animated picture
and chapter numbers. CS3's approved order is a chain of the same kind (a system, made readable, held to a standard,
at work), so the model fits CS3's middle sections closely. It does not fit her phone layout, her exhibit types or her
look, and CS3 should not copy those.

## The organization model

### 1. The opening: answer, role card, map

Measured, top to bottom:

- **Meta line.** Project, field and year on one muted line, 14/22.
- **Title.** Serif display, 56/60 (40/44 on phone), centred in a 745 wide column.
- **Lead.** Two sentences: the gap in the world, then what the framework adds. 14/22 body.
- **Role card.** A slot toned panel (#efebe4, radius 4) in a two column grid. Row one: her role, and who the work is
  for. Row two, full width: what she did, as seven chips on the page tone. Row three, two halves: the public kit and
  where it was featured. Every field label is the small caps label (10/14, weight 600, tracking 0.14em, muted).
- **The overview diagram.** Full content width, 1040. Five step columns, each card 124 wide with a 60 gap. Step 1
  is three stacked parts that fan into step 2; step 5 forks into two outcomes. The good outcome is the only filled
  card (ink with darker bars); the human decision carries a person badge on its corner. Under it, the step bar names
  each step as it arrives. It plays once, when 35% of it is in view.

What it does (inferred): the reader knows the scale, the readers of the system and the whole mechanism before the
first chapter starts. The map is a second contents list, drawn.

### 2. The body: rail and column

Measured: a grid of a 336 rail and a 688 column with a 16 gap, inside a 1040 content width and 24 gutters. The
contents rail is sticky 96 from the top, headed by a caps label, with eleven entries of a tabular number and a
title, 14/22 muted. The chapter whose top has passed 40% of the window turns ink and medium weight.

Below 1000 wide the rail is gone. Once the opening scrolls away, an index bar slides down under the header: the
contents label, the chapter number over the total, the current title and a 1px ink line along its bottom edge that
fills with reading progress across all chapters. Under a mouse it opens into the full list.

### 3. The chapter arc

Measured order, paraphrased:

| Chapter | Job in the arc | Place in the overview | Exhibits | Words |
|---|---|---|---|---|
| 01 the scenario | why the flow exists: the world changed and nothing in a library says which part fits | before the map | none | 102 |
| 02 tokens, components and templates | the parts | step 1 | 2 code excerpts | 445 |
| 03 contracts and rules | what each part is for | step 2 | 1 code excerpt | 219 |
| 04 the AI builds | what the AI reads | step 3 | 1 table, 1 dated update panel, 2 code excerpts | 691 |
| 05 checks | what catches a wrong build | step 4 | 2 code excerpts, 1 animated figure | 342 |
| 06 ships and triage | what happens after | step 5 | 2 animated figures, 1 table | 645 |
| 07 the test | proof, placed after the mechanism | after the map | 1 table | 208 |
| 08 large teams | scale, labelled a plan she has not run | after the map | 2 tables | 351 |
| 09 what she learned | three short claims | after the map | none | 151 |
| 10 what it does not cover | limits | after the map | none | 47 |
| 11 where she applied it | reuse | after the map | none | 155 |

Then a next case card on the rail and column grid. About 3,360 words in all (measured by counting each chapter).

Two things to see (inferred from those counts): the five step chapters carry 2,342 of the words, about 70%, so the
map is the page; and the animated figures appear only in steps 4 and 5, where something happens over time. Steps 1
to 3 are things, so they are shown as excerpts and a table.

### 4. How a concept is introduced

The repeating unit, measured from the DOM of chapters 2 to 6:

1. A number label (13/20, caps, muted) and a serif title (32/38), 8 apart. The title is the plain name of the part,
   the same words as its step in the overview.
2. Sub concepts under serif subtitles (22/28). A chapter holds 2 to 5 of them; a subtitle is a name, never a claim.
3. One or two paragraphs (14/22, column max 688) say what the part does and why.
4. The artifact itself: a code excerpt, a table or an animated figure, each on the slot tone with radius 4.
5. One paragraph that reads the artifact.

None of her three figures has a figcaption (measured). The caption job is done by the step bar: each step of a
figure has one sentence that says what happens in it, shown under the picture as it plays.

### 5. How text and visuals pair

Measured: every exhibit sits in the same 688 column as the text, never beside it. Only the overview runs the full
1040. A figure is a slot panel with 48 padding (24 on phone) around a 592 wide drawing, 32 above it and 48 below,
with the step bar 8 under the panel.

Inferred: the pairing is sequential, text then picture then text. A picture never stands in for an argument; the
paragraph before it says what to look for and the step sentences say what is happening.

### 6. What repeats chapter to chapter

- The number and title head, then subtitles.
- The slot tone behind every exhibit: role card, code excerpts and figures. Tables sit on the page tone with
  hairlines.
- One label voice: the small caps label is used in the role card, the table headers and every diagram label
  (diagram labels are 10px, weight 600, tracking 1.4px, the same 0.14em).
- The same drawing kit in every figure: white cards with an ink outline and radius 4, grey placeholder bars instead
  of real content, an icon in the top left corner, orthogonal connectors, caps labels.
- Steps that wait at 25% and arrive at full strength, so the whole picture is visible as a ghost from the start.

### 7. How she signals position and progress

Five signals, all measured:

1. The contents rail marks the chapter being read.
2. On phone, the index bar shows the chapter number over the total and a progress line.
3. Every chapter starts with its two digit number.
4. Every animated picture has a step bar: a 2px track, an ink fill that runs through each step, evenly spaced ticks
   (her script states the ticks show order, not time) and the step number over the total with the step sentence.
5. The overview's step names are the chapter names, so reaching chapter 4 is also reaching step 3 of the map.

### 8. Smaller devices

- A dated update panel: hatched slot background, 1px ink border, radius 2, an icon, a dated caps label and a link.
  It records a change made after publishing without rewriting the chapter.
- Decision tables: a job, the part to use, the part to use instead. Headers in the small caps label, rows divided by
  hairlines.

## Measured visual system

All values from computed styles or the page SVG unless marked estimate.

**Grid.** Content 1040, page max 1088 with 24 gutters. Body grid: rail 336, gap 16, column 688. Opening column 745.
Phone: one column, 342 wide on a 390 screen.

**Spacing scale.** 4, 8, 16, 24, 32, 48, 64, 96. Opening padding 96 top and 64 bottom. Chapters 48 apart. Inside a
chapter 16 between blocks, 8 between number and title. Figure 32 above, 48 below. Overview 64 below.

**Type.** Two families: EB Garamond 400 for display, titles and subtitles; Instrument Sans for everything else.

| Role | Size and line | Weight | Tracking | Colour |
|---|---|---|---|---|
| Display | 56/60, phone 40/44 | 400 | minus 0.01em | #111111 |
| Chapter title | 32/38, phone 28/34 | 400 | minus 0.005em | #111111 |
| Subtitle | 22/28 | 400 | minus 0.005em | #111111 |
| Body and lead | 14/22 | 400 | 0 | #3d3d3d |
| Small: tables, step bar | 13/20 | 400 | 0 | #3d3d3d or #111111 |
| Label: chapter number, contents | 13/20 caps | 500 | 0.06em | #696969 |
| Small caps label: role card, table head | 10/14 caps | 600 | 0.14em | #696969 |
| Diagram label | 10 caps | 600 | 1.4px | #111111, #6b6b6b, #9a958c |
| Diagram chip | 8 caps | 600 | 1.1px | #ffffff on #111111 |
| Code | 13/20 mono | 400 | 0 | #111111 on slot |

**Colour.** Page #faf8f4, slot #efebe4, line #e2ded6, ink #111111, text #3d3d3d, muted #696969, white #ffffff. The
diagrams add #6b6b6b and #9a958c for secondary and tertiary labels and #b9b4ab for a dashed part that is not yet
right. Her red #ca0606 never appears in a diagram. The diagrams are monochrome: emphasis is a filled ink card, never a
hue.

**Lines.** Diagram outlines 1px ink. Connectors 1px in the overview, 1.5 in the figures. Icons 1.5 with round caps
and joins. Grey connectors at 28% strength. Dashes 4 and 4. Hairlines 1px #e2ded6. Step bar track 2px.

**Corner radii.** 4 on panels, cards and the role card; 2 on the update panel and the diagram chip; 3 on an inner
pill.

**Diagram vocabulary.**

- Card: white, 1px ink outline, radius 4, icon top left, two to five grey placeholder bars 4 to 6 tall.
- Emphasis card: filled ink with darker grey bars. One per diagram, the outcome that matters.
- Ghost card: dashed #b9b4ab outline, for the part that is wrong or not yet in the system.
- Person badge: a circle of radius 11, white with an ink outline and a person glyph, on a card's top right corner,
  wherever a person decides.
- Flag chip: a small filled ink tag with white caps, under the card it flags.
- Connectors: orthogonal elbows only, no curves. The overview has no arrowheads; a timeline line ends in an open
  chevron.
- Dots: radius 2.5 to 4, as events on a timeline and as travellers along a connector while a step passes.
- Labels: caps, under or inside the card, with an optional second line in a lighter grey or, in the overview, one
  sentence case line in muted.

**How it is built.** The overview is a raster picture from her design file with its connectors traced as SVG over
it; the script slices the picture per step and paints out the baked lines so they can draw (measured). The chapter
figures are inline SVG played with the Web Animations API (measured). Inferred: CS3 should build every concept as
SVG, like her chapter figures, so the editor can change any value and the drawing stays sharp.

## The reusable pattern for CS3

One concept, four places it lives:

| Layer | What it is | Her rule (measured) | CS3 rule (recommended) |
|---|---|---|---|
| Concept | a part of the system, named plainly | the chapter title and the step name are the same words | one name per part, used in the map, the rail and the section |
| Place in the overview | one step of the one map | five steps; step 1 fans in, step 5 forks | four or five steps, see the mapping below |
| Chapter | the section that explains that step | number, title, 2 to 5 subtitles, paragraphs, artifact | the same anatomy; subtitles name the sub parts |
| Visual | the picture of that step | a still excerpt for a thing, an animated figure for a process | the same split: a capture of the design file for a thing, an animated figure for a path |

A concept record the editor can hold (also in `controls.json` as `conceptTemplate`): name, one line purpose, overview
step number, section, sub parts, visual kind (overview, figure or still), steps with one sentence each, the step a
person decides if any, and the one emphasis outcome.

## How CS3 maps onto it

Order as of 18 Dec (`../../asks/APPROVED.md` A4): hero; the system I designed; setting it up for AI to build from;
how it holds my standard; the system at work; what's still open; next case study.

| CS3 section | Marques equivalent | Place in a CS3 overview | Visual kind |
|---|---|---|---|
| Hero | title, lead and role card | none; Chadwick's 15 Dec rule is no visuals in the introduction | a text role card would keep that rule (inferred) |
| The system I designed | her step 1 is the nearest part | step 1: the system as designed | still: one spread with a rule per caption, per the outline |
| Setting it up for AI to build from | steps 1 and 2: tokens and contracts | step 2: names for the job, what each component is for, names for code | still, or a short figure of a value picked by its job |
| How it holds my standard | steps 3 and 4: the AI builds, checks | steps 3 and 4: the brief and rules, then checks on the design file and Chadwick's review, the person badge on review | animated figure: the path a screen takes, a failed check fixed |
| The system at work | step 5 and chapter 7, the test | step 5: the screen reaches developers, corrections go back in as checks and rules | figure or still: the check result beside the handed over screens |
| What's still open | chapter 10, what this case does not cover | after the map | none, or the map again with the open parts shown as ghosts (inferred) |
| Next case study | the next case card | none | card |

Recommendation for where the overview sits: at the top of "setting it up", not under the hero. Reason: Chadwick's 15 Dec
rule keeps visuals out of the introduction, and their 18 Dec move puts the system they designed first, as design, with
nothing about AI yet. The map is the AI half of the story, so it opens that half, with step 1 pointing back to the
system the reader has just seen. What would change it: their wanting the map as the page's first picture, which moves
it directly under the hero, where hers is.

## What fits

- One map with the sections as its steps. CS3's middle four sections already form a chain of the same kind, from a
  designed system to a screen that reaches developers.
- The tactics the outline already names. The map is "announce the count" drawn (the harness named as one thing with
  its parts counted) and "Chekhov's rifle" made visible (each step shown early pays off in its own section). Inferred
  from `docs/about-source/case_study_tactics.html` entries t39 and t18 and the outline in `../../asks/wave4/OUTLINE.md`.
- Plain part names as section titles, with the argument in the paragraphs and the step sentences. This matches the
  heading finding in `../../synthesis/REFERENCES.md`.
- The person badge. CS3's harness ends in Chadwick's review, so the badge marks the one human step, as hers marks triage.
- Evidence placed after the mechanism. Her test sits after the five steps; CS3's results sit in "the system at work",
  after the harness.
- Ending on limits. "What's still open" does the job of her chapter 10, at more length.
- Step sentences as captions. CS3's captions are meant to be rules or findings; a step bar sentence can be one.
- Ghost states. A part that is not yet right (a value with no job, a check not yet proven) can wait dashed, then
  arrive, as her hand built part does.

## What does not fit

- **Her phone layout.** Her figures scale down instead of reflowing: on a 390 screen the 592 drawings render 294
  wide, so 10px labels show at about 5px, and the overview renders at 342 of 1040, about a third (measured). CS3
  needs a stacked phone version of each concept; the editor has a control for it.
- **Her exhibits for steps 1 to 3.** She shows code excerpts because her system lives in a repository. CS3's system
  lives in a design file, so its stills are captures of the file: a colour picker offering a job, a component's
  description, a variable's code name. The slot panel carries over; the code block does not.
- **"The system I designed" as a step.** The outline wants that section to be design first, one spread with a rule
  in each caption. Her page has no spread; the nearest model in the reference set is Musterhall's plates. The
  section can be step 1 of the map in name only, with its own visual.
- **Chapter count.** Eleven chapters fill her rail; CS3 has six sections and a next card. A six item rail works
  (inferred), but her chapters on large teams, lessons and reuse have no CS3 equivalent and should not be added: the
  outline is approved.
- **Her look.** Garamond, Instrument Sans and the warm paper palette are hers. CS3's concept visuals should use the type
  and colour of Chadwick's own portfolio; her values are the editor's starting reference, not the target.
- **The fan in at step 1.** Her step 1 is three parts. CS3's step 1 is one designed system; a fan in would fit only
  if the map showed colour, type, grid and components as separate inputs, which adds detail the outline does not ask
  for there.

## Measured and inferred

**Measured** (from the DOM, computed styles, page SVG or page scripts on 18 Dec): the section order, chapter count,
exhibit counts and word counts; that the overview's step names equal chapters 2 to 6; the grid, spacing, type,
colour, line, radius and diagram values above; the rail and index bar behaviour and their trigger lines; the step
bar's form; that figures have no captions; the phone scaling of the drawings; the overview being a sliced raster with
traced connectors; every motion value in `CONTROLS.md` marked measured.

**Estimate** (read off the 2x raster overview, not code): card heights, the gap between stacked cards, the label gap
and the overview's sentence size.

**Inferred** (my reading): what each part does for a reader; that the map is the page; the CS3 mapping and the
recommendation on where the overview sits; the tactic links; that a six item rail works; that SVG suits CS3 better
than her raster approach; that a stacked phone version is needed.
