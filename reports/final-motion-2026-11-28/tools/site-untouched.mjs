// G3 oracle: no file under site/ outside site/dev/ differs from origin/main (committed or not).
import { execSync } from "node:child_process";
const run = (c) => execSync(c, { encoding: "utf8" });
const files = (run("git diff --name-only origin/main...HEAD") + run("git diff --name-only") + run("git ls-files --others --exclude-standard")).split("\n");
const bad = files.filter((f) => f.startsWith("site/") && !f.startsWith("site/dev/"));
if (bad.length) { console.log(bad.join("\n")); process.exit(1); }
console.log("SITE_UNTOUCHED");
