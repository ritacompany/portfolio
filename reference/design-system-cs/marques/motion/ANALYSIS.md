# How the Marques design system page moves

The reference is Nayara Marques' case study page "A design system AI can build from" (nayaramarques.com/design-system),
read on 18 Dec 2026. Chadwick picked it as the source of a visual language for CS3: its perspective, animation style
and visual weight, turned into something different that accompanies our own story. It is not a case study structure
to follow.

This file is the spec. It says how every moving part on that page is built, with exact values, then reduces the
diagrams to a small grammar of primitives that our rebuild (`rebuild/`) implements and the Editor session turns into
controls. Her source, text, images and recordings are not in this repository; only measurements and our own code are.

## How to read the marks

- **MEASURED**: sampled from her live page in Chromium, one sample per animation frame (60 fps), and compared by a
  script (`check/measure-check.mjs`) against the values in this file. Raw numbers are in
  `check/measured-timelines.json` and `check/measured-other.json`.
- **READ**: taken from her live DOM, CSS or scripts, not separately timed.
- **INFERRED**: my reading of why, or of something no measurement settles.

What the measurement proved (MEASURED, every frame of the first play): the three diagram timelines below reproduce her
page to within 0.001 opacity and 0.01 px on every element at every frame; the cover to within 0.016 opacity, 0.12 px
and 0.017 of a line's length within two frames (its steps wait on timers, so they drift by a few ms); the entrance to
within 0.003 opacity and 0.04 px.

## The short version

1. **No scroll library, no scroll scrubbing.** Nothing on the page is tied to scroll position frame by frame. Diagrams
   play on their own clock once they are on screen; only the contents rail and the phone index bar read the scroll
   position, and they change state rather than animate with it. READ
2. **Three engines, one per job.** The diagrams use the browser's Web Animations API (`element.animate`) with
   keyframes and fill forwards. The hero cover and the cursor demos use Motion (motion.dev, the `animate` function,
   version 11.11.17, loaded as a plain script). Hovers, the header, the sheet and entrances are CSS transitions.
   Triggers are IntersectionObserver everywhere except the header line and the CV link, which read scroll. READ
3. **The drawing in the page is the finished state.** Each diagram is inline SVG whose markup shows the end of the
   story. The script adds the start states (dim or hidden) when it plays. No script, or reduced motion, shows the end
   and nothing moves. READ
4. **One idea per step, about two seconds each.** Every diagram is a list of steps, each named in a step bar under
   the figure. Parts that exist but are not in play yet wait at 25% opacity; parts that arrive later wait at 0. READ,
   MEASURED
5. **Pace.** The timings are written at a quick tempo, then stretched by 1.9 to be "slow enough to read". Holds and
   multi keyframe moves stretch by the full 1.9; simple two keyframe fades and rises stretch by only 1.4, so a step
   takes longer to arrive but each move stays brisk. READ, MEASURED
6. **Four curves.** Diagram moves: `cubic-bezier(.4, 0, .2, 1)`. Entrances, cards and small UI:
   `cubic-bezier(.22, 1, .36, 1)`. Line draws and the pointer: `cubic-bezier(.45, 0, .2, 1)`. Underlines, the tab
   bar and the CV link: `cubic-bezier(.65, 0, .35, 1)`. READ, MEASURED for the first two and the draw.
7. **Small distances.** 3 to 8 px. Nothing flies in. Scale is used once per diagram, for a badge, from 0.6. READ,
   MEASURED

## Inventory

Every animated or interactive part found on the page at 1440 and 390 wide.

