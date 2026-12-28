# CS3: three ideas for Anatomy and Manim

23 Dec 2026. Ideas only. Nothing in CS3 has changed, and Chadwick hasn't approved any of these. The look follows the current direction, which isn't signed off either.

| Rank | Idea | Section | Skill | What it explains |
|---|---|---|---|---|
| 1 | The proving bench | How it holds my standard | Anatomy | Why a check can be trusted |
| 2 | Room for a blue | The system I designed | Manim | Why the palette gained a blue |
| 3 | One set to choose from | Setting it up | Manim | How a person and AI pick from the same names |

**Build 1 and 2.** They use one skill each and explain things the page can't show with a screenshot. The proving bench is first because its section has no picture yet and rests on this one idea. The blue is second because it is a real measurement, but it supports a section whose lead picture is Mondai's own material. The third is last because its section is meant to stay short and already has a real picture planned.

What would change the order: if the blue's exact colours can't be confirmed, or no longer measure as described below, build 3 in its place.

## What was read

- **Anatomy**: `SKILL.md`, the motion notes, the README and the dial indicator example, at commit 1482e84. It draws solid isometric machines in SVG. Its own limits say it isn't a chart library and that an idea without a mechanism comes out weaker.
- **Manim**: the skill repository was not opened, because access to it was declined in this session. What is said here about Manim is general knowledge of the library. The building session should check it against the two skill files before starting.
- **CS3**: the files named under each idea. Paths are on `claude/busy-hawking-pf14c4` unless another branch is given.

## Shared look

- Page black with no card or frame. The harness picture sits on `#000000`. The site's page token is `#040405`, so match whichever ground the clip will sit on.
- Satoshi for all text, with small labels in capitals. No mono for now. Anatomy's default card, mono labels and "Fig 1" come off.
- Solid shapes and lines in greys, with `#f2f1f8` for the part to watch. Mondai's bright green `#39f145` is kept for Chadwick, as in the harness ring. The blue idea is the exception, since green is its subject.
- One thing moves at a time and the last frame holds. Reduced motion shows only that last frame.
- Each piece needs to be drawn as a function of time so a render can film it. Anatomy's examples run springs live, so replace those with fixed curves for the clip.

Sources: `docs/motion/harness/style_guide.md`, `reference/design-system-cs/handoff-pickup/DECISIONS.md` (D35), `reference/design-system-cs/versions/the-harness-r2-build.py`, `site/css/tokens.css` and `tools/concept-animator/STYLE.md` on `claude/cs3-concept-animator`.

## 1. The proving bench

**Section:** How it holds my standard. It has no copy yet.

**What the reader understands:** A check on Mondai's screens has to catch mistakes planted on purpose before anyone relies on it. Then it reads real screens, and the design call still comes to Chadwick.

**Skill:** Anatomy. Inspection gauges are proved on pieces with a known fault, so the machine works the same way as the idea. Manim could draw the steps, but they would read as another flow diagram beside the harness ring.

**On screen, about 10 seconds**
1. 0 to 1.5 s. A gauge stands over a short rail on a heavy base. Six small tiles wait on a carriage, each a simple Mondai style panel with one visible fault. Label: PLANTED MISTAKES.
2. 1.5 to 5 s. The carriage steps the tiles under the gauge. The needle kicks on each one and a small flag flips up beside it. The first two are slow enough to read and the rest go faster.
3. 5 to 6 s. All six flags are up. A latch opens the gate to the main rail. Label: NOW IT CAN BE USED.
4. 6 to 8 s. One larger tile, a real screen, slides under the gauge. The needle stays still and the gate lets it through.
5. 8 to 10 s. The screen stops at a rest with a green lever. Label: MY CALL. The lever stays up, because the check hasn't made the decision. Hold.

**Fit:** The base, rail and gauge are greys on black. The needle is the one bright part and the lever is the only green. Flags are light grey, so green never comes to mean "passed".

**Facts and where they come from**
- A check is trusted only once it has caught mistakes planted on purpose; what needs judgment comes to Chadwick: `reference/design-system-cs/asks/wave4/OUTLINE.md`, section 6.
- Six tiles: one early check was run on six planted mistakes. It caught five at first and all six after a fix: `reference/design-system-cs/NUMBERS.md`, N15. The clip shows the proved check. Don't print "6 of 6" without that history.
- The kinds of fault a tile can show, such as a colour not tied to the system or two primary buttons: `NUMBERS.md`, N9. That list belongs to the design check, a different check from the one in N15, so the tiles are illustrations and carry no names.

