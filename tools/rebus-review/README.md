# Rebus review

One private page for choosing which version of each rebus board to keep, and how it moves, before the Rebus composer and Rebus interactions become one tool.

- `decisions.json`: the six boards, their versions, what differs and the recommended pick.
- `page.html`: the page. The live interactions are cut in from the interactions page at build time.
- `node shots.mjs <saved boards file> x <built interactions page>` draws every version, then convert the pictures in `dist/shots` to webp.
- `node build.mjs <interactions folder> <harness starter folder>` makes `dist/rebus-review.html`.
- `node check.mjs` works through all 11 decisions, and `--plant` proves the check can fail.

Answers are saved in the page's database as `review/decisions`. The drawn versions stay out of git because some hold cutout photos.
