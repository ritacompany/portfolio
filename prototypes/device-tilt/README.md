# Device tilt test

A first look at 3D devices on the case study cards: each device turns a few degrees toward the
cursor and settles back when the pointer leaves. Started 10 Dec 2026. Not on the site; nothing here
is approved.

- `index.html`: the test page (open it from this folder). Tilt is a CSS perspective turn of one render,
  8 degrees side to side, 6 up and down, eased. Off on touch screens and with reduced motion.
- `laptop.webp`: MacBook Pro 14 inch M5 model from Sketchfab, with the Growth Journey window from
  `site/assets/framework/growth-journey@2x.webp` on its screen.
- `phone.webp`: iPhone 17 Pro Max model from Sketchfab, with `site/haven/assets/chat-screen.webp` on its screen.
- `render.py`: the Blender render (pip package `bpy`). It swaps the model's screen for an image and renders
  with a transparent background:
  `python render.py -- <model> <screen object> <screen image> <out.png> <turn degrees> <height degrees> <width> <samples> [noflip noflip]`.
  Screen objects: laptop `tfTbkkzhxqpKRgC`, phone `Object_55` (with `noflip noflip`). `LIGHT` and `EMIT`
  environment variables scale the lights and screen brightness.
- The 3D models are not kept here (12 MB each). Their Sketchfab licenses still need checking before
  anything ships.
