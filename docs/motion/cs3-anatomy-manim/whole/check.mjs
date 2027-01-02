// node check.mjs deck|objects|copy
import { readFileSync, readdirSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
const HERE = dirname(fileURLToPath(import.meta.url)), mode = process.argv[2], bad = [], root = join(HERE, "deck/project"), rd = (f) => readFileSync(f, "utf8");
const { order } = JSON.parse(rd(join(root, "deck.json"))), S = order.map((id) => [id, rd(join(root, "slides", id + ".html"))]), all = S.map((x) => x[1]).join("\n");
if (mode === "deck") { if (order.length > 10) bad.push(order.length + " slides"); if (readdirSync(join(root, "slides")).length !== order.length) bad.push("files and order differ"); S.forEach(([id, h]) => /<h[12][ >]/.test(h) || bad.push(id + " has no heading"));
  for (const d of ["place", "line", "stack"]) { const f = S.find((x) => x[0] === d), p = S.find((x) => x[0] === d + "-page"); if (!f || !/data-video="\/_blob\/[0-9a-f]{32}"/.test(f[1])) bad.push(d + " has no film"); if (!p || !/The harness</.test(p[1]) || !/07\. The checkpoint/.test(p[1])) bad.push(d + " has no page"); } if (/undefined|src=""/.test(all)) bad.push("missing file"); }
if (mode === "objects") { const o = rd(join(HERE, "objects.js")), ten = [...o.match(/const TEN = (\[\[.*\]\]);/)[1].matchAll(/\['(\d\d)', 'THE ([A-Z ]+)', '(\w+)'/g)];
  const canvas = ["SAFETY NET", "CYCLE", "BRIEFING", "TOOLBOX", "NOTEBOOK", "CONDUCTOR", "CHECKPOINT", "TEST DRIVE", "FINAL SAY", "DASHBOARD"]; canvas.forEach((n, i) => { const t = ten[i]; if (!t || t[2] !== n || +t[1] !== i + 1) bad.push("wrong name at " + (i + 1)); else if (!new RegExp(`\\n  ${t[3]}\\(o, u`).test(o)) bad.push(n + " has no drawing"); }); if (new Set(ten.map((t) => t[3])).size !== 10) bad.push("objects repeat"); }
if (mode === "copy") { const t = all.replace(/<[^>]+>/g, "\n") + (all.match(/alt="[^"]*"/g) || []).join("\n"); for (const [n, r] of [["dash", /[\u2013\u2014]| -- /], ["Oxford comma", /, [\w ’]+, (?:and|or) /], ["placeholder", /lorem|TODO|TBD|\[/i]]) { const m = t.match(r); if (m) bad.push(`${n}: ${m[0]}`); } }
const ok = { deck: "DECK_OK", objects: "OBJECTS_OK", copy: "COPY_OK" }[mode]; console.log(bad.length || !ok ? "PROBLEMS\n" + bad.join("\n") : ok); process.exit(bad.length || !ok ? 1 : 0);
