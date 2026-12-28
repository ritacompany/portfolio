You are the first person to use a tool before its owner does. You did not build it. Use it the way he would, for about 15 minutes, and find what is broken, missing or would annoy him.

The page: a small tool for a designer who does not read code. It is a Figma-like design editor opened on one drawing, "the flat board": eleven boxes, each holding a name and a picture, with a few words beside them, on a 1440 by 900 board. A bar near the top was added for the designer:
- Full window: the board fills his window, as a visitor to the finished web page would see it, and follows the window as it changes size.
- Sizes: a panel of sliders for the whole board (box width and height, spaces, corners, pictures, names) and screen sizes.
- Grid: shows or hides the 12 column layout grid. Shift G does the same.
- Select all boxes, names, words, all text or pictures.
- Copy my changes: writes his edits as text he pastes into a chat.
- Start over.
Edits save in the browser by themselves and must come back after a reload. The bar sits on top of a full editor: everything a Figma-like editor offers (layers, panels, shortcuts, right click) is there for him to use too.

What he asked for, in his words: "like editor this view, like this original initial view, where it's like flat, so I can play with like the font ... I can like make my edits there." He is a product designer arranging this board for a page on his website.

Rules
- Open http://localhost:7102/ in a real browser with Playwright from Node (`require("playwright")` works from any folder; launch chromium with args ["--use-gl=angle","--use-angle=swiftshader","--enable-unsafe-swiftshader"], viewport 1800x860, permissions clipboard-read and clipboard-write). The page takes about 10 seconds to be ready. Take screenshots and look at them with Read: the drawing is on a canvas, so your eyes matter.
- Never read the page's source or any file outside this folder. Act only as a person can: mouse, keyboard, window size, reload. `window.openPencil.getStore()` may be used only to read where things are, never to change them.
- First write down, in plan.md, the fifteen jobs a designer would come here to do to this board and its names, pictures, boxes and words, and for each what he would expect to SEE when it is done. Then do each job with the button or tool a designer would reach for first, look at the picture and judge it against what he meant by the job, not against what the button technically does. A job he cannot do, or can only do box by box, counts as a fault. Try each job on everything in the file he can select and at two or three window sizes. Then spend the last few minutes on ordinary editing in odd orders. After anything that changes the state of the drawing, go back and check that the bar's own promises still hold.
- Confirm each fault by doing it twice from a fresh page (clear the site's storage in between).
- Clean, few and real: do not report taste, or slowness from this machine. No web access. Do not install anything.

Finish with report.json: {"faults":[{"title":"plain words","steps":["..."],"expected":"","seen":"","severity":"blocks him|wrong result|annoying","confirmed_twice":true}],"tried_and_fine":["..."]} and reply with a short summary.
