// Every reveal in one section finishes before its top passes the middle, at a normal and a fast pace.
//   node section-both.mjs "Action item"
import { timing } from "./run.mjs";
const sec = process.argv[2];
let ok = true;
for (const pace of ["normal", "fast"]) {
  const out = timing(pace, "--section", sec);
  process.stdout.write(`${pace}\n${out}`);
  if (!out.includes("REVEALS_OK")) ok = false;
}
if (ok) console.log("SECTION_OK");