| # | Part | Where | Trigger | Built with | Rebuilt in |
|---|---|---|---|---|---|
| 1 | Cover "rise": five stages drawn in, step by step | Under the hero | 35% on screen, once | Motion: stroke dash draw, slice fade and rise | `rebuild/cover.html` |
| 2 | Check diagram | Chapter 05 | 50% on screen, loops | Web Animations on SVG groups | `rebuild/check.html` |
| 3 | Where each part lives (flow) | Chapter 06 | 50% on screen, loops | Web Animations on SVG groups | `rebuild/flow.html` |
| 4 | Triage (branch) | Chapter 06 | 50% on screen, loops | Web Animations on SVG groups | `rebuild/branch.html` |
| 5 | Drift dots along the triage lane | Inside 4 | Always, from page load | CSS keyframes, infinite | `rebuild/branch.html` |
| 6 | Step bar | Under 1 to 4 | Follows the figure | Motion on the fill, text swaps | every concept page |
| 7 | Loop: fade in, play, hold, fade out | Around 2 to 4 | Visibility | Web Animations on the figure | every concept page |
| 8 | Entrance | Hero, cover, the three figures, footer lines | Element enters, once | CSS transition on a class | `rebuild/runner.js` |
| 9 | Contents rail | Left column, 1000 px and up | Scroll position | Attribute swap, CSS colour transition | `rebuild/primitives.html` |
| 10 | Index bar | Top, under 1000 px | Scroll past the hero | CSS transition, fill set per frame | `rebuild/primitives.html` |
| 11 | Bits hover | Case title | Mouse near the title | Canvas over the text | `rebuild/primitives.html` |
| 12 | Underline wipe | Links, sheet titles | Hover, focus | CSS transition on a pseudo element | `rebuild/primitives.html` |
| 13 | Header hairline | Top bar | Page scrolled at all | CSS transition on opacity | spec only |
| 14 | Projects sheet | Nav | Hover after a real pointer move, or press | CSS transitions | `rebuild/primitives.html` |
| 15 | Phone menu | Nav, phones | Press | CSS transitions on the bars | spec only |
| 16 | Intro | Whole screen | Arriving from another site, once a session | Canvas, 7.55 s | not rebuilt |
| 17 | Footer sky | Footer | Footer on screen, pointer | Canvas | not rebuilt |
| 18 | Sound | Intro and footer | After the first press | Web Audio oscillators | not rebuilt |

16 to 18 are her personal brand (her star, her red, her sign) rather than a way of presenting concepts, so they are
specified briefly and left out of the rebuild. INFERRED: copying them would make Chadwick's page read as hers.

## Shared machinery

### Pace (READ, MEASURED)

Authored times are multiplied when the page loads:

- every start time: `round(t × 1.9)`
- a hold (a start state, written with start time 0) and any move with more than two keyframes: duration `round(d × 1.9)`
- a two keyframe move that starts after 0: duration `round(d × 1.4)`

So a fade written as 400 ms at 2600 ms plays as 560 ms at 4940 ms. Every table below gives played times.

### The loop (READ, MEASURED)

| Phase | Value |
|---|---|
| Plays when | 50% of the figure is on screen (IntersectionObserver threshold 0.5) |
| Fade in of the whole figure | 300 ms, linear, at the start of every play |
| Hold on the last frame | 2500 ms after the timeline ends (counted in 100 ms ticks, so 30 to 70 ms late in practice) |
| Fade out | 300 ms, linear, held at 0 |
| Gap before the next play | one or two frames (measured 33 to 50 ms) |
| Leaves the screen | stops at the next tick, cancels every animation, shows the finished state and a full bar |

Measured cycle for the check diagram: fade out starts at 13 233 ms, the next play starts at 13 549 ms.

### Step bar (READ)

| Part | Value |
|---|---|
| Track | 2 px high, full width, hairline colour |
| Fill | 2 px, ink, scales from the left, `scaleX` linear through each step |
| Ticks | 1 × 8 px, muted, at `i / N` of the width: evenly spaced, so the bar shows order, never time |
| Text | "n / N" in muted tabular figures (min width 40 px), then the step name in ink, 13 px, 10 px under the track |
| Step change | the text swaps at the step's start, no animation |
| Reduced motion | the diagram bars are hidden; the cover bar shows full |

