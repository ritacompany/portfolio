// Fails unless every row of a motion state list says which of his words it comes from.
// Usage: node scripts/motion-check-source.mjs docs/motion/<piece>/state_list.md
// The table needs a "From his words" column; each row holds a quote of his or the word "added".
import { readFileSync } from "node:fs";
const f = process.argv[2];
const lines = readFileSync(f, "utf8").split("\n").filter((l) => /^\|/.test(l));
const head = (lines[0] || "").split("|").map((c) => c.trim().toLowerCase());
const col = head.indexOf("from his words");
if (col < 0) { console.log("FAIL: no 'From his words' column"); process.exit(1); }
const rows = lines.slice(2);
const bad = rows.filter((r) => { const c = (r.split("|")[col] || "").trim(); return !(/"[^"]+"/.test(c) || /^added\b/i.test(c)); });
if (!rows.length || bad.length) { console.log(`FAIL: ${bad.length} of ${rows.length} rows not traced to his words`); process.exit(1); }
console.log(`SOURCE PASS ${rows.length} rows`);
