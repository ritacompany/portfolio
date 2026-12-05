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