### Entrance (READ, MEASURED)

`[data-enter]` starts at opacity 0 and 12 px down; when it first crosses 8% above the bottom of the screen
(rootMargin `0px 0px -8% 0px`) it gets a class that transitions opacity and transform over 600 ms with
`cubic-bezier(.22, 1, .36, 1)`. Once only. In the footer, the second and third lines wait 120 and 240 ms. Measured:
the motion starts one frame (16 ms) after the class is added and lands at 600 ms.

## The concept animations

Element names are ours; her element ids map one to one (`check/lib.mjs`, MAP). Values: `a > b` means from a to b.
"start state" holds from 0 until the element's own move takes over. "multi" means more than two keyframes: the
animation runs linear overall and each segment uses the diagram curve, which is how her keyframe offsets stay in sync
with real time.

### 1. Check (her chapter 05, "the check")

Story: a scan reads a screen top to bottom, a hand built part is flagged, it is swapped for the system part, the rules
light and tick one by one, a black result bar lands.

Elements: a screen card on the left (skeleton rows, a segmented control, the part in two versions stacked in the same
place: dashed grey "before" and solid ink "after"), a scan band (a 1 px ink line with a 14 px band of 5% ink above it),
a black flag tag under the part, a three row rule table on the right, a check mark left of each row, and a black
result bar with its own check mark.

Steps: 570, 1710, 4940, 6840, 8740 ms. Plays 10 640 ms, authored 5600.

| Element | Kind | Starts (ms) | Lasts (ms) | Ease | Values |
|---|---|---|---|---|---|
| before | start state | 0 | 5320 | | opacity 1 |
| after | start state | 0 | 5320 | | opacity 0 |
| flag | start state | 0 | 1710 | | opacity 0 |
| tick1, tick2, tick3 | start state | 0 | 4940, 6840, 7600 | | opacity 0 |
| rule1, rule2, rule3 | start state | 0 | 4940, 6840, 7600 | | opacity 0.35 |
| result | start state | 0 | 8740 | | opacity 0, y 4 |
| scan | multi (sweep) | 570 | 3990 | linear, diagram curve per segment | opacity 0 > 1 > 1 > 0 at 0, 6%, 94%, 100%; y 0 > 12 > 278 > 286 |
| flag | move (rise) | 1710 | 560 | diagram | opacity 0 > 1; y -3 > 0 |
| rule1, tick1 | move (fade) | 4940 | 560 | diagram | rule 0.35 > 1; tick 0 > 1 |
| flag | move (fade) | 5320 | 700 | diagram | opacity 1 > 0 |
| before, after | move (swap) | 5320 | 840 | diagram | before 1 > 0; after 0 > 1 |
| rule2, tick2 | move (fade) | 6840 | 560 | diagram | as rule1 |
| rule3, tick3 | move (fade) | 7600 | 560 | diagram | as rule1 |
| result | move (rise) | 8740 | 700 | diagram | opacity 0 > 1; y 4 > 0 |

Note the order inside the swap: the flag leaves 140 ms sooner than the parts cross, and the first rule ticks 380 ms
before the swap, so the reader sees "matches the rule" before "replaced". Rules 2 and 3 are only 760 ms apart: the
last two land as one beat. MEASURED

### 2. Flow (her "where each part lives")

Story: the source (two columns in one box) lights, work moves down to a second stage, the stage passes, new items move
left to a list, an owner badge pops on the list, the decision goes back up to the source, which dips once to say it
changed.

Elements: the source box, a down connector with a label, the second stage card with a closing row, a left connector
with a label, the list card with a closing row, a person badge on the list's top right corner, an up connector with a
label, and three travelling dots (radius 3) that start at the tail of each connector.

Steps: 570, 2850, 6270, 8170, 11 210, 13 490 ms. Plays 17 860 ms, authored 9400.

