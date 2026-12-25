// Fetches every source again and looks for the exact quote. node check-claims.mjs   It proves the words are there, not that the claim is a fair reading.
import { readFileSync, writeFileSync, mkdtempSync } from "node:fs"; import { execFileSync } from "node:child_process"; import { tmpdir } from "node:os"; import { join } from "node:path"; import { promisify } from "node:util"; import { execFile } from "node:child_process";
const claims = JSON.parse(readFileSync(new URL("claims.json", import.meta.url), "utf8")), dir = mkdtempSync(join(tmpdir(), "cl-")), run = promisify(execFile);
const ent = { amp: "&", lt: "<", gt: ">", quot: '"', apos: "'", nbsp: " ", rsquo: "'", lsquo: "'", ldquo: '"', rdquo: '"' };
const flat = (s) => s.replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(+n)).replace(/&#x([0-9a-f]+);/gi, (_, n) => String.fromCodePoint(parseInt(n, 16))).replace(/&(\w+);/g, (m, k) => ent[k] ?? m).replace(/[’‘]/g, "'").replace(/[“”]/g, '"').replace(/\s+/g, " ").toLowerCase();
const urls = [...new Set(claims.map((c) => c.url))], text = {};
const load = async (u, i) => { const f = join(dir, i + ""); try { await run("curl", ["-sL", "--retry", "3", "--retry-all-errors", "--fail", "--max-time", "40", "-A", "Mozilla/5.0", u, "-o", f]); text[u] = u.endsWith(".pdf") ? flat(execFileSync("pdftotext", [f, "-"], { encoding: "utf8", maxBuffer: 1e8 })) : (() => { const r = readFileSync(f, "utf8"), s = r.replace(/<(script|style)[^>]*>[\s\S]*?<\/\1>/gi, " "); return /raw\.githubusercontent/.test(u) ? flat(r) : flat(s.replace(/<[^>]+>/g, "")) + " " + flat(s.replace(/<[^>]+>/g, " ")); })(); } catch (e) { text[u] = ""; } };
await Promise.all(urls.map(load));
// some sites turn away two requests at once, so anything missing is read once more on its own
for (const c of claims) if (!text[c.url].includes(flat(c.quote))) for (let n = 0; n < 4 && !text[c.url].includes(flat(c.quote)); n++) { await new Promise((r) => setTimeout(r, 3000)); await load(c.url, "again" + n + claims.indexOf(c)); }
let bad = 0; for (const c of claims) { const ok = text[c.url].includes(flat(c.quote)); if (!ok) { bad++; console.log("NOT FOUND", c.id, c.url, text[c.url].length); } }
// the same checker must fail on words that are not there
const control = text[urls[0]].includes("the author never makes a storyboard"); console.log(`${claims.length - bad} of ${claims.length} quotes found; made up control quote ${control ? "FOUND, checker broken" : "not found, as it should be"}`); if (bad || control) process.exit(1); console.log("CLAIMS_OK");
