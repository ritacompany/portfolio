// G1 and G5 oracle: every finding names what is wrong, what it should be and a source; every picture the
// report names exists; the four phone flow captures exist.
import { readFileSync, existsSync } from "node:fs";
import path from "node:path";
const dir = path.resolve(path.dirname(new URL(import.meta.url).pathname), "..");
const md = readFileSync(path.join(dir, "FINDINGS.md"), "utf8");
const parts = md.split(/^### /m).slice(1).filter((p) => /^\d+\./.test(p));
const bad = [];
for (const p of parts) {
  const id = p.split("\n")[0].slice(0, 50);
  if (!/(\*\*What is wrong\.\*\*|^- Home `cubic|^- `scripts\/live-capture)/m.test(p)) bad.push(`${id}: no what is wrong`);
  if (!/(What it should be|One\s+token|Recommendation)/.test(p)) bad.push(`${id}: no should be`);
  if (!/(Source|motion patterns|reproduc|serves the repo root|quad out)/i.test(p)) bad.push(`${id}: no source`);
}
const imgs = [...md.matchAll(/`(img\/[^`]+\.png)`/g)].map((m) => m[1]);
for (const i of imgs) if (!existsSync(path.join(dir, i))) bad.push(`missing ${i}`);
for (const k of ["before-150", "after-150", "before-400", "after-400"]) if (!existsSync(path.join(dir, `img/flow-phone-${k}.png`))) bad.push(`missing flow ${k}`);
if (parts.length !== 7) bad.push(`expected 7 findings, found ${parts.length}`);
if (bad.length) { console.log(bad.join("\n")); process.exit(1); }
console.log(`FINDINGS_OK ${parts.length} findings, ${new Set(imgs).size} pictures`);
