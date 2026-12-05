# Branch 2 Selected works, Mondai drift versions: style guide

Kind: live, on the page (a scroll scrub through GSAP ScrollTrigger and Lenis). Not a clip.
Pattern from motion-patterns.md: parallax between a picture and its frame. The piece travels by design: the
laptop and chair move inside a fixed frame as the page scrolls. No entrance, no pin.

Piece: the Mondai picture in Branch 2's Selected works (Figma 6581:7279): the laptop on its chair, a cutout
standing in a frame lit from the top. Haven keeps the parallax proposal's spec. The SELECTED WORKS marquee is
off on this page (his ask, 5 Dec: "get rid of the rotating banner for now"); its proposal stays in
site/dev/home-b-marquee/.

Proposal: site/dev/home-b-mondai/ (the Home page with the versions and a tuner).

## Reference
- His notes on the first proposal, 5 Dec: the laptop and chair move down too much and something feels weird;
  try the top of the laptop and chair starting under the top of the frame, so it moves into place and does not
  go as low; make them slightly bigger.
- The first proposal (docs/motion/home-b-parallax/): 0 to 19 percent of the frame's height downwards, size 1.
  The laptop's top starts 23 px under the frame's top at 1440 and ends 115 px under it: 92 px of fall, all of it
  below where he drew it.

## What to take
- Every version starts with the laptop's top hidden under the frame's top and moves down into the place he
  drew, so the drift reads as arriving, not sinking.
- Bigger: 1.08 times, grown from the laptop's top edge so the size never changes where the top lands. The
  chair's foot stays cut by the frame's bottom.
- Straight with scroll, no easing, the same as Haven.

## The versions
- A, tuck in and land: 12 percent of the frame's height above as drawn when the frame enters, exactly as drawn
  when it leaves the top. 58 px of travel at 1440, never below his drawing.
- B, land mid screen and hold: the same start, but in place when the frame's middle reaches the screen's
  middle, then still. Motion only while the picture arrives; it sits as drawn while it is read.
- C, small swing: 8 percent above to 4 percent below, as drawn two thirds of the way through. The least
  travel above the line, a little below it.
- Today's proposal stays in the list to compare.

## What not to take
- Scaling from the bottom or the middle: it moves the laptop's top as the size changes, so the landing line
  drifts with the size slider.
- An eased landing on B: a curve that slows into place reads as an entrance animation, which the page does not use.

## Widths
The same percentages at every width, since the frame sets the distance: about 56 px of travel on a 390 phone
for A. On a phone and tablet the frame is already on screen at load, so the drift starts part of the way in.

## Reduced motion
Nothing moves with scroll. Mondai sits as drawn at the version's size; Haven at its midpoint.
