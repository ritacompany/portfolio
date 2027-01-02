# Laptop, between real and pixel

Chadwick wants the laptop already on the Framework card changed so its style sits between pixel and the realistic look it has now. His words, 28 December: "something that stylistically was in between pixel and like more of a realistic" look, and "not to copy these designs". The six pictures he sent were only suggested directions. Nothing under `site/` is changed.

- `between/looks.js`: redraws the site's own laptop in four ways, on top of the card's normal render. A is pixel surface, B dotted light, C stepped shape and D low resolution.
- `between/voxels.js`: C's body, built from small steps measured off the real model.
- `between/shoot.cjs`: opens the real home page with a look switched on and saves pictures. `node shoot.cjs <folder> <looks> <hover steps>`.
- `between/check.cjs` and `between/GATES.md`: the checks.
- `page/src.html` and `build.py`: the board. `page/index.html` is the built file. The pick is kept in the page's database at `board/between`.

Not tested yet: how smoothly the looks run on a real graphics card.

Earlier rounds, all rejected and kept for reference:

- `first-attempt/`: six different laptops.
- `match/`: one of the pictures copied exactly.
- `styles/`: one laptop drawn in the six picture styles. Its board is in `styles/board/`.
- `reference/`: the six pictures.
