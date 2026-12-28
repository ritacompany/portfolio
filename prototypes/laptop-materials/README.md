# Materials on the laptop

Chadwick asked on 28 December what materials and textures could do for the laptop. This shows their own laptop, in the shape saved in the designer that day (`settings.json`), in nine materials. Nothing under `site/` is changed.

- `render.py`: one laptop in one material, in Blender. It takes its shape from `prototypes/laptop-designer` (branch `claude/laptop-designer`), so give it that folder.
- `get-textures.sh`: downloads the five scanned textures. They are CC0, from ambientCG and Poly Haven. The other four materials are settings only.
- `page/src.html`, `build.py` and `check.cjs`: the page and its check. Likes are kept in the page's database at `board/materials`.

What it showed: at the size of the card, shine, colour and big patterns survive and fine texture does not. Light changes the result as much as the material.
