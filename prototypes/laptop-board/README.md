# Laptop styles

Chadwick wants the laptop on the Framework card to sit between pixel art and the realistic look it has now, using the range of styles in the six pictures they sent. Nothing under `site/` is changed.

Their notes on 28 December, which hold for any next round:

- The picture on the screen never changes with the style.
- The last round (`between/`) was "super pixel heavy" with "nothing in between". Use the different styles in the pictures.
- Make them in Blender.
- They want sliders for every dimension. That is a separate piece of work in `prototypes/laptop-designer/`, on branch `claude/laptop-designer`.

What is here:

- `blender/laptop.py`: the laptop in six finishes, modelled from the real one's measurements with all 78 keys. `python laptop.py <finish> <folder> <black|colour> [samples] [size]`, after `pip install bpy numpy pillow`.
- `blender/kit.py`: the shapes, materials and lights it uses.
- `blender/finish.py`: dots for E, grain for clay, the darker black and the shadow fade. The screen is masked out of all of it.
- `blender/check.cjs` and `blender/GATES.md`: the checks, including one that reads the screen back out of every render and compares it with the site's own picture.
- `page/src.html` and `build.py`: the board. `page/index.html` is the built file. The pick is kept in the page's database at `board/six`.
- `reference/`: the six pictures.

Earlier rounds, all rejected and kept for reference: `first-attempt/`, `match/`, `styles/` and `between/`. `styles/keys.json` is still used.