| Element | Kind | Starts (ms) | Lasts (ms) | Ease | Values |
|---|---|---|---|---|---|
| source, stageB, list | start state | 0 | | | opacity 0.25 |
| arrowDown, passed, arrowLeft, badge, ownerLine, arrowUp | start state | 0 | | | opacity 0 |
| source | move (fade) | 570 | 840 | diagram | 0.25 > 1 |
| arrowDown | move (fade) | 2850 | 700 | diagram | 0 > 1 |
| dotDown | multi (travel) | 3040 | 1710 | linear, diagram per segment | opacity 0 > 1 > 1 > 0 at 0, 20%, 80%, 100%; y 0 > 84 |
| stageB | move (fade) | 4560 | 840 | diagram | 0.25 > 1 |
| passed | move (fade) | 6270 | 700 | diagram | 0 > 1 |
| arrowLeft | move (fade) | 8170 | 700 | diagram | 0 > 1 |
| dotLeft | multi (travel) | 8360 | 1520 | as above | x 0 > -80 |
| list | move (fade) | 9690 | 840 | diagram | 0.25 > 1 |
| badge | move (pop) | 11 210 | 700 | diagram | opacity 0 > 1; scale 0.6 > 1 from its centre |
| ownerLine | move (fade) | 11 590 | 700 | diagram | 0 > 1 |
| arrowUp | move (fade) | 13 490 | 700 | diagram | 0 > 1 |
| dotUp | multi (travel) | 13 680 | 1710 | as above | y 0 > -84 |
| source | multi (dip) | 15 580 | 1520 | linear, diagram per segment | opacity 1 > 0.45 > 1, low at 35% |

The pattern for every hand over: the connector fades in, 190 ms later the dot leaves its tail, and the next card
lights while the dot is still in the last fifth of its run. MEASURED

### 3. Branch (her "triage")

Story: a lane across the top (the screen ships), the first card lights, the lane lights, a dot crosses to the second
card, an owner badge pops on it, a split line appears, four outcomes rise one by one (the fourth dashed, it waits), a
small arrow slides in from the fourth to the third, the third dips, the joins appear and two final cards rise.

Elements: lane (a vertical tick and a long rule with an arrowhead, label above), two small cards with labels below, a
link between them, a person badge on the second card's corner, the split (horizontal out of card two, down, then a
bar over the four outcomes), four drops, four outcome cards (the third filled ink, the fourth dashed grey), a small
back arrow, three joins, two final cards and a link between them. Four drift dots (radius 2.5) on the lane.

Steps: 570, 2850, 5130, 7220, 9310, 11 400, 13 490, 16 910 ms. Plays 21 660 ms, authored 11 400.

| Element | Kind | Starts (ms) | Lasts (ms) | Ease | Values |
|---|---|---|---|---|---|
| lane, card1, link1, card2 | start state | 0 | | | opacity 0.25 |
| badge, split, drop1 to 4, out1 to 4, back, join, final1, link3, final2 | start state | 0 | | | opacity 0 |
| card1 | move (fade) | 570 | 700 | diagram | 0.25 > 1 |
| lane | move (fade) | 2850 | 980 | diagram | 0.25 > 1 |
| dot | multi (travel) | 3800 | 1520 | linear, diagram per segment | opacity 0 > 1 > 1 > 0; x 0 > 40 |
| link1 | move (fade) | 3800 | 1120 | diagram | 0.25 > 1 |
| card2 | move (fade) | 5130 | 700 | diagram | 0.25 > 1 |
| badge | move (pop) | 5510 | 700 | diagram | opacity 0 > 1; scale 0.6 > 1 |
| split | move (fade) | 7220 | 700 | diagram | 0 > 1 |
| drop1 | move (fade) | 7600 | 420 | diagram | 0 > 1 |
| out1 | move (rise) | 7790 | 840 | diagram | opacity 0 > 1; y 6 > 0 |
| drop2, out2 | fade, rise | 9310, 9500 | 420, 840 | diagram | as above |
| drop3, out3 | fade, rise | 11 400, 11 590 | 420, 840 | diagram | as above |
| drop4 | move (fade) | 13 490 | 560 | diagram | 0 > 1 |
| out4 | move (fade) | 13 680 | 700 | diagram | 0 > 1, no rise: it waits |
| back | move (rise, x) | 14 440 | 700 | diagram | opacity 0 > 1; x 6 > 0 |
| out3 | multi (dip) | 15 010 | 1520 | linear, diagram per segment | 1 > 0.45 > 1 |
| join | move (fade) | 16 910 | 560 | diagram | 0 > 1 |
| final1 | move (rise) | 17 290 | 840 | diagram | opacity 0 > 1; y 6 > 0 |
| link3 | move (fade) | 18 240 | 420 | diagram | 0 > 1 |
| final2 | move (rise) | 18 430 | 840 | diagram | opacity 0 > 1; y 6 > 0 |

