# Device tilt test

3D devices on the case study cards: each device turns toward the cursor and settles back when the
pointer leaves. Started 10 Dec 2026. Not on the site; nothing here is approved.

## Current: live 3D (`index.html`)
- Both devices are real 3D models drawn with three.js, so they turn and show their sides.
- Laptop: 16 inch MacBook Pro M3 Pro, space black (Sketchfab), with the Growth Journey window from
  `site/assets/framework/growth-journey@2x.webp` on its screen.
- Phone: iPhone 17 Pro Max (Sketchfab), with `site/haven/assets/chat-screen.webp` on its screen.
- Sliders sit in the shared edit panel (`site/dev/preview/edit-panel.js`, copied beside the page when
  published): turn range, follow speed, grow on hover, cursor reach, each device's resting pose (turn,
  tip toward you, lean sideways; dragging a device sets it too, Shift to lean), camera height,
  size, glare, shine, body light, screen brightness and what happens when the pointer leaves (drifts
  slowly back to its resting pose by default, or stays where it is).
- Published as the "Device tilt test" artifact. The models are uploaded to it as assets; the page loads
  `laptop.glb` and `phone.glb` from this folder when served on localhost.
- `export.py` makes those files (pip package `bpy`): it swaps the model's screen for an image and
  writes a web 3D file: `python export.py -- <model> <screen object> <screen image> <out.glb>`.
  Screen objects: space black laptop `eVdSUYIqmtLvNwc`, phone `Object_55`.
- The 3D models and exported files are not kept here (3 to 13 MB each). Their Sketchfab licenses still
  need checking before anything ships.

## Earlier: flat picture (`flat/`)
The first pass tilted one rendered picture with CSS. It read as the picture warping rather than the
device turning, so the live 3D version replaced it. `render.py` made those pictures in Blender.
