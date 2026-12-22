# Rebus motion sources

Where each reference behind the rebus boards came from and how the original moves. Made 22 Dec 2026.

- `sources.json`: every reference with status, maker, link, evidence, motion note and board numbers. This is the source list.
- `page.html` and `build.mjs`: the private review page. Build with `node build.mjs <harness>/skills/tool-defaults/starter <out>/index.html`.
- `check.mjs`: `data` checks every board has its reference. `page` (with `PAGE_DIR`) checks every clip plays.
- `record.cjs`: records a live site one frame at a time by holding its clock (`node record.cjs <name> <out dir>`), so clips cannot skip. Each clip runs from the section before to the section after.
- `smooth.mjs`: fails a clip that freezes and then jumps. It still flags `buena`, where only the site's own slower video is moving.
- `GATES.md`: what was proven and what was not.

The clips are other people's work, recorded for reference. They live with the private page and are not in git.

Open: the images in Chadwick's Rebus.zip are still in the session "Portfolio: home rebus section layout". That session is waiting for his yes before it pushes them to `claude/rebus-zip-refs`. Nothing from the zip has been compared by eye yet.

GASS Records is a live rebuild inside `page.html`, using the values in its code, with board 51's words or its own. There is no recording: the site's bot check blocks the recorder. A screen recording from a normal browser would fill it.
