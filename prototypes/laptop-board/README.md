# Laptop style board

Six laptops for the Framework card, each modelled in Blender on one of the pictures in Chadwick's two screenshots of 27 December. They replace the coded attempts in `prototypes/laptop-styles/`. Nothing under `site/` is changed.

- `reference/`: the six pictures, cropped from the screenshots.
- `blender/styles.py`: models, lights and renders one style. `blender/finish.py`: turns C's shading into dots, adds E's grain and draws F as pixels.
- `blender/*.blend`: the six models, to open in Blender.
- `page/src.html` and `build.py`: the board. `page/index.html` is the built file.

Render again: `python styles.py <style> <folder> <0 or 1>` for each style at rest and hovered, then `python finish.py <folder> page/img`, then `python3 build.py`. It needs `pip install bpy numpy pillow`.

The hover is two pictures per style for now. The picked style gets a full turn. Picks are kept in the page's database at `board/picks`.
