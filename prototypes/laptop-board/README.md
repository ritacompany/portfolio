# Laptop style board

Chadwick picks which of the six pictures in the two screenshots of 27 December to build as a 3D laptop. Nothing under `site/` is changed.

- `reference/`: the six pictures, cropped from the screenshots.
- `match/lowpoly.py`: A rebuilt in Blender to match its picture. The camera is solved from the picture's own corners. `match` renders the picture's view, `card` renders the whole laptop with the Mondai mark. `match/backdrop.py` adds the backdrop. `match/lowpoly.blend` opens in Blender.
- `first-attempt/`: six quick versions. Chadwick rejected them on 28 December. They shared one pose and one shape, with about 15 lines of script each.
- `page/src.html` and `build.py`: the board. `page/index.html` is the built file. Picks are kept in the page's database at `board/picks`.

What the rejected round taught: one picture at a time, solve its camera first, copy its parts and proportions, then compare side by side and fix. Do not spread one round over six styles.
