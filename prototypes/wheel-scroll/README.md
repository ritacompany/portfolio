# Wheel scroll

A page where Chadwick feels a new mouse wheel scroll against today's on the real pages, and records what their mouse sends. Why and what: `docs/motion/wheel-scroll/RESEARCH.md`.

Live page: https://claude.ai/artifact/CbEfukP2ExoKT7Nc4C7e9c (private to Chadwick). What they record is saved with it: `recordings/<row>`, `recordings/while-using`, `tool/state` and `tool/sent`.

- `src/wheel-scroll.js`: the new scroll. This is the file that would go on the site.
- `src/feel-page.js`: runs in each page copy so the tool can talk to it.
- `src/index.html`, `src/app.js`, `src/tool-page.css`: the tool. `vendor/kit/` is the tool starter from the harness repo.
- `node build.mjs` makes `page/` with fresh copies of the site's pages. Home comes from `origin/claude/work-animations` instead (fetch it first), so the laptop, square and phone turn with the laptop and numbers Chadwick sent back there on 29 December. It is not in git.
- `GATES.md` and `checks/`: what was checked and how to check it again. `checks/recordings.json` holds real mouse and trackpad recordings from wheel-gestures (MIT).
