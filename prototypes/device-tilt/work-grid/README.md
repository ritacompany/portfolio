# Devices in the work grid

`devices-grid.js` puts the 3D laptop and phone into the Framework and Haven squares of the work grid,
version C (PR 102, `site/dev/work-grid/c/`). The preview page is that version's own HTML and CSS with this
script, the shared edit panel and the site cursor added. Model urls point at assets uploaded to the preview
artifact; on localhost it reads `/dev3d/<kind>.glb`.

Light and dark tabs at the top switch between version C and its dark version. Sliders: size of both devices, laptop size, phone size, grey square on or off, the
resting pose and the hover behaviour. The panel gets the system pointer back, since the site cursor hides it
and draws its own under the panel. Nothing under `site/` is changed.
