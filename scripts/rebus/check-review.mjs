// Round 7 redo: a reviewer who did not draw the board compared it with its reference, item by item, against the
// anatomy list in docs/rebus/ROUND7-REDO.md. Passes only when every board has a verdict file in docs/rebus/review/
// with one entry per anatomy bullet, every entry "yes", and the verdict is newer than the board file.
// Prints "review ok".
import { readFileSync, existsSync, statSync } from "node:fs";
import { resolve, join } from "node:path";
const here = (p) => resolve(new URL(p, import.meta.url).pathname);
const doc = readFileSync(here("../../docs/rebus/ROUND7-REDO.md"), "utf8");
const boards = {};
for (const part of doc.split(/^### /m).slice(1)) {
  const m = part.match(/^\d+ (\w+), from/); if (!m) continue;
  boards[m[1]] = (part.match(/^- /gm) || []).length;
}
const bad = [];
if (Object.keys(boards).length !== 9) bad.push(`${Object.keys(boards).length} boards in the anatomy list, want 9`);
for (const [b, n] of Object.entries(boards)) {
  const f = here(`../../docs/rebus/review/${b}.json`);
  if (!existsSync(f)) { bad.push(`${b}: no review`); continue; }
  const v = JSON.parse(readFileSync(f, "utf8"));
  const board = here(`../../docs/rebus/canvas/project/${b}.dc.html`);
  if (statSync(board).mtimeMs > statSync(f).mtimeMs) bad.push(`${b}: board changed after its review`);
  if (!Array.isArray(v.items) || v.items.length !== n) bad.push(`${b}: ${v.items?.length ?? 0} items reviewed, anatomy has ${n}`);
  for (const it of v.items || []) if (it.verdict !== "yes") bad.push(`${b}: "${String(it.item).slice(0, 60)}" is ${it.verdict}${it.note ? ": " + it.note : ""}`);
}
if (bad.length) { console.log(bad.join("\n")); process.exit(1); }
console.log("review ok");
