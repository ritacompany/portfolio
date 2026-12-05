# Branch 2 Selected works, picture parallax: state list

A scroll scrub. Progress p runs 0 to 1 for each frame: 0 when the frame's top meets the bottom of the
screen, 1 when its bottom meets the top. Haven and Mondai each have their own p.

Haven (picture layer, origin bottom centre)
- p 0: scale 1.19, 0 percent down. The picture's bottom sits on the frame's bottom; 19 percent hangs above.
- p 0.5: scale 1.19, 9.5 percent down. The picture overhangs the frame by 9.5 percent on every side: with
  the expanded file, his exact composition.
- p 1: scale 1.19, 19 percent down. The picture's top sits on the frame's top.

Mondai (art layer, no scale)
- p 0: 20 percent higher than drawn (his lift). The laptop's top edge 15 percent above the frame's top.
- p 0.5: 9.5 percent of the frame's height lower; the laptop's top edge 6 percent above the frame's top.
- p 1: 19 percent lower; the laptop's top edge just inside the frame. The art's top is still above the frame; the gradient behind never changes.

Hover (both, any p)
- The picture inside the moving layer eases to 1.035 over 0.9 s (expo out) and back; the drift keeps going.

Reduced motion
- Haven held at its p 0.5 state, Mondai at its lift. Nothing moves with scroll.
