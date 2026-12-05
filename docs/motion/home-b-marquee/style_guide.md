# Branch 2 Selected works, marquee: style guide

Kind: live, on the page (a time driven loop on gsap.ticker, the clock Lenis already runs on). Not a clip.
Pattern: a ticker of display type. No pin, no entrance, no stagger, nothing tied to scroll.

Piece: the SELECTED WORKS band on Branch 2's Home (Figma 6581:7455, inside 6581:7267): the words in
Display/96 capitals and the asterisk SVGs between them, ruled underneath. Nothing else on the page changes;
the picture parallax below runs as the parallax session left it (snapshot of commit 6508506).

Proposal: site/dev/home-b-marquee/ (a copy of the parallax proposal page with the marquee and a tuner). On his
yes marquee.js joins site/js/, marquee.css joins site/css/home-b.css, and the band markup stays as it is.

## Reference
- His ask, 5 Dec: "make the selected works be like a marquee", with settings to play with the speed and
  "maybe like spacing between like horizontal elements".
- The band as built today: three words and three asterisks in a row, 65 px apart at 1440 (24 at 390),
  running off the right edge. Its first frame is the marquee's first frame.

## What to take
- An endless sideways loop of the band's own items, at a constant speed (no easing: a marquee that speeds up
  and slows down reads as a carousel).
- One group of today's items is one period. The group ends with the same gap that sits between its items, so
  the seam is just another gap and nothing jumps when the loop wraps.
- Speed set in pixels per second at 1440 and scaled by the type size at smaller widths (64 tablet, 40 phone
  against 96), so the words cross at the same pace for their size everywhere.
- Starting speed 40 px/s. Why: the band is a label, not the content; the pictures under it are. At 40 a word
  and its asterisk (about 1,000 px at 1440) take about 25 seconds to pass, slow enough to read the words
  without following them and calm beside the parallax below. 60 to 80 starts to pull the eye off the
  pictures; under 25 it reads as stalled. The tuner runs 5 to 200 so he can feel both ends.
- Starting spacing 65 at 1440, today's gap, so turning the marquee on changes nothing but the motion.
- Direction left, the way the words read. Right is in the tuner as his call.

## What not to take
- Pause on hover: left out. The band is aria-hidden and not a link; stopping under the pointer would tell a
  visitor it does something when it does not. A pause that eases also costs a second rate curve. If he wants
  it, it is one control.
- Scroll linked speed: not asked for, and it would tie the band to the scroll the parallax already uses.
- A second loop or library: the band moves on gsap.ticker, never its own requestAnimationFrame.
- Fading the edges: today's band runs straight off both sides, which the marquee keeps.

## Widths
- Desktop (1200 up): the spec above, 96 px type.
- Tablet (768 to 1199): 64 px type, 26.7 px/s at the start values, 65 px gaps as today.
- Phone (under 768): 40 px type, 16.7 px/s, 24 px gaps as today. Two copies of the group cover every width
  checked from 390 to 1920; more are added if a band is wider than one period.

## Reduced motion
The band holds still exactly as it is today. Spacing from the tuner still applies.
