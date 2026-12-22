# Capacity card in HyperFrames: trial log

Trial, 22 Dec 2026: the approved capacity card clip remade in HyperFrames 0.10.63 with the same picture and
choreography, to see whether UI mockup clips should move over. Style guide and state list are the original's
(docs/motion/capacity-stepper/). Source: site/motion-lab/capacity-demo-hf/. Not on the site.

| | scripts/render.mjs | HyperFrames |
| --- | --- | --- |
| Look | Approved | Matches, apart from motion blur |
| Render, 5.2 s at 60 fps, no blur | 14.2 s (`--sub 1`) | 11.5 to 13.5 s |
| Render with blended blur | 52.4 s, and two digits overlap for one frame on each swap | Not tried |
| Same file twice | Yes | Yes |
| Automatic check | None on the design | Flagged the cursor over the 8, the tiny count line and a short last hold |

Result: no gain in look and no real gain in speed, so mockup clips stay on scripts/render.mjs.

## Round 1
Fresh eyes: 6, 7, 8, back to 7 with clean swaps; no digit pop or card movement.
- P1: 0.35 s to 0.55 s the cursor's entry was not visible in the strips. Not a problem: it starts outside the card and is clipped by its edge, as in the approved clip
- P1: 1.42 s, 1.92 s and 3.36 s the pressed state is faint at phone size. Same tokens as the approved clip, kept
- P1: 2.55 s to 2.70 s the cursor crosses the bottom of the 8. Same path as the approved clip, kept for a fair match
- P2: 1.05 s to 3.90 s hover is faint at phone size
- P2: 2.06 s the Action Items line is hard to read at phone size
