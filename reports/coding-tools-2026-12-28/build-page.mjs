// node build-page.mjs TOOL_DEFAULTS_DIR OUT.html [USAGE LINE]   puts results.json into the page and packs it into one file
import { readFileSync, writeFileSync } from "node:fs"; import { execFileSync } from "node:child_process"; import { join, dirname } from "node:path"; import { fileURLToPath } from "node:url";
const H = dirname(fileURLToPath(import.meta.url)), [kit, out, usage = ""] = process.argv.slice(2), d = JSON.parse(readFileSync(join(H, "results.json"), "utf8")), n = d.tools.reduce((a, t) => a + t.runs.length, 0);
let s = readFileSync(join(H, "page/tool.html"), "utf8").replace("/*FAULTS*/", () => JSON.stringify(d.faults)).replace("/*TOOLS*/", () => JSON.stringify(d.tools)).replace("/*RUNS*/", `${n} runs in all. A fault only counts in versions that had it.`).replace("/*USAGE*/", usage);
for (const f of ["crop-before.jpg", "crop-after.jpg"]) s = s.replace(`src="${f}"`, () => `src="data:image/jpeg;base64,${readFileSync(join(H, "page", f)).toString("base64")}"`);
writeFileSync(out + ".tmp.html", s); console.log(String(execFileSync("node", [join(kit, "starter/inline.mjs"), out + ".tmp.html", out])));