**Main risk:** It could look like a factory instrument that has nothing to do with design. The tiles have to read as interface panels at first glance, including at phone width. If they don't, make them larger and use fewer machine parts. Anatomy asks for at least 40 parts, so keep the detail in the base and gauge.

## 2. Room for a blue

**Section:** The system I designed, beside the line on the blue under "What I added".

**What the reader understands:** Teal sits close to Mondai's green, so the two can be mistaken for each other. The blue sits much further away, which gives the system a colour that stays distinct.

**Skill:** Manim. The point is distance between colours, and Manim can place the real values on a plane and keep the same dots in view as the plane changes. Anatomy would need an invented machine for something that is already a measurement, and its guide keeps colour to a minimum.

**On screen, about 8 seconds**
1. 0 to 1.5 s. Two thin lines draw side by side, one green and one teal, at the weight of a border.
2. 1.5 to 3 s. Each line shrinks to a dot and takes its measured place on a faint grid. Green is at the centre of thin rings that mark equal steps of difference. Teal lands near it.
3. 3 to 4.5 s. A blue dot travels out and settles about twice as far from green as teal. Labels: GREEN, TEAL, BLUE.
4. 4.5 to 6.5 s. The grid shifts to a simulated view for red green colour blindness. The dots move to their new measured places and blue is still about twice as far out. Label: SEEN WITH COLOUR BLINDNESS.
5. 6.5 to 8 s. The dots stretch back into border lines, now green and blue. Hold.

**Fit:** The grid and rings are hairline greys on black, so the three Mondai colours are the only colour on screen. Labels are Satoshi capitals in grey.

**Facts and where they come from**
- Teal and green can read alike, more so in thin lines and for people with colour blindness, and a blue from the wider palette was added: approved copy in `reference/design-system-cs/versions/the-system-i-designed-r8.json`.
- Trial values: green `#39f145`, turquoise 500 `#00c3b2` and blue 300 `#6588ff`, from `tools/concept-animator/schema.js` on `claude/cs3-concept-animator`.
- "About twice as far" was calculated for this file from those values, using OKLab distance and the Machado simulation at full strength. It isn't in the CS3 record.

| View | Green to teal | Green to blue |
|---|---|---|
| Usual colour vision | 0.21 | 0.43 |
| Simulated deuteranopia | 0.19 | 0.38 |
| Simulated protanopia | 0.20 | 0.40 |

**Main risk:** The blue on record is Blue 400 (`versions/the-system-i-designed.md`, round 8), and its value isn't in the portfolio files. The trial uses Blue 300, and the exact teal needs confirming too. Get both values and run the numbers again before building. Also, teal barely moves closer to green in the simulation, so the clip must not show the two merging. The thin line effect is in the approved copy but wasn't measured here.

## 3. One set to choose from

**Section:** Setting it up.

**What the reader understands:** Colours in the pickers are offered by the job they do, so a person and an AI choose from the same names.

**Skill:** Manim. This is about a large set being sorted, and the same dots can be followed from start to finish. Anatomy could build a cabinet of drawers, but dozens of labelled drawers would be hard to read and would suggest storage more than choosing.

**On screen, about 8 seconds**
1. 0 to 1.5 s. A loose field of small dots fades in, one for each colour role in the list, each in its own colour.
2. 1.5 to 4 s. The dots glide into short rows by job. Labels arrive with their rows: TEXT, ICON, SURFACE, BORDER, ACTION. The smaller families stay quieter below.
3. 4 to 6 s. Two thin lines come in from opposite sides, labelled PERSON and AI. Both move along the border row.
4. 6 to 8 s. They stop on the same dot. Its name appears: BORDER / SELECTED. The rest dims and the frame holds.

**Fit:** It is a grid of small lights on black in Mondai's own dark mode colours. The two lines are the same grey, so neither chooser looks more important. The chosen dot is green because that is the role's real colour, which is a second exception to the green rule.

**Facts and where they come from**
- The pickers offer only tokens named for their job, and a person or AI chooses from the same set: approved copy at the end of `reference/design-system-cs/versions/set-up-for-ai.md`.
- Role names, families and colours: the list in `tools/concept-animator/schema.js` on `claude/cs3-concept-animator`. It holds 82 roles. `NUMBERS.md`, N32, records 80 on 22 Oct, so the count is not printed.

**Main risk:** It could turn into a lesson on tokens, which Chadwick has ruled out for this section along with specific numbers (`DECISIONS.md`, D22, and `draft/HANDOFF.md`). It also shows only colour, while the work covered spacing, type and layout as well. If it is built, the words beside it have to carry the rest.
