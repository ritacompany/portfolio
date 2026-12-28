# Graphic style board

Chadwick picks a graphic style for the site's 3D objects, starting with the laptop on the Framework card. The styles come from the two screenshots of 27 December. Nothing under `site/` is changed.

The laptop is the same in every option. `styles/keys.json` and the numbers in `styles/styles.py` are measured from `site/assets/work/laptop.glb`: footprint, lid, 78 keys, trackpad and notch, in a pose close to the card's. Only surface, light, colour and drawing treatment change. B and E merge the keys into fewer, fatter ones.

- `styles/styles.py`: `python styles.py <style> <folder> <picture|green>` renders one style. It needs `pip install bpy numpy pillow`.
- `styles/finish.py`: `python finish.py <folder> page/img` adds C's dots, E's grain, F's pixels and the shadow fade.
- `page/src.html` and `build.py`: the board. `page/index.html` is the built file. Picks are kept in the page's database at `board/styles`.
- `reference/`: the six pictures.
- `match/`: style A rebuilt to copy its picture's own laptop. Useful as proof, not what was asked.
- `first-attempt/`: six different laptops, rejected on 28 December.

His correction, 28 December: "the point isnt the laptop. its the styles". Hold the object still and change only the style.
