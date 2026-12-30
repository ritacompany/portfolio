# CS3 harness scroll: where it stands

For the lead chat of this piece, 30 Dec 2026. This file replaces reading old chats. Do not open TRACKER.md or LEDGER.md for it.

## What it is

The harness section of Chadwick's third case study, as one long scroll. The board opens flat with its words, tips over, and the scroll visits its parts. The argument: ten parts make one harness.

## Latest, 30 Dec

The scroll is on the full CS3 page, from the title down: https://claude.ai/artifact/NVuf23g2jMYTDRsXdWafsV. How it is built and what differs is in `in-place/README.md`.

His notes on the first version, 30 Dec, all done on it: the moment where everything shot into the middle was too fast, "why can't we just do that piece by piece so like as you're scrolling in"; no "little green corner" going between the sections; the trace is for seeing "from a distance", not when zoomed in; "add the sections above this". Waiting for his look at the new version.

Open from it:
- The canvas has nothing after the harness. The next section, how it holds my standard, is a marked box.
- The safety net and the briefing have no sentence on the canvas. Lines from an earlier canvas round were on the scroll page and are off here, because he asked for the canvas words exactly.
- The checkpoint and the final say have full text on the canvas and still pass quickly without it.
- At 1440 the harness heading starts at 157 px and every other section starts at 40. It is his own layout from the Flat editor, so it stays unless he says.

## Look at these first

1. The scroll, current: https://claude.ai/artifact/TBYyKg3RrTcmtd5gMde9pX (slug d406bee8-31a9-4ad2-9ba8-bc51b7407a2c). Play it all, about a minute.
2. The board in the same drawings, flat and tipped: https://claude.ai/artifact/Xw6vBs1rNbJVSV4Et4HysZ (slug fa7ff849-ab2a-4b75-b849-bc8d5d59d2a4)
3. The CS3 page itself, words and order: his canvas https://claude.ai/artifact/Nyi4rbxNHDv2oHaW3j9fY5. Its source and its own handoff are on branch `claude/busy-hawking-pf14c4`, `reference/design-system-cs/draft/HANDOFF.md`. Page order: hero, the system I designed, already built, setting it up, the harness, then the rest. The harness words are round 8, `versions/harness-r8/lines.txt`.

Older, for reference: his scroll page before the redraw https://claude.ai/artifact/E9GNnqNxebbPXjdDw5mPke, the plan sheet with every stop's words and moves https://claude.ai/artifact/3VS2qK35aKuAZY7kaSKZmZ, the Flat board editor https://claude.ai/artifact/766TwonVgAjZjmx8omaBwB.

## The job of 30 Dec, in his words

30 Dec: "go back to looking at it like you know in its actual place with like text and like start looking at the animation and scroll again now with this like updated stuff".

Read as: show the scroll sitting in the CS3 page, with the real sections and text above and below it, so he can judge the animation, the pace and the words together.

## What is decided

- The drawings, 29 Dec: "these all look pretty good now". Plain outlines, no white areas, no words on objects, no props. "do everything inside darker and have the bright white reserved for the outlines": white is only an object's outer edge, everything inside it and the boxes are one grey (#7e7e84). Green is the work moving, magenta the person, orange the stop light.
- Every object is one 3D shape seen by two cameras, from above and tipped. Never put a tipped drawing on the flat board. He was clear about that.
- The scroll is version D, "a with the path guider thign of c": back to the whole board after each part, with a green path joining them.
- The opening is his own layout from the Flat editor, save of 29 Dec. "I don't want anything moved around".
- Full trips for three parts, not ten: his "sure", 28 Dec. The plan sheet named them: Loop engineering, Guardrails and Human in the loop, the three with full text.
- From before: the scroll is the only clock, nothing moves while words are up, no word over the drawing, words come from the canvas and are not rewritten here. Desktop first.

## What is open

- The scroll visits Reliability, Loop engineering and Context engineering up close. That was the trial for comparing versions. Guardrails and Human in the loop still pass quickly without their text, though they are two of the three planned full trips. The other seven show no line of text either.
- He has not said yes to version D as the one to build on (V8 in `board/GATES.md`), and has not judged the pace since the redraw.
- No page for CS3 exists in `site/`; the page above is a preview.
- The new drawings are not in his Flat board editor. They go in only when he says so, and his saved work there must not be overwritten.
- Phones: the opening keeps the older layout, because his Flat board is desktop only.

## Files

Branch `claude/harness-line-art`, draft PR #150 into `claude/scroll-animation-process-research` (PR #142). Everything is in `docs/motion/cs3-harness-scroll/`.

- `line-art/README.md`: how the drawings, the scroll and the checks work, and how to build them. The scroll build reads the older scroll page's index.html (first link under Older), so save that file first.
- `line-art/pictures.mjs`: the objects and their moves. `line-art/scroll/`: the scroll. `line-art/GATES.md`: what has been checked.
- `style_guide.md`, `state_list.md`: the order of the scroll and its rules.

## Boundaries

- The repo is public: his style reference pictures are not to be committed.
- Do not push to `claude/busy-hawking-pf14c4` or change his canvas without asking him.
- His CLAUDE.md rules apply. No FLORA, nothing scheduled, no pull request watching.
