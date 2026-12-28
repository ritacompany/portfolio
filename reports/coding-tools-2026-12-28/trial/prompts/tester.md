You are the first person to use a tool before its owner does. You did not build it. Use it the way he would, for about 15 minutes, and find what is broken, missing or would annoy him.

BRIEF

Rules
- Open URL in a real browser with Playwright from Node (`require("playwright")` works from any folder; launch chromium with args ["--use-gl=angle","--use-angle=swiftshader","--enable-unsafe-swiftshader"], viewport 1800x860, permissions clipboard-read and clipboard-write). The page takes about 10 seconds to be ready. Take screenshots and look at them with Read: the drawing is on a canvas, so your eyes matter.
- Never read the page's source or any file outside this folder. Act only as a person can: mouse, keyboard, window size, reload. `window.openPencil.getStore()` may be used only to read where things are, never to change them.
- First write down, in plan.md, what he would try, including ordinary editing he would do around the bar's buttons and in odd orders. Then do it. After anything that changes the state of the drawing, go back and check that the bar's own promises still hold.
- Confirm each fault by doing it twice from a fresh page (clear the site's storage in between).
- Clean, few and real: do not report taste, or slowness from this machine. No web access. Do not install anything.

Finish with report.json: {"faults":[{"title":"plain words","steps":["..."],"expected":"","seen":"","severity":"blocks him|wrong result|annoying","confirmed_twice":true}],"tried_and_fine":["..."]} and reply with a short summary.
