# Concept animator: motion style guide

Live motion, not a clip: the snippet runs in the visitor's browser on the case study page. It is a pure function of
time (`seek(t)` paints frame t), so the editor can scrub it and a render can film it.

## What we take from the reference

Read from the reference page's own behaviour and rebuilt in our code; none of its files, words or pictures are here.

- **Rise.** Each step arrives in order. The lines leading into a step draw in the direction they point; when they
  are three quarters drawn, the step fades in and settles 8 px up over 900 ms on a soft stop curve
  (cubic-bezier(0.22, 1, 0.36, 1)). A step lasts at least 1300 ms.
- **Line timing.** A line draws in 260 ms plus 110 ms per 100 px, never longer than 900 ms, on a slow start and end
  curve (cubic-bezier(0.45, 0, 0.2, 1)). Where branches join, the shared line waits until the branches are most of
  the way in; where a line splits, the second branch leaves the split point as the first passes it.
- **Step bar.** A 2 px track under the drawing, a tick at each step start spaced evenly (it shows order, never time),
  the step number and its name.
- **Plays once** when 35 percent is in view, or loops while in view with a hold and a fade between loops.
- **Look.** White cards with a 1 px ink outline and small corners on a warm paper ground, placeholder lines inside,
  spaced capitals for titles, an emphasis node filled in ink, a dashed outline for a pending node, a small person
  badge where a human decides.

## What we do not take

- Her sound, cursor demos, screenshots and the drawing as a picture: ours draws every node and line live.
- Her phone behaviour (the drawing scaled down until labels are too small): ours turns a flow downward below
  560 px so titles stay at their set size. Scaling down is still a choice on the panel.

## States

1. Before: nothing drawn, the step bar empty.
2. Each step: lines in, then the step's nodes; the bar fills that step's share and names it.
3. After: the finished drawing, which is also the reduced motion state and the markup in every export.

Patterns used from `.claude/motion-patterns.md`: stagger (one fixed gap per piece, the same curve for every item),
fade up without a rise beyond 8 px, slow in and slow out, staging (one step moves at a time).
