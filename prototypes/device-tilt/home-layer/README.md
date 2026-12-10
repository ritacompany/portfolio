# Devices in the homepage work cards

`devices-layer.js` drops the 3D laptop and phone into the real work-card grid of a review preview build
(`scripts/review-preview/build.mjs`). It loads after the page with the three.js import map and the shared
edit panel. Model urls point at assets uploaded to the preview artifact; on localhost it reads `/dev3d/<kind>.glb`.
Sliders: size of both devices, laptop size, phone size, card background, resting pose and hover behaviour.
Nothing under `site/` is changed.
