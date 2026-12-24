# Concept animation editor: the controls

**What this is for.** Her page is a reference for a visual language: how a picture tells a short story, its
perspective, its motion and its weight. It is not a model for how CS3 is structured. CS3's story and order come from
its own approved outline; these controls only shape how each of its pictures looks and plays.

Every part of a concept visual Chadwick may want to change, grouped the way the editor should show them, each with a
range, a unit and the value her page uses. The same list is in `controls.json` for the Editor session to load; this
file is generated from it by `build-controls-md.mjs`, so edit the JSON and rebuild.

Read from nayaramarques.com/design-system on 18 Dec 2026, in Playwright at 1440 and 390 wide: computed styles, the
inline SVG of her three chapter figures, the cover's step data and the page scripts that play them.

**Source column.** measured: read from computed styles, the page SVG or the page scripts. estimate: read off the
raster cover image at 2x, not from code, so within a pixel or two. inferred: my reading, not a value on her page.

**Units.** Lengths are CSS px at the drawing's own size. Times are the real milliseconds the page plays. Her chapter
figures are authored in shorter times and stretched by a slow factor of 1.9, so each step holds about 2 s;
the table already gives the stretched value and says so where it matters.

**Two kinds of animation on her page.** The overview diagram near the top plays once when 35% of it is in view: lines
draw in the direction of their arrows, then each step fades in and rises 8px. The chapter figures loop while half of
them is in view: steps not yet reached wait at 25% strength, each step lifts to full, the finished state holds 2.5 s,
then the figure fades out and starts again. Both carry the same step bar underneath. The editor should offer both as
the `trigger` mode, not as two tools.

**Groups beyond the ten asked for.** Story devices comes first: the moves her pictures use to tell a story (start
faint, show the wrong version then fix it, sweep a line to show something reading, carry work with a dot, bring a
person in, close by returning to the start). `ORGANIZATION.md` explains each one. Step bar is its own group because
every animation on her page has one.

## Story devices

| Control | Range | Her default | Source | Where it was read |
|---|---|---|---|---|
| Show the whole picture faint before it plays (`ghostFirst`) | on or off | on | measured | steps not reached wait at 25% in every chapter figure. The reader sees where the story ends before it starts. |
| Open on the wrong version, then correct it (`wrongThenRight`) | on or off | on | measured | check figure: a dashed grey part is flagged, then the system part replaces it. |
| Name the problem with a chip (`flagTheProblem`) | on or off | on | measured | check figure: a filled ink chip drops 3px into place under the wrong part. |
| A line sweeps the drawing to show something reading it (`scanLine`) | on or off | on | measured | check figure: a 1px ink line with a 5% band travels 278 of 332 px. |
| Sweep time (`scanDuration`) | 500 to 8000 ms, step 50 | 3990 ms | measured | scan 2100 authored ms x 1.9. |
| Sweep band strength (`scanBand`) | 0 to 30 %, step 1 | 5 % | measured | scan band fill-opacity 0.05. |
| A dot carries the work from one place to the next (`travelDot`) | on or off | on | measured | where and triage figures: a dot fades in, moves along the connector, fades out. |
| Dot travel (`travelDistance`) | 20 to 200 px, step 2 | 84 px | measured | where figure dots travel 84 px; triage 40 px. |
| A person appears where a human decides (`personEnters`) | on or off | on | measured | badge scales from 60% to full on triage. |
| Only one outcome is filled ink (`emphasisOne`) | on or off | on | measured | overview: the ships card is the only filled card. |
| Lines draw before the step they lead to (`causeFirst`) | on or off | on | measured | overview: a step fades in once 75% of its incoming lines have drawn. |
| End by pulsing the place the story started (`closingPulse`) | on or off | on | measured | where figure: the system dims to 45% and back as the decision returns to it. |
| Pulse a related part to tie two outcomes together (`linkPulse`) | on or off | on | measured | triage figure: a short arrow leaves the waiting part, then the becomes a component outcome dims to 45% and back. |
| Hold the finished picture before replaying (`restOnEnd`) | on or off | on | measured | loop holds 2.5 s, then fades out and in over 0.6 s. |
| Keep a quiet flow running on a timeline (`ambientFlow`) | on or off | on | measured | triage figure: four dots on the ship line, 3 s, 0.75 s apart. |
| Caption for each beat (`beatCaption`) | one present tense sentence, subject first; a short label; none | one present tense sentence, subject first | measured | every step bar sentence is one present tense sentence. |
| The story written once in full (`altStory`) | as the picture's accessible text; under the picture; off | as the picture's accessible text | measured | every chapter figure carries the whole story as one paragraph in its aria-label. |
| Beats per picture (`beats`) | 2 to 12 count, step 1 | 6 count | measured | her figures use 5, 6 and 8 beats; the overview 5. |

