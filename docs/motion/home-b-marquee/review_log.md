# Branch 2 Selected works, marquee: review log

## Round 1
Captures: real browser recordings at 1440 and 390 (output/motion/home-b-marquee-1440.mp4, -390.mp4, 8 s each,
no dropped frames) with motion-review sheets; live-capture on the served proposal page (LIVE_CAPTURE_CLEAN: no
layout shift, nothing moves under reduced motion); a strip of quarter second steps straddling the loop wrap at
1440 and 390 (output/motion/home-b-marquee-wrap/wrap-strip.png). Measured by scripts/check-home-b-marquee.mjs:
copies fit one period apart to under 0.05 px with the seam gap equal to the inner gap at three widths, the band
fills the screen at five widths and through a resize, speed within 5 percent of the setting, today's positions
and gaps kept at the start values.

Fresh eyes: a constant, even leftward drift off both edges at both widths with no pop, stutter, clipping or
shift, and reduced motion holds still; asked for evidence of the wrap and thought 40 px/s reads faint at 1440.

Mine
- P1: 390, any time: at 16.7 px/s the phone band is calm to the point of near stillness; a whole word is rarely
  on screen. Kept: the pace matches desktop for its type size, and the tuner's speed scales the phone with it.
  His feel decides.
- P2: proposal page only, right edge at 390: the tuner's tab rail covers the band's last 40 px. Not shipped.
- P2: the band sits flush to the left edge at rest with no gutter, as today's design does.

Fresh eyes
- P1: wrap never captured (the period takes about 74 s). Fixed this round: the wrap strip shows the slide
  carrying straight through x 0 at both widths, and the seam check measures the fit.
- P1: first paint arrives in one frame in the recording. The browser's first paint, not the marquee, which has
  no entrance by design.
- P1: 40 px/s reads as a slow drift, not a ticker, at 1440. Kept on purpose (style guide, starting speed);
  55 to 60 is where to try next on the tuner, his call.
- P2: no left gutter at rest; a word is rarely whole at 390; the stepped capture's vertical rise is the
  harness scroll; empty space above the band in the recording; the asterisk is dimmer than the words by design.

No P0 open.