Each outcome is the same three beat unit: drop fades (420), 190 ms later the card rises 6 px (840), then about 1.1 s
of reading time before the next drop. The one that waits breaks the unit on purpose: no rise, a slower drop. MEASURED,
INFERRED for "on purpose".

Drift dots (READ, MEASURED as present): four circles on the lane, CSS keyframes `translateX(0) > translateX(540px)`
over 3 s, linear, infinite, opacity 0 > 1 at 8% > 1 at 92% > 0, staggered by animation delays of 0, -0.75, -1.5 and
-2.25 s so they are evenly spaced. They run from page load, independent of the loop. Hidden with reduced motion.

### 4. Cover "rise" (her hero diagram)

Story: five stages in a row (three source cards, then three single stages, then an outcome and a side path). Each
step draws the lines into that stage in the direction of travel, then the stage rises.

How hers is built (READ): the drawing is one image. The script cuts it into five vertical slices (each runs a third of
the way into the next gap so wide labels are kept), puts a copy of the image in each slice, paints over the baked
lines with paper coloured strokes, and draws the connectors again as SVG paths on top. Our rebuild draws real SVG
groups instead, which an editor can change.

| Rule | Value |
|---|---|
| Plays when | 35% of the cover is on screen, once |
| Line draw | stroke dash offset 1 > 0 with `pathLength` 1, `cubic-bezier(.45, 0, .2, 1)` |
| Line duration | `min(900, 260 + length × 0.55)` ms, length in the drawing's units (twice the layout size) |
| Line start | the step's start plus the line's own delay (0, or 380 and 120 for the two late branches) |
| Stage rises | opacity 0 > 1 and y 8 > 0 px over 900 ms, `cubic-bezier(.22, 1, .36, 1)` |
| Stage starts | step start + 0.75 × the time its lines take to finish |
| Step length | `max(1300, 0.75 × line time + 900, late line end + 300)` ms |
| Arrowheads | fade in over 240 ms starting 60 ms before the line ends (not used on this cover) |
| Bar | runs linearly through each step, labels each stage |

Played (MEASURED within two frames):

| Step | Starts (ms) | Lasts (ms) | Lines into it (start, length, duration) | Stage rises at (ms) |
|---|---|---|---|---|
| 1 | 0 | 1300 | none | 0 |
| 2 | 1300 | 1430 | 1300, 325, 439; 1300, 325, 439; 1680, 120, 326 | 1830 |
| 3 | 2730 | 1300 | 2730, 120, 326 | 2974 |
| 4 | 4030 | 1300 | 4030, 120, 326 | 4274 |
| 5 | 5330 | 1300 | 5330, 312, 432; 5450, 251, 398 | 5718 |

Ends at 6630 ms.

## Page parts

### Contents rail (READ)

Sticky in the left column (top 96 px, 248 px wide, from 1000 px wide). On every scroll frame (rAF throttled) the
current chapter is the last one whose top is above 40% of the window height; its link gets `aria-current`, which
turns it ink and medium weight; other links are muted. Colour changes over 200 ms ease out. Numbers are tabular.

