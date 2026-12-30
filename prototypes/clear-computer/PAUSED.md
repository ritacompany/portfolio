# On pause: the clear computer

Paused on 29 December. Chadwick thinks it is really cool but is not using it right now. Keep all of it, every key colour included, so it can be tried later. Do not delete or tidy away this folder.

**What is here**
- `pictures/keys/`: white, grey and black keys, whole computer and close up, plus `all-three.webp` side by side.
- `pictures/front.webp` and `close-up.webp`: the white and black mix. `other-side.webp` is older and shows the first keyboard.
- `clear-computer.blend`: the finished 3D object with white keys. Opens in Blender with everything packed inside.
- `page/`: the version you turn by hand, on black, white or grey. Also at https://claude.ai/artifact/FuQLhvwKDgj3fnTmZsgxbN (private to him). It still shows the first, chunky keyboard.
- `computer.py` and `kit/`: everything needed to build it again. It also reads `../laptop-clear/clear.py`, `../laptop-clear/real/laptop.py`, `../laptop-clear/settings.json` and `site/assets/work/laptop-screen.webp`, so keep those.

**To pick it up again**
1. He chooses the keys (white, grey, black or the mix) and the background it will sit on. Claude's pick was white keys.
2. `pip install bpy==5.3.1 numpy pillow skia-pathops`
3. One picture: `python computer.py kit out.png keys=white size=1200 samples=22`
4. All the angles: `python computer.py kit turn/black.png keys=white stage=black frames=48 size=660 samples=24`, then the same for `white` and `grey` with `samples=18`. About 20 minutes each.
5. `node build.mjs turn`, then `node turn.cjs` to check it, then update the page above.
