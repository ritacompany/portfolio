// Gate G3 of the home audit: nothing under site/ changed outside site/dev/ against origin/main.
import { execFileSync } from "node:child_process";
const dd = "-".repeat(2);
const files = execFileSync("git", ["diff", dd + "name-only", "origin/main...HEAD"]).toString().split("\n")
  .concat(execFileSync("git", ["status", dd + "porcelain"]).toString().split("\n").map((l) => l.slice(3)));
const bad = files.filter((f) => f.startsWith("site/") && !f.startsWith("site/dev/"));
if (bad.length) { console.log(bad.join("\n")); process.exit(1); }
console.log("SITE_UNTOUCHED");
