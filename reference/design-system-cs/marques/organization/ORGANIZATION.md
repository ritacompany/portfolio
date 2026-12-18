# How the Marques pictures tell a story, and the visual language CS3 builds from it

Read on 18 Dec 2026 from nayaramarques.com/design-system in Playwright at 1440 and 390 wide: the DOM, computed styles,
the inline SVG of her three chapter figures and the scripts that play them. Her text and images are not copied here.
Screenshots are on the private review page only. The editor's controls are in `CONTROLS.md` and `controls.json`.

Marks: measured (read from her page or its scripts), inferred (my reading of what it does for a reader), proposal (a
way CS3 goes further than she does).

## How to read this

Her page is a reference for a visual language, not for a case study shape. Her concepts, her order and her story are
hers. CS3 has its own story and its own approved outline, and nothing here changes either. What this file takes from
her page is how a picture tells a short story: what it shows first, what moves, how long it holds, what it makes
heavy and light, and how words and picture split the telling. Each device is written so it works for any concept,
not only hers, and each ends with how CS3 can build on it.

An earlier version of this file mapped CS3's sections onto her chapters. That was the wrong reading of the reference
and has been removed.

## Her visual language in one paragraph

Flat, front on technical drawings in one ink and four greys, on a pale panel. Real content is replaced by grey bars,
so the eye reads structure and change, never detail. Each picture is a story of 5 to 8 beats; the whole picture is
visible faintly from the first frame, and each beat brings one part to full strength with one sentence underneath.
Something always moves between places (a line drawing, a dot travelling, a line sweeping), so the reader sees cause
before effect. Weight is earned: grey for structure, ink for what is active, one filled ink shape for the outcome that
matters. At the end the picture holds still, then replays. (Measured, with the reading inferred.)

## The storytelling devices

Each device: what she does (measured), what it does for the reader (inferred), how CS3 builds on it (proposal).

### 1. Show the destination faintly, then light the path

- **She:** every step not yet reached sits at 25% strength from the first frame; table rows wait at 35%. Each beat
  lifts one part to full.
- **Reader:** never lost. They see the whole shape at once and watch it fill in, so the motion reads as explanation,
  not as a reveal.
- **CS3:** keep it as the default start for any picture about a process. Go further by letting the faint state be
  the "before" of Chadwick's own work: the parts as they were sit faint, the parts as designed arrive.

### 2. Open on the wrong version, then correct it

- **She:** in her check picture, a dashed grey part sits where a system part should be. A filled ink chip drops 3px
  under it to name the problem. Later the dashed part fades out as the solid part fades in, in the same spot.
- **Reader:** a conflict and its resolution in about ten seconds, without a word of prose. The swap in place makes
  the difference impossible to miss.
- **CS3:** the strongest device for any before and after that happens in one place: a part as it was, then as
  designed, in the same spot, with the chip naming what changed.

### 3. Make reading visible

- **She:** a 1px ink line with a faint 5% band sweeps 278 of the picture's 332px, top to bottom, over about 4 s,
  fading in and out at the ends.
- **Reader:** a machine reading a screen becomes something you can watch, without drawing a robot or a cursor.
- **CS3:** any check, review or reading step. Proposal: the sweep can stop where it finds something, which ties this
  device to device 2.

### 4. Carry the work between places

- **She:** a small dot fades in on a connector, travels 40 to 84px and fades out as the step passes. Lines draw in
  the direction of their arrows before the step they lead to arrives (a step starts once 75% of its lines are drawn).
- **Reader:** cause before effect. The eye is pulled from where the work was to where it goes.
- **CS3:** use it for every handoff, from designer to file, file to agent, agent to review, review to developers.

### 5. Bring the person in at the moment they decide

- **She:** a small circle with a person glyph scales in from 60% on the corner of the one step a person owns. It is
  the only figure of a person anywhere in her pictures.
- **Reader:** in a story about tools, one small human mark says who is accountable, and where.
- **CS3:** Chadwick's review. Proposal: a second, different mark for an agent, so person and agent can share one
  picture and the reader tells them apart at a glance.

### 6. One outcome carries the weight

- **She:** across a whole picture, exactly one card is filled ink: the good outcome in her opening diagram.
  Everything else is outline and grey.
- **Reader:** the picture has a point. The eye lands on it last and stays.
- **CS3:** keep the rule of one. Proposal: the one heavy element can carry a single signal colour from Chadwick's
  own palette, used nowhere else in the picture, which hers never does.

### 7. Tie related parts with a pulse

- **She:** when a part waits, a short arrow leaves it and the outcome it may become dims to 45% and back. At the end
  of another picture, the part where the story started does the same as the decision returns to it.
- **Reader:** a pulse says "this one, again" without another line or label. Ending on the start closes the loop.
- **CS3:** any story that feeds back, such as a correction that becomes a check. End by pulsing where it began.

### 8. Keep a quiet process running

- **She:** four dots travel a timeline line on a 3 s loop, spaced 0.75 s apart, under everything else.
- **Reader:** something keeps going in the background while the foreground story plays.
- **CS3:** use it sparingly for ongoing work (sprints, builds), never as decoration.

### 9. Rest on the result, then retell

- **She:** her chapter pictures hold their finished state for 2.5 s, fade out and in over 0.6 s and replay while in
  view. Her opening picture plays once and stays.