## Layout

| Control | Range | Her default | Source | Where it was read |
|---|---|---|---|---|
| Frame (`frame`) | cover (full content width, no slot); figure (slot behind the drawing) | figure (slot behind the drawing) | measured | .cover and .fig. Her opening diagram uses the wide frame and plays once; her chapter diagrams use the slot frame and loop. |
| Drawing width (`canvasWidth`) | 280 to 1040 px, step 1 | 592 px | measured | svg.dia width; cover is 1040. Figure drawings are 592 wide inside a 688 column; the cover is 1040. |
| Drawing height (`canvasHeight`) | 160 to 700 px, step 1 | 369 px | measured | svg.dia heights 332, 468, 369. Her three figures are 332, 468 and 369 tall. |
| Slot padding (`slotPadding`) | 0 to 96 px, step 4 | 48 px | measured | .fig__picthe pad token padding. 24 at 640px wide and below. |
| Slot padding on phone (`slotPaddingPhone`) | 0 to 48 px, step 4 | 24 px | measured | .fig__picthe pad token at max-width 640px. |
| Slot corner radius (`slotRadius`) | 0 to 16 px, step 1 | 4 px | measured | .fig__pic border-radius. |
| Space above figure (`figMarginTop`) | 0 to 96 px, step 4 | 32 px | measured | .fig margin-top (the s5 token). |
| Space below figure (`figMarginBottom`) | 0 to 96 px, step 4 | 48 px | measured | .fig margin-bottom (the s6 token). |
| Columns of nodes (`columns`) | 1 to 8 count, step 1 | 5 count | measured | cover data-steps: five step columns. |
| Gap between columns (`columnGap`) | 16 to 160 px, step 2 | 60 px | measured | cover data-steps x ranges (214 to 274) at 1040 wide. |
| Gap between stacked nodes (`rowGap`) | 8 to 120 px, step 2 | 50 px | estimate | cover tokens, components, templates stack, from the 2x image. Read off the raster cover, not CSS. |
| Flow direction (`direction`) | left to right; top to bottom | left to right | measured | cover and all three figures read left to right. |
| Branch shape (`branching`) | none; fan in; fan out; fan in and fan out | fan in and fan out | measured | cover: three parts fan into step 2; step 5 forks to ships and triage. |
| On phone (`phoneBehaviour`) | scale the drawing down; stack into a vertical version | scale the drawing down | measured | figures render at 294 wide on a 390 phone, so 10px labels show near 5px. She scales; the stacked option is offered because her phone labels are too small to read (inferred). |

## Nodes

| Control | Range | Her default | Source | Where it was read |
|---|---|---|---|---|
| Node width (`nodeWidth`) | 48 to 320 px, step 2 | 124 px | measured | cover data-steps card x ranges, 124 wide at 1040. |
| Node height (`nodeHeight`) | 24 to 240 px, step 2 | 80 px | estimate | cover cards 80 to 128 tall at 1x, from the 2x image. Hero node (AI builds) is the tallest; height is used for emphasis. |
| Node corner radius (`nodeRadius`) | 0 to 16 px, step 1 | 4 px | measured | svg rect rx 4 (most common). |
| Node outline weight (`nodeStroke`) | 0 to 3 px, step 0.25 | 1 px | measured | svg rect stroke with no stroke-width set. |
| Node fill (`nodeFill`) | white card; slot tone; filled ink (emphasis); none | white card | measured | svg fills #FFFFFF; ships card filled #111111. |
| Node inside (`nodeContent`) | icon and placeholder bars; label inside; icon only; empty | icon and placeholder bars | measured | cover cards and figure nodes. |
| Placeholder bars (`placeholderBars`) | 0 to 6 count, step 1 | 2 count | measured | cover cards hold 2 to 5 grey bars. |
| Placeholder bar height (`placeholderBarHeight`) | 2 to 12 px, step 1 | 5 px | measured | svg rect heights 4, 5, 6, 10. |
| Icon size (`iconSize`) | 12 to 40 px, step 1 | 24 px | estimate | cover icons about 24 at 1x; svg icons drawn on a 24 grid. |
| Icon line weight (`iconStroke`) | 0.75 to 3 px, step 0.25 | 1.5 px | measured | svg icon paths stroke-width 1.5, round caps and joins. |
| Pending node shown dashed (`ghostState`) | on or off | on | measured | #hand: dashed 4 4 outline in #B9B4AB. Used for the part that is wrong or not yet in the system. |
| Person badge on the node a human decides (`personBadge`) | on or off | on | measured | circle r 11, white fill, ink outline, person glyph, on the node top right. |
| Flag chip under a node (`flagChip`) | on or off | on | measured | #flag: filled ink, rx 2, white 8px caps. |

