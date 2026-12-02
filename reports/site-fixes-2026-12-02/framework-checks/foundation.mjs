// A6: the five Pathways diagram starts before all of it is on screen (it used to wait until its bottom was
// 5 percent up the screen) and finishes before its top passes the middle, at a normal and a fast pace.
import { timing } from "./run.mjs";
let ok = true;
for (const pace of ["normal", "fast"]) {
  const out = timing(pace, "--node", "5812:16512");
  process.stdout.write(`${pace}\n${out}`);
  if (!out.includes("REVEALS_OK")) ok = false;
  const m = out.match(/START 5812:16512: top (-?\d+)px, bottom (-?\d+)px, screen (\d+)px/);
  if (!m) { ok = false; console.log("no start recorded"); continue; }
  const [, , bottom, vh] = m.map(Number);
  if (!(bottom > vh * 0.95)) { ok = false; console.log(`started only once its bottom was at ${bottom}px of ${vh}px`); }
}
if (ok) console.log("FOUNDATION_OK");