### Index bar, under 1000 px (READ, MEASURED)

Fixed at the top, 40 px high, paper with a hairline. Hidden at `translateY(-100%)`; shown once the hero's bottom has
passed the top of the screen and a chapter is current, over 300 ms `cubic-bezier(.22, 1, .36, 1)`. It shows
"CONTENTS", "02 / 11" and the chapter title. A 1 px ink fill along its bottom edge is set every scroll frame to
`(chapter index + progress through that chapter) / chapters`, measured from the same 40% line; no transition, so it
tracks the scroll exactly. Under a mouse, pointing at the bar opens the whole list below it (opacity and 8 px drop,
300 ms), closing 150 ms after the pointer leaves. Measured on a phone: hidden at -41 px, then in place, fill 0.1149
at chapter 2 of 11.

### Bits hover (READ)

Mouse only, never with reduced motion. A canvas is laid over the title (12 px margin). The title's text is drawn off
screen to find how much of each 4 px cell the letters cover. Each frame, cells within 84 px of the pointer heat up to
a smoothstep of distance, and every cell cools by `exp(-dt / 380 ms)`. Heat is quantised to five levels. A hot cell
covered by letters is painted paper, then a square bit is drawn in its centre, sized
`4 × (0.38 + 0.62 × √coverage) × (1 - 0.4 × level)`; 10% of bits drop out at random, reshuffled every 110 ms; at the
top level 9% are her red, reshuffled every 330 ms. Empty cells next to letters get a rare 1.5 px speck (1.2%). The
canvas removes itself when every cell has cooled below 0.04. Her randomness is a fixed hash of the cell and the time
step, not `Math.random`, so it is repeatable.

### Underline wipe (READ)

A 1 px line 3 px under the text, `scaleX(0)` from the right edge. Hover or focus scales it to 1 from the left edge;
leaving scales it back to 0 toward the right edge, so it enters from the left and leaves to the right. 600 ms,
`cubic-bezier(.65, 0, .35, 1)`.

### Header hairline, sheet, phone menu (READ)

- Header: a 1 px line under the sticky header fades in over 200 ms linear once the page has scrolled at all.
- Projects sheet: opacity over 200 ms linear and `translateY(-8px) > 0` over 300 ms settle curve; visibility flips at
  the end of closing so it never blocks clicks while fading. It opens on a hover only after the pointer has really
  moved more than 2 px (a page that loads under a resting pointer does not pop it open) and closes 250 ms after the
  pointer leaves the header. The chevron turns over 300 ms.
- Phone menu: the toggle's bars transform over 200 ms on the settle curve.

### Intro, footer sky, sound (READ, not rebuilt)

- Intro: a full screen canvas on a 1440 × 900 stage, 7.55 s, decided in the head before first paint when a visitor
  arrives from another site, once a session. Red screen, stars link up and merge into one, the red breaks into bits
  and opens at 3.25 s, the star flies to the menu. Any press, key or wheel skips to the opening.
- Footer: the same red rises in bits over 900 ms when the footer arrives, a star opens into her sign, and dots near a
  mouse link to the pointer.
- Sound: square wave notes through a low pass filter, only after the visitor's first press.

## Responsive behaviour (READ, checked at 390 wide)

- The diagrams are not relaid out: the SVG scales to the column (`width: 100%`), and the slot padding drops from 48 to
  24 px under 640 px. At 390 wide a 592 unit diagram is drawn at 294 px, so its 10 px labels read at about 5 px.
  INFERRED: legible enough as a picture of motion, not as text. Our concepts keep this behaviour so the match is
  faithful; a phone layout of each concept would be a change, not a copy.
- The cover is a single image scaled to the column; its timings do not change.
- The contents rail hides under 1000 px and the index bar takes over.

## Reduced motion (READ)

