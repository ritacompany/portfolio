# Mondai motion: review log

## Round 1
Framework pacing (A6, A9, A10, A15), 2 Dec. Captures: live-capture on the Foundation, Action item, Start of week
and Falling behind sections (1440 and 390, motion and reduced), plus recordings of the real page scrolled through
Lenis at 700 and 1800 px a second, new and old timing side by side.
Fresh eyes: new timing ends the old half faded text above the middle, but reveals read near instant on a steady
700 px a second scroll; it called the Pathways diagram popping in finished and a doubled laptop frame as P0.
- P0: Pathways diagram arrives finished (sheet at 4 frames a second). Checked at 12 frames a second: the numbers
  row fades in at the bottom edge at 1.17 to 1.33 s and the Focus areas and Action items rows follow by 1.5 s, on
  screen. Not reproduced; logged so round 2 can judge it from the dense strip.
- P0: doubled laptop frame in Buffer flow. The sheet had no gaps between tiles, so two neighbouring frames read as
  one. Padded, timed frames (new and old) show one frame at every moment. Not reproduced.
- P1: at a steady 700 px a second each reveal lasts about 0.45 s (Haven's 1.4 s at rest). This is the cost of his
  ask that every reveal finishes before he has scrolled past it; at rest and on a slow scroll the timing is whole.
  For his look on the preview.
- P1: the diagram's Pathway by Pathway steps compress to about 50 ms apart on a steady scroll; at rest they are
  140 ms. For his look.
- P2: the Hierarchy text trails the diagram by one frame.
- Live capture: every P0 it measured also shows on main (laptop scroll travel, 390 reduced layout shift score,
  Falling behind items moving under reduced motion); none is new. The Foundation capture prints LIVE_CAPTURE_CLEAN.

## Round 2
Same build, judged from padded, timed sheets (8 to 25 frames a second), new against old.
Fresh eyes: Buffer flow and Target and pace pacing clearly better than before; text reveals end so early they can
read as pops, and the diagram's Pathway by Pathway order barely reads on a steady scroll.
Raised as P0 and checked, none reproduced:
- Not reproduced: a 900 px jump then blank content at 1.9 to 2.1 s (fast sheet) and 1.8 to 2.0 s (lower half
  sheet). That is the recording script jumping straight to its start point before the wheel scroll, not a scroll a
  reader can make; it behaves as a jump link does.
- Not reproduced: a possible flicker of the Foundation heading at 4.125 s (fast sheet). At 25 frames a second,
  3.90 to 4.40 s, the heading stays fully bright in every frame.
- P1: at 700 px a second headings fade over about 0.45 s, so at a low frame rate they read as a pop. The finish
  line he asked for (done before he has scrolled past) sets this; for his look on the preview.
- P1: at 1800 px a second the five Pathways arrive together; at 700 they ramp over about 0.2 s. At rest the full
  sequence plays. For his look.
- P1: the hero paragraphs are still settling when a fast scroll starts (arrival timing, unchanged from Haven).
- P2: the nav runs over headings with no scrim (same on the old page, not part of these fixes).
