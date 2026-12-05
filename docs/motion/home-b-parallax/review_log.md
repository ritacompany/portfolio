# Branch 2 Selected works, picture parallax: review log

## Round 1
Captures: scroll renders of the section at 1440 and 390 (output/motion/home-b-parallax-1440.mp4, -390.mp4),
close element clips of each frame at both widths, live-capture on the served proposal page (LIVE_CAPTURE_CLEAN:
no layout shift, no cut text, still under reduced motion, hover responds in 33 ms and grows 3.5 percent).
Measured by scripts/check-home-b-parallax.mjs: Haven matches the spec at 21 scroll positions on three widths,
Mondai drifts 0 to 19 percent with the laptop never cut, a stand in expanded file shows no margin at the midpoint.

Fresh eyes: no gaps, pops or clipping beyond the known Haven crop and reduced motion holds still; the drift reads faint at both widths, Mondai most of all.

Mine
- P1: Haven, all widths, ends of the scroll: the 1.19 zoom trims about 8 percent each side of the current picture (phone body at the left edge, cable tail at the top). Fixed by the expanded file from the other chat; a file swap, measured by the swap check. Not fixed here by design.
- P2: 390 and 1440, frame leaving the top: the site's fixed navbar passes over the picture. The page, not the motion.
- P2: Mondai at 1440 reads quieter than Haven: same 19 percent of frame height, on a darker picture.

Fresh eyes
- P1: Mondai and Haven, all widths: the drift is subtle and needs a deliberate look. Kept at the spec's 19 for him to feel first; the tuner's Travel slider shows any other value side by side with Spec values one click away. A change waits for his feel, not my guess.
- P1: Haven ends: the documented 8 percent trim (same as mine above).
- P2: hover zoom too small to see at contact sheet scale; measured 3.5 percent by live-capture, unchanged from today.
- P2: navbar over the frame on the way out, and the SELECTED WORKS band under the transparent navbar: the page, not the motion.
- P2: Mondai frame's lit top reads as a lighter slab: by design.

No P0 open.

## Round 2
After his 5 Dec notes: the Haven picture replaced by the expanded file (AI margin, his pixels in the centre) and
Mondai lifted 20 percent. Re-rendered both scrubs and the close clips; live-capture clean.

Fresh eyes: two joins in the Haven margin read as broken cable (a notch at the top crossing, a line across the cable at the right crossing), faint tone steps in the margin, Mondai's laptop lid clipped by the lift and Mondai's drift faint at 1440.

- P0: Haven top join, cable crossing: a notch in the cable where the AI cable meets his a pixel or two off.
- P0: Haven right join, cable crossing: a thin light line across the cable at the join.
- P1: Haven margin: faint tone steps along the bottom and side joins, visible only on a bright screen at 2x.
- P1: Mondai, all widths and reduced motion: at his 20 percent lift the laptop's top edge is cut by the frame until late in the drift. His request, shown to him with the Lift slider to lower it.
- P1: Mondai at 1440: drift reads faint (same 19 percent as Haven on a darker picture). His Travel slider.
- P2: navbar over frames on the way out: the page.

## Round 3
Fix: his outer 12 px now blend into the AI margin on a cosine ramp so the cable bends instead of stepping, and the
margin tone match spans the whole margin instead of fading in 24 px. Inside that 12 px band every pixel is his.
A further try (smoothing the dark AI ground) cut the cable glow at the join and was reverted.

Fresh eyes: no notch, step or line across the cable at either crossing and no invented objects; only low contrast tone and grain differences in the dark ground, worst along the bottom join, visible when hunting at 2x.

- P1: Haven margin, bottom join: faint tone and grain step in the near black ground, 1 to 2 levels out of 255.
- P1: Mondai lift and faint 1440 drift, as round 2: his to set on the tuner.
- P2: faint purple haze at the top edge of the margin near the cable, very low contrast.

No P0 open.
