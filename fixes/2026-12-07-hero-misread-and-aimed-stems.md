# Fix: hero round 9, a guessed yes to color and stems still aimed at heads, not grown

Status: not verified

## Evidence
Bad output: after his message "Yeah, I get like, yeah, add the other ones now to that one" I replied "Reading that as yes to color" and colored C. His reply (7 Dec): "Reading that as a yes, the color, are you crazy? That's not what I said at all." and "I literally said, I wanted the flowers on the left to be the vein flower." Render: rounds/2026-12-06-round9/c.png and c-color.png. The lower right periwinkle ruffle turns 68 degrees away from its stem on screen; the low left burst meets its head from the side (56 degrees off up).
Expected: veined blooms on the left pipe instead of the small bursts; stems that rise and carry their heads, with each head facing the way its stem points.

## Chain
Input: his words were there in full (feedback-2026-12-07.md).
Instruction: the standing rules say to list every ask and to say what you are narrowing to before doing it. BRIEF.md says natural, never robotic.
Loaded: yes, the standing rules are injected every turn.
Conflict: the closing box question in the previous turn ("Is C ready for color now?") primed "Yeah" as a yes to that box. My own 25 to 65 degree angle rule pushed heads to face sideways while their stems stayed upright.
Enforcement: nothing stops a guess on an unclear message. The stem checks measured bend, kinks and parallel arrival, never whether a head faces along its stem.
Check: a check on the head's on-screen tilt against its stem tip, and on stems that meet their head from the side. Neither existed.

## Causes
- Cause 1: heads are placed and faced first, then growPts (round 8's bezier) bends a stem to reach each one. | For: the periwinkle ruffle at [3.15,2.2] faces [.5,.2,.75] while its stem rises nearly straight up, 68 degrees apart on screen. | Against: the 3D stem does end along the face, so 3D checks passed it.
- Cause 2: I acted on an unclear message by matching it to my own last question. | For: "Yeah" answered the box only in my reading; the rest of his message was about the left flowers. | Against: none.
History: 3 Dec fix (fixes/2026-12-03-hero-robotic-straight-lines.md) added bend and variety checks; the same robotic look came back in a new form because no check looked at head against stem.
Chosen cause: both. Cause 1 makes the picture wrong; cause 2 sent the wrong work.

## Layer
Layer: 2
The stems are fixed at the source: check.mjs gains a grown check that fails heads turned away from their stems. The misread is layer 6.
Why not earlier layers: layer 1, nothing to remove. Layer 3 and 4 for the misread: a hook cannot tell whether a message is clear.
Replaces: no line; the read back already exists in the standing rules and was skipped. Not verified until a fresh run.

## Check
Check: node check.mjs grown stats- c (in rounds/2026-12-06-round9)
Result on bad output: FAIL. "c ruffle bloom 2 turns 68 deg away from its stem on screen; c burst 4 meets its head from the side (56 deg off up)" and three more.

## Change
Files changed: prototypes/hero-sketch-reference/rounds/2026-12-06-round9/check.mjs (grown mode)
Instruction lines: +0 / -0
Net growth reason: n/a

## Verification
Fresh run: not done. The next round must grow each stem first and set each head along its stem tip, then pass node check.mjs grown.
Before: c.png, 5 grown failures.
After: rounds/2026-12-06-round9/d.png, version D built with grow() (stem first, head on its tip).
Check result after: node check.mjs all stats- d prints ALL_OK, grown included; node control.mjs prints CONTROL_FAILS_OK. Run in the same context that made the fix, so this is not the fresh run.
Second case: not run.
Enforcement test: n/a

## Report
Unverified: no fresh context run yet, and his own look at D is still to come. He confirmed the read back of his asks before the redraw.
