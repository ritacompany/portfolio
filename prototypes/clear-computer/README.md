# The clear computer

A 3D copy of the clear desktop computer in the photo Chadwick sent on 28 December, modelled in Blender. Two things differ from the photo on purpose: the screen is flat and modern in shape (the laptop's 1.52 to 1) and shows the card's own picture, and the brand name is left off. He asked for the right control panel to go so the screen could be bigger, so it now fills the front (40 by 26.4 cm). After rendering, everything except the screen is given the photo's faded tones: soft warm blacks and a flat grey backdrop, set from colours measured in the photo.

- `computer.py`: builds and renders it. `python computer.py <laptop-designer folder> out.png size=1470 samples=48 tex=<textures folder>`, with `spin`, `tip`, `close` and `aim` to move the camera. The textures folder comes from `../laptop-clear/real/textures.py`. Needs `pip install bpy`, the `prototypes/laptop-designer` folder from branch `claude/laptop-designer`, and it borrows shapes and materials from `../laptop-clear`.
- `page/`: the version you turn by hand, on black, white or grey: 48 angles for each. `node build.mjs <folder of angles>` makes it from `src/page.html`. The angles come from `computer.py ... size=660 samples=18 stage=black|white|grey frames=48`.
- `turn.cjs`: proves that page works.
- `check.py`: proves the screen in a picture is the card's picture.
- `pictures/`: the matched view, a second angle and a close-up.

Light is traced through thick clear plastic (it bends light like acrylic, 1.49), so what is behind it shows through properly. That is too heavy to draw live in a browser, so the page turns through pictures of every angle.

The keyboard is a full 87 key layout at real size: 1.905 cm from key to key, each row cut to its own height and slope, dished tops, printed letters and switches underneath, sunk into the case. He said the first one felt like a keychain. Its keys were 3 cm wide, all one shape and blank, which made the whole machine look tiny.

Key colours: `keys=mixed|white|grey|black` (pictures of each in `pictures/keys/`), and `bold=.95` sets how heavy the print is.
