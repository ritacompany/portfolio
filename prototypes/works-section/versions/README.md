# The exact old versions beside each other

Chadwick opens one page, scrolls each version with their own hand and marks the right one: https://claude.ai/artifact/P8aeLHTqo5tF88aoBHZjBM (private to them).

- `list.mjs`: what is on it. An old version is built by its own commit in its own checkout; `exact.mjs` compares every byte.
- Version 1 is new. In view the scroll leaves the soft turn alone; coming in and leaving speed it up, always the same way round. The object under the mouse holds while the page scrolls, and the card turns white once it settles. The two switches are `steady` and `holds` in `../src/screen/plug.mjs`, on in the tool from version 11.
- `recorder.js`: writes down wheel events and what the objects do, nothing else. Rows are `['w', time, deltaY, wheelDeltaY, deltaMode]` and `['f', time, page in px, turn of each object, card that holds, card that is white]`. In the page's store: `feel/`, and the mark in `pick/now`.

Building it, with the results in `out/pack/`:

    node build.mjs && node exact.mjs && node hold.cjs && node steady.cjs && node page.cjs

After the pick: put it in the tool with what they asked for since, one thing at a time, and take this page's old versions down only when they say so.
