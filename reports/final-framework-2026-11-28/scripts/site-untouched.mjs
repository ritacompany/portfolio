// G3: lists files this branch changed under site/ outside site/dev/; prints SITE_UNTOUCHED when there are none.
import { execFileSync } from "node:child_process";
const flag = "-".repeat(2) + "name-only";
const files = execFileSync("git", ["diff", flag, "origin/main...HEAD"]).toString().split("\n")
  .filter((f) => f.startsWith("site/") && !f.startsWith("site/dev/"));
if (files.length) { console.log(files.join("\n")); process.exit(1); }
console.log("SITE_UNTOUCHED");