## Connectors

| Control | Range | Her default | Source | Where it was read |
|---|---|---|---|---|
| Route (`route`) | orthogonal elbows; straight; curved | orthogonal elbows | measured | cover data-conn paths use only H and V segments. |
| Line weight (`connectorStroke`) | 0.5 to 3 px, step 0.25 | 1 px | measured | cover ink stroke-width 2 in the 2x drawing, so 1 at 1x; figure paths 1.5. Figure drawings use 1.5. |
| Line style (`connectorStyle`) | solid; dashed; grey solid | solid | measured | cover__draw, cover__drawthe grey token (stroke-opacity .28), dashed via data-conn dash. |
| Dash length (`dashLength`) | 2 to 12 px, step 1 | 4 px | measured | svg stroke-dasharray 4 4. |
| Grey line strength (`greyOpacity`) | 10 to 100 %, step 1 | 28 % | measured | .cover__drawthe grey token stroke-opacity .28. |
| Arrowhead (`arrowhead`) | none; open chevron; dot | none | measured | cover connectors have no heads; the timeline line ends in an open chevron. |
| Elbow distance from source (`elbowOffset`) | 8 to 80 px, step 1 | 30 px | measured | cover path M428 145H489: 61 at 2x, about 30 at 1x. |
| Travelling dot on a connector (`travellingDot`) | on or off | on | measured | #dot, #wd1 to #wd3: a dot moves along the line as the step passes. |
| Dot radius (`dotRadius`) | 1 to 6 px, step 0.5 | 2.5 px | measured | svg circle r 2.5 and 4. |

## Labels

| Control | Range | Her default | Source | Where it was read |
|---|---|---|---|---|
| Label position (`labelPlacement`) | under the node; inside the node; beside the node | under the node | measured | cover: caps label under each card; figure nodes put caps labels inside or under. |
| Gap node to label (`labelGap`) | 4 to 32 px, step 1 | 14 px | estimate | cover: about 14 at 1x between card bottom and label. |
| Label case (`labelCase`) | uppercase; sentence case | uppercase | measured | every svg text is set in caps. |
| Second line under the label (`subLabel`) | on or off | on | measured | cover: one sentence case line in muted; figures: a second caps line in a lighter grey. |
| Label lines (`labelMaxLines`) | 1 to 3 count, step 1 | 2 count | measured | cover: one two word label wraps to two lines. |
| Caption per step under the drawing (`stepCaption`) | on or off | on | measured | step bar text: n / N and the step name, changes with each step. Her captions are full sentences that say what happens in the step. |

## Type

| Control | Range | Her default | Source | Where it was read |
|---|---|---|---|---|
| Label typeface (`labelFamily`) | Instrument Sans; EB Garamond; system sans; mono | Instrument Sans | measured | svg font-family Instrument Sans. |
| Label size (`labelSize`) | 6 to 16 px, step 0.5 | 10 px | measured | svg font-size 10. |
| Label weight (`labelWeight`) | 400 to 700, step 100 | 600 | measured | svg font-weight 600. |
| Label letter spacing (`labelTracking`) | 0 to 3 px, step 0.1 | 1.4 px | measured | svg letter-spacing 1.4 (0.14em). |
| Chip text size (`chipSize`) | 6 to 12 px, step 0.5 | 8 px | measured | #flag text 8px, letter-spacing 1.1. |
| Second line size (`subLabelSize`) | 8 to 16 px, step 0.5 | 11 px | estimate | cover sentence lines about 11 at 1x. |
| Step caption size (`captionSize`) | 11 to 16 px, step 1 | 13 px | measured | .bar__text font the small token 13/20. |
| Step caption line height (`captionLineHeight`) | 14 to 28 px, step 1 | 20 px | measured | .bar__text 13/20. |

