// node check.mjs count|parts|copy   checks the three decks as written to disk.
import { readFileSync, readdirSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
const HERE = dirname(fileURLToPath(import.meta.url)), mode = process.argv[2], bad = [];
for (const d of ["a", "b", "c"]) {
  const root = join(HERE, "decks", d, "project"), { order } = JSON.parse(readFileSync(join(root, "deck.json"), "utf8")), files = readdirSync(join(root, "slides"));
  const S = order.map((id) => [id, readFileSync(join(root, "slides", id + ".html"), "utf8")]), all = S.map((x) => x[1]).join("\n");
  if (mode === "count") { if (S.length > 10 || S.length < 5) bad.push(`${d}: ${S.length} slides`); if (files.length !== S.length) bad.push(`${d}: files and order differ`); S.forEach(([id, h]) => /<h[12][ >]/.test(h) || bad.push(id + " has no heading")); }
  if (mode === "parts") { for (const p of ["match", "page", "where", "why"]) order.includes(`${d}-${p}`) || bad.push(`${d} lacks ${p}`); /data-video="\/_blob\/[0-9a-f]{32}"/.test(all) || bad.push(d + " has no clip"); /undefined/.test(all) && bad.push(d + " has a missing file"); /What could go wrong/.test(all) || bad.push(d + " hides the risks"); }
  if (mode === "copy") { const t = all.replace(/<[^>]+>/g, "\n") + (all.match(/alt="[^"]*"/g) || []).join("\n"); for (const [n, r] of [["dash", /[\u2013\u2014]| -- /], ["Oxford comma", /, \w+(?: \w+)?, (?:and|or) /], ["placeholder", /lorem|TODO|TBD|\[/i]]) { const m = t.match(r); if (m) bad.push(`${d}: ${n}: ${m[0]}`); } }
}
const ok = { count: "DECKS_OK", parts: "PARTS_OK", copy: "COPY_OK" }[mode];
console.log(bad.length || !ok ? "PROBLEMS\n" + bad.join("\n") : ok); process.exit(bad.length || !ok ? 1 : 0);