- **Reader:** the end state is the claim, and it gets time to land. A picture that loops reads as a mechanism; one
  that plays once reads as a statement.
- **CS3:** choose per picture, using the editor's trigger control.

### 10. Pace it to be read

- **She:** every authored time is stretched by 1.9 so each beat holds about 2 s; her figures run about 11, 18 and
  22 s. A beat starts with one sentence and nothing else moves until it is read.
- **Reader:** slow enough to follow without pausing; the motion never competes with the sentence.
- **CS3:** the same pace as a starting point, tuned in the editor.

## How words and picture split the telling

- **Inside the picture:** only short caps labels, 10px, weight 600, wide tracking. No sentences.
- **Under the picture:** a step bar with the beat number over the total and one present tense sentence, subject
  first, for each beat. Ticks are evenly spaced, so the bar shows order, not time.
- **Behind the picture:** the whole story as one paragraph in the picture's accessible text.
- **No caption.** Her pictures have no figcaption; the beat sentences do that job.

Inferred: three layers, glance, follow, read, so the same picture works for a skimmer and a careful reader.

## Weight and perspective

- **Perspective:** flat and front on, no depth, no shadows, no tilt and no camera movement. Everything is drawn at
  the size it is read.
- **Weight:** ink #111111 for active parts and outlines, #6b6b6b and #9a958c for secondary labels, #e2ded6 for
  structure and placeholder bars, #b9b4ab dashed for wrong or missing parts. Lines 1 to 1.5px, icons 1.5px with round
  ends, corners 4px. One filled ink shape per picture.
- **Ground:** a pale slot panel (#efebe4, radius 4, 48px padding) on a paler page; the drawing never touches an edge.
- **Abstraction:** grey bars stand in for real content everywhere, so no picture dates or depends on a screenshot.

Inferred: the quiet weight is what makes the motion legible; with so little ink, any change is visible.

## Where CS3 goes further than hers

Proposals, for Chadwick to try in the editor rather than rules:

1. **A signal colour.** Her language is monochrome. One colour from Chadwick's own palette, used only on the one
   emphasis per picture, gives CS3's pictures a mark of their own.
2. **Real material at the payoff.** Her bars never turn into anything. A CS3 picture can run in abstract bars and,
   on its last beat, resolve into a real part of Chadwick's system, so the reader sees the idea land in the product.
3. **A change of scale.** She never moves the view. One zoom, from the whole system into one part, can carry a story
   about a single part inside a larger whole.
4. **Person and agent as two marks.** Her only figure is a person. CS3's story has both, and two distinct marks let
   one picture show who did what.
5. **A phone composition.** Her pictures shrink on a phone until labels are about 5px. CS3's pictures need a stacked
   layout of the same beats for narrow screens.
6. **Chadwick's own look.** Her fonts and warm palette stay hers; CS3 takes the devices, pace and weight, and draws
   them in the type and colour of Chadwick's own portfolio.

## Measured visual system

**Drawing kit.** Card: white, 1px ink outline, radius 4, icon top left, two to five grey bars 4 to 6px tall. Emphasis
card: filled ink, darker bars. Ghost: dashed 4 and 4 in #b9b4ab. Chip: filled ink, radius 2, white 8px caps. Person
badge: circle of radius 11, white fill, ink outline. Connectors: orthogonal elbows only, 1px in her opening diagram,
1.5px in chapter figures; the timeline ends in an open chevron. Dots: radius 2.5 to 4.

**Frame.** Chapter pictures: 592px drawings in a 688px column slot with 48px padding (24 on phone), 32px above, 48px
below, the step bar 8px under. Opening picture: the full 1040px width, no slot.

**Type in the pictures.** Instrument Sans, 10px caps, weight 600, 1.4px tracking; chips 8px. Step bar sentences 13/20.

**Motion.** Opening picture: plays once at 35% in view; lines draw in min(900, 260 + 0.55 x length) ms with
cubic-bezier(.45,0,.2,1); each step fades in and rises 8px over 0.9 s with cubic-bezier(.22,1,.36,1). Chapter
pictures: loop at 50% in view, elements fade and rise 6px with cubic-bezier(.4,0,.2,1), hold 2.5 s, reset 0.6 s.
Every value is in `CONTROLS.md`.

**How they are built.** Her opening picture is a raster image with its connectors traced as SVG and the image sliced
per step; her chapter pictures are inline SVG played with the Web Animations API. Inferred: CS3 builds every picture
as SVG so the editor can change any value.

## Where pictures sit on her page

Only as it bears on the visual language: animated pictures appear only where something happens over time (three, all
in the second half of her mechanism). Things that simply exist are shown as still excerpts or tables. Inferred:
motion is reserved for change, which is part of why it reads as meaningful. Her page's chapter order is not a
reference for CS3.

## Measured and inferred

**Measured** (from the DOM, computed styles, page SVG and page scripts on 18 Dec): every value, timing, colour, size
and count above; which parts start faint, move, pulse or swap and when; that each picture carries its full story in
its accessible text; that figures have no captions; the phone scaling.

**Inferred** (my reading): what each device does for a reader; that the quiet weight makes motion legible; that
motion is reserved for change.

**Proposals** (not on her page): every "CS3" line under the devices and the whole "Where CS3 goes further" list.