## Colour

| Control | Range | Her default | Source | Where it was read |
|---|---|---|---|---|
| Ink (lines, outlines, primary labels) (`ink`) | colour picker | #111111 | measured | the ink token; svg #111111. |
| Node fill (`nodeFillColour`) | colour picker | #FFFFFF | measured | svg #FFFFFF. |
| Slot behind the drawing (`slot`) | colour picker | #EFEBE4 | measured | the slot token. |
| Page (`paper`) | colour picker | #FAF8F4 | measured | the paper token, body background. |
| Placeholder bars and dividers (`line`) | colour picker | #E2DED6 | measured | the line token; svg #E2DED6. |
| Secondary label (`labelSecondary`) | colour picker | #6B6B6B | measured | svg #6B6B6B (page muted is #696969). |
| Tertiary label (`labelTertiary`) | colour picker | #9A958C | measured | svg #9A958C. |
| Ghost or pending outline (`ghost`) | colour picker | #B9B4AB | measured | svg #B9B4AB. |
| Accent (unused in her diagrams) (`accent`) | colour picker | #CA0606 | measured | the star token, used only on the site mark and footer. |
| Waiting step strength (`dimOpacity`) | 0 to 100 %, step 1 | 25 % | measured | HOLD0(... .25): steps not yet reached sit at 25%. |
| Waiting row strength (`rowDimOpacity`) | 0 to 100 %, step 1 | 35 % | measured | #row0 to #row2 start at 35%. |

## Motion timing

| Control | Range | Her default | Source | Where it was read |
|---|---|---|---|---|
| Step fade and rise (`stepEnter`) | 100 to 2000 ms, step 10 | 900 ms | measured | cover: each step card opacity 0 to 1 over 0.9 s. |
| Rise distance (`riseDistance`) | 0 to 24 px, step 1 | 8 px | measured | cover translateY 8 to 0; figures 6; page entrances 12. |
| Line draw base time (`drawBase`) | 0 to 1000 ms, step 10 | 260 ms | measured | cover line duration = min(900, 260 + length x 0.55). |
| Line draw time per px (`drawPerPx`) | 0 to 2 ms/px, step 0.05 | 0.55 ms/px | measured | same formula, length in 2x px. |
| Line draw cap (`drawMax`) | 200 to 2000 ms, step 10 | 900 ms | measured | same formula. |
| Shortest step (`stepHoldMin`) | 500 to 4000 ms, step 50 | 1300 ms | measured | cover stepMs = max(1300, lead x .75 + 900, tail + 300). |
| Figure element fade (`figureStepFade`) | 100 to 2000 ms, step 10 | 840 ms | measured | timeline fades 600 x 1.4 after the slow factor. |
| Slow factor on authored times (`slowFactor`) | 0.5 to 3 x, step 0.1 | 1.9 x | measured | SLOW = 1.9, so each step holds about 2 s. |
| Hold on the finished state (`endHold`) | 0 to 8000 ms, step 100 | 2500 ms | measured | HOLD = 2500 before the loop restarts. |
| Reset fade out and in (`resetFade`) | 0 to 2000 ms, step 50 | 600 ms | measured | RESET = 600, half out and half in. |
| Arrowhead fade (`headFade`) | 0 to 1000 ms, step 10 | 240 ms | measured | cover head opacity over 0.24 s, starting 60 ms before the line ends. |
| Settle pulse (`pulse`) | 0 to 3000 ms, step 50 | 1520 ms | measured | opacity 1, .45, 1; 800 authored ms x 1.9 = 1520 real. |
| Badge scale in (`badgePop`) | 0 to 1500 ms, step 50 | 700 ms | measured | #bd scale .6 to 1; 500 authored ms x 1.4 = 700 real. |
| Ambient dot loop (`ambientLoop`) | 500 to 8000 ms, step 100 | 3000 ms | measured | .dia .flow: 3 s linear, infinite, 540 px travel. |

## Easing

