// Rebus round 1: the dev rebus stylesheet takes every colour from tokens.css, no raw hex, rgb or hsl.
// Prints "rebus tokens ok".
import { readFileSync } from "node:fs";
const css = readFileSync(new URL("../../site/dev/rebus/rebus.css", import.meta.url), "utf8").replace(/\/\*[\s\S]*?\*\//g, "");
const raw = css.match(/#[0-9a-f]{3,8}\b|\brgba?\(|\bhsla?\(/gi);
if (raw) { console.log(`raw colours: ${raw.join(", ")}`); process.exit(1); }
if (!/var\(--neutral-/.test(css)) { console.log("no token colours found"); process.exit(1); }
console.log("rebus tokens ok");