Every engine checks `prefers-reduced-motion: reduce` at load: diagrams are left as written (finished), diagram step
bars are hidden, the cover shows the full drawing with a full bar, entrances are shown at once, drift dots are hidden,
CSS transitions on links, tabs, rail and sheet are removed, and the intro, footer motion, bits hover and sound never
start.

## The grammar: primitives

Her diagrams are built from nine moves plus four pieces of framing. Our code is `rebuild/primitives.js` (window.CM);
each primitive returns tracks for a timeline that is a pure function of time (`seek(t)`), so the same concept renders
live, scrubs in an editor and records frame by frame. Defaults are her measured values. Times are authored, before
pace.

### Moves

| Primitive | What it shows | Parameters (default) |
|---|---|---|
| `startAs` | the state a part waits in until its step | `opacity` 0.25 for present but not in play, 0 for arrives later; `until` ms; optional `distance` and `axis` for a part that waits offset |
| `fade` | lights a dim part, shows a connector, retires a part | `from` 0, `to` 1, `at`, `dur` 600, `ease` diagram |
| `rise` | a part arrives from close by | `distance` 6 (card), 4 (result), 8 (cover stage), -3 (flag, drops from above); `axis` y or x; `dur` 600; `ease` diagram (cover: settle); `hold` true adds its own start state |
| `pop` | a badge lands on a card | `from` 0.6 scale, `dur` 500, from the element's own centre |
| `travel` | a dot runs a connector | `dx`, `dy` px; `dur` 800 to 900; `edge` 0.2 (fade in over the first fifth, out over the last) |
| `dip` | a part that is already there says "I changed" | `low` 0.45, `lowAt` 0.35 of the way, `dur` 800 |
| `sweep` | a scan reads a surface | `distance` 286, `lead` 12, `trail` 8, `edge` 0.06, `dur` 2100; even speed between the edges |
| `swap` | one part replaces another in the same place | `at`, `dur` 600: two fades at once |
| `draw` | a line draws in the direction of travel | `dur` = `min(max 900, base 260 + length × perPx 0.55)`; `ease` draw; `head` fades in `headLead` 60 ms before the end over `headDur` 240 |

### Framing

| Piece | Parameters (default) |
|---|---|
| `timeline` | `pace` 1.9, `moveCap` 1.4, `dur` (authored), `marks` (step start and name) |
| `loop` | `threshold` 0.5, `fadeIn` 300, `hold` 2500, `fadeOut` 300 |
| `stepBar` | step names; track 2 px; ticks 1 × 8 px, evenly spaced; fill linear per step |
| `drift` | `count` 4, `period` 3000, `distance` 540, `edge` 0.08 |
| `coverPlan` | `minStep` 1300, `cardLead` 0.75, `cardDur` 900, `cardDistance` 8, `after` 900, `lateGap` 700, `tailPad` 300 |
| entrance | `distance` 12, `dur` 600, settle curve, rootMargin bottom -8%, once |

### Curves

| Name | Value | Used for |
|---|---|---|
| step (diagram) | `cubic-bezier(.4, 0, .2, 1)` | every diagram move |
| settle | `cubic-bezier(.22, 1, .36, 1)` | entrances, cover stages, sheet, index bar |
| draw | `cubic-bezier(.45, 0, .2, 1)` | line draws, the demo pointer |
| swap | `cubic-bezier(.65, 0, .35, 1)` | underline wipe, tab bar, CV link |

### The storytelling devices each primitive serves

This page is a source of visual language, not of structure: the primitives exist to tell new and different stories,
and nothing here suggests how CS3 is ordered. The Organization session reads her pictures as ten storytelling
devices; each lines up with a primitive or a weight choice here.