| Control | Range | Her default | Source | Where it was read |
|---|---|---|---|---|
| Step card enter (`easeStep`) | cubic-bezier(.22,1,.36,1); cubic-bezier(.4,0,.2,1); cubic-bezier(.45,0,.2,1); cubic-bezier(.65,0,.35,1); linear; ease-out | cubic-bezier(.22,1,.36,1) | measured | site EASE [.22, 1, .36, 1]. |
| Line draw (`easeDraw`) | cubic-bezier(.22,1,.36,1); cubic-bezier(.4,0,.2,1); cubic-bezier(.45,0,.2,1); cubic-bezier(.65,0,.35,1); linear; ease-out | cubic-bezier(.45,0,.2,1) | measured | cover draw ease [.45, 0, .2, 1]. |
| Figure elements (`easeFigure`) | cubic-bezier(.22,1,.36,1); cubic-bezier(.4,0,.2,1); cubic-bezier(.45,0,.2,1); cubic-bezier(.65,0,.35,1); linear; ease-out | cubic-bezier(.4,0,.2,1) | measured | case script E = cubic-bezier(.4,0,.2,1). |
| Step bar fill (`easeBar`) | cubic-bezier(.22,1,.36,1); cubic-bezier(.4,0,.2,1); cubic-bezier(.45,0,.2,1); cubic-bezier(.65,0,.35,1); linear; ease-out | linear | measured | bar.run ease linear. |
| Ambient dots (`easeAmbient`) | cubic-bezier(.22,1,.36,1); cubic-bezier(.4,0,.2,1); cubic-bezier(.45,0,.2,1); cubic-bezier(.65,0,.35,1); linear; ease-out | linear | measured | .dia .flow linear. |

## Stagger

| Control | Range | Her default | Source | Where it was read |
|---|---|---|---|---|
| Step starts after this share of its lines (`lineLeadShare`) | 0 to 100 %, step 5 | 75 % | measured | cover: card delay = lead x .75. |
| Offset between sibling lines (`siblingOffset`) | 0 to 1000 ms, step 10 | 120 ms | measured | cover data-conn at 120 (fork) and 380 (fan in). |
| Line before its node (`lineToNode`) | 0 to 600 ms, step 10 | 190 ms | measured | triage d1 at 4000, o1 at 4100 authored; 100 x 1.9 = 190 real. |
| Offset between sibling outcomes (`siblingNodes`) | 200 to 4000 ms, step 50 | 2090 ms | measured | triage outcomes 1100 authored ms apart; x 1.9 = 2090 real. |
| Ambient dot spacing (`ambientOffset`) | 0 to 2000 ms, step 50 | 750 ms | measured | four dots, delays 0, -0.75, -1.5, -2.25 s. |
| Page entrance stagger (`entranceStagger`) | 0 to 600 ms, step 10 | 120 ms | measured | data-enter nth-child delays 120, 240, 360 on the home page. |
| Order (`order`) | follow the arrows; all at once; reverse | follow the arrows | measured | cover: lines draw in the direction of their arrows, then the step arrives. |

## Trigger

| Control | Range | Her default | Source | Where it was read |
|---|---|---|---|---|
| Plays (`mode`) | once on view; loops while in view; on click | once on view | measured | cover plays once; the three figures loop while in view. |
| Share in view to start (`threshold`) | 0 to 100 %, step 5 | 35 % | measured | cover IntersectionObserver threshold .35; figures .5. |
| Share in view to loop (`thresholdLoop`) | 0 to 100 %, step 5 | 50 % | measured | timeline threshold .5. |
| Stop when it leaves view (`pauseOffscreen`) | on or off | on | measured | figures reset when not visible. |
| Show the step bar (`stepBar`) | on or off | on | measured | makeBar under every played drawing. |
| Reduced motion shows the finished state (`reducedMotion`) | on or off | on | measured | prefers-reduced-motion: finished drawing, no bar. |

## Step bar

| Control | Range | Her default | Source | Where it was read |
|---|---|---|---|---|
| Track weight (`barTrack`) | 1 to 4 px, step 0.5 | 2 px | measured | .bar__track height 2. |
| Track colour (`barTrackColour`) | colour picker | #E2DED6 | measured | .bar__track the line token. |
| Fill colour (`barFillColour`) | colour picker | #111111 | measured | .bar__fill the ink token. |
| Tick height (`tickHeight`) | 0 to 16 px, step 1 | 8 px | measured | .bar__tick 1 x 8, top -3. |
| Tick spacing (`tickSpacing`) | even, shows order; by time | even, shows order | measured | makeBar: ticks spaced evenly, the bar shows order, never time. |
| Gap drawing to bar (`barGap`) | 0 to 32 px, step 2 | 8 px | measured | .fig .bar margin-top 8; cover 16. |
| Counter width (`counterWidth`) | 24 to 64 px, step 2 | 40 px | measured | .bar__n min-width 40. |
