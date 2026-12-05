# Branch 2 Selected works, marquee: state list

A time driven loop. Offset x runs from 0 to one period P (one group: three words, three asterisks and their
gaps; about 2,981 px at 1440, 2,201 at 768, 1,216 at 390) and wraps.

- t 0 (load): x 0. Every word and asterisk where today's page has them; the first word starts at the left edge.
- Running: x grows at speed times type size over 96 pixels per second; the track slides left (right when the
  direction is right). The band edge to edge at every moment; the rule under it never moves.
- Wrap: x reaches P and returns to 0. The frame at P and the frame at 0 are the same picture, so no seam.
- Off screen: the loop pauses while the band is more than 100 px outside the screen and carries on from where
  it stopped.
- Resize: the period is measured again and the same phase is kept, so the words do not jump.

Tuner states
- On off: off returns the band to x 0, today's band.
- Spacing: changes the gap between every item and at the seam together; the period grows or shrinks with it.

Reduced motion
- x 0 held. Nothing moves.
