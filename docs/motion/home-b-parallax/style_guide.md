# Branch 2 Selected works, picture parallax: style guide

Kind: live, on the page (scroll scrub through GSAP ScrollTrigger and Lenis). Not a clip.
Patterns from motion-patterns.md: Parallax (between a picture and its frame, never on text). No pin, no
entrance, no stagger.

Piece: the two pictures in Branch 2's Selected works on Home (Figma 6581:7267): Haven bottom left
(6581:7274), Mondai top right (6581:7279). Nothing else on the page moves.

Proposal: site/dev/home-b-parallax/ (a copy of the Home page with the effect and a tuner). When he says
yes it moves into site/js/home-b.js, site/css/home-b.css and site/index.html, with ScrollTrigger at
site/vendor/ScrollTrigger-3.13.0.min.js.

## Reference
- His other account's spec, ritacompany/swipe main, `code/parallax-images.md` (commit adafd78, 5 Dec):
  the details.so Vault "Parallax Images" effect. Each picture sits in a frame that clips it and slides
  down inside it as the page scrolls, so the picture moves slower than the page.
- His ask, 5 Dec: build the motion on Branch 2's Selected works and tune it until it feels right.

## What to take
- Haven, exactly as the spec: the picture scaled 1.19 from its bottom centre, moving from 0 to 19 percent
  of its height while the frame crosses the screen (frame top at screen bottom to frame bottom at screen
  top), tied straight to scroll with no easing (`scrub: true`, `ease: "none"`).
- Mondai, the same drift in the frame: 0 to 19 percent of the frame's height over the same range, no
  easing. No scale: the laptop is a cutout whose art already overhangs the frame by 27 percent above, so
  the drift can never open a gap, and scaling would make the laptop 19 percent bigger than he drew it.
  Starting at 0 keeps the laptop's top edge clear of the frame at the start of the drift; a centred drift
  (minus 9.5 to plus 9.5) would cut it for the first part of the scroll.
- The effect owns the transform of the moving layer. Hover keeps its 1.035 zoom on an inner element.
- One loop: Lenis runs on gsap.ticker and tells ScrollTrigger about every scroll. Lenis keeps Branch 2's
  values (lerp 0.1, wheel 1).

## What not to take
- The demo gallery (black page, Scroll down, scattered tiles): a showcase choice, not this page.
- The CDN script tags: GSAP and ScrollTrigger are served from the repo.
- `loading="eager"` on Haven: the frame has a reserved size and the picture is far down the page, so it
  stays lazy.

## Widths
- Desktop (1200 up) is the spec.
- Tablet (768 to 1199) and phone (under 768) keep the same values. The frames are sized by the layout, so
  the drift scales with them: on a 390 phone Haven drifts about 78 px over about one and a half screens,
  which reads as gentle. On touch, Lenis does not smooth, so the drift follows the finger exactly.

## Haven picture until the expand lands
The frame always shows 1/1.19 of the picture. The expanded Haven file (the other chat) is 1.19 times the
size with his original centred, so at the midpoint of the scroll the frame shows exactly his composition.
That file replaces site/assets/home-b/haven-card.webp with no code change. Until then the current picture
loses about 8 percent on each side.

## Reduced motion
Nothing moves with scroll and Lenis is off. Haven sits at the midpoint still (scale 1.19, 9.5 percent
down), the state the motion argues for: with the expanded file that is exactly his composition. Mondai
sits as drawn.