| Device | What it does for a reader | Built with |
|---|---|---|
| Start faint | shows the whole shape first, then says where to look | `startAs` at 0.25, then `fade` to 1 |
| Wrong then right | shows the problem in place, then its fix in the same place | flag with `rise` (distance -3), then `swap` |
| A sweep that reads | makes a check feel like reading, top to bottom | `sweep` |
| A dot that carries work | shows something moving between two places | `fade` on the connector, then `travel` |
| The person arrives | marks the moment a human decides | `pop` from 0.6 |
| One heavy shape | the one result that matters is filled ink; everything else is outline | weight scale below |
| Pulse to tie | ties an earlier part to what just happened | `dip` to 0.45 |
| Quiet running process | something that never stops, in the background | `drift` |
| Rest then retell | the finished picture holds, then the story starts again | `loop` (hold 2500) |
| Pace to be read | one beat about every 2 s, named in the bar | `timeline` pace 1.9, `stepBar` |

Weight scale (READ from her drawings): ink fill with white type for the one result; ink outline on white for a part in
play; hairline (#E2DED6) outline for a part that is only context; dashed grey (#B9B4AB, 4 on 4 off) for provisional or
waiting; 25% opacity for not yet; muted and faint grey caps for labels and notes. Perspective is flat and frontal
throughout: no depth, no shadow, no tilt, so weight and order carry all of the emphasis.

### Composition rules that make it read as hers (INFERRED from the measured timelines)

- **Dim, then light.** A concept starts fully drawn but quiet: what the story will use waits at 25%, so the reader
  sees the whole shape first and the motion only says in which order to read it.
- **Connector first, then the thing it leads to.** Line or connector, then 100 to 200 ms later the dot or card.
- **One beat per step, about 1.9 to 2.3 s apart,** and one bar label per beat. Two things that belong together land
  in one step (rules 2 and 3 of the check).
- **Small moves, one curve.** 3 to 8 px, one ease for everything in a diagram, durations 420 to 980 ms played.
- **Exceptions carry meaning.** The one card that waits does not rise; the part that changed dips; the one
  important result is filled ink.
- **The end holds.** 2.5 s on the finished picture before it fades and starts again.

## Our rebuild

| File | What |
|---|---|
| `rebuild/primitives.js` | the primitives and the timeline (no dependencies, classic script) |
| `rebuild/concepts.js` | her four concepts written as data for the primitives, with our element names and placeholder labels |
| `rebuild/runner.js` | plays a concept in a figure: loop, step bar, entrance, reduced motion, `window.seekAt(ms)` |
| `rebuild/style.css` | the look: paper, ink, hairlines, slot, caps labels at 10 px and 1.4 letter spacing |
| `rebuild/check.html`, `flow.html`, `branch.html`, `cover.html` | each concept, our own drawing, neutral labels |
| `rebuild/primitives.html` | each primitive alone with its parameters, plus the rail, index bar, underline, sheet and bits hover |
| `check/*.mjs` | the gates in `GATES.md` |

To make a new concept: draw an SVG whose markup is the finished picture, give each moving group an id, write a
concept in `concepts.js` style (a `build(q)` returning primitives in story order, `dur`, `marks`), and mount it with
`CMRun.diagram(figure, concept)`. Order matters: when two tracks drive the same property, the later one wins once it
has started, exactly as on her page.

Where ours differs from hers, and why:

- Labels, icons and glyph shapes are ours and neutral; layout geometry and sizes follow hers closely.
- Her diagrams run on the browser's animation clock; ours compute every frame from time. Same values (G2, G4), but
  ours can be scrubbed, paused and recorded, which the editor needs.
- Her cover is a sliced image; ours is SVG groups, so a stage can be redrawn without re-exporting a picture.
- Her loop counts its hold in 100 ms timer ticks, which makes each play 30 to 70 ms longer than written; ours is
  exact.
- Her bits hover accent is her brand red; ours takes the accent as a parameter and defaults to ink.
- These are reference rebuilds, not site code. A case study page would move them onto `site/js/motion.js` as
  `.claude/motion-rules.md` asks. Her curves are beziers, not the springs in `site/lib/motion.js`; the rules let a
  settled curve stay as recorded, and Chadwick named this page as the reference, so the beziers stay.
