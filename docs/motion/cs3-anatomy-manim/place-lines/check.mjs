// PLACE=<filled version folder> PAGE=<built page> node check.mjs [fills]
import { execFile } from "node:child_process";
import { promisify } from "node:util";
import { createRequire } from "node:module";
import { join } from "node:path";
const { PLACE, PAGE } = process.env, bad = [], run = promisify(execFile), { chromium } = createRequire(import.meta.url)("playwright");
const open = async (w) => { const b = await chromium.launch(), p = await b.newPage({ viewport: { width: w, height: 900 } }); p.on("pageerror", (e) => bad.push("script error: " + e.message)); await p.goto("file://" + PAGE); return [b, p]; };
if (process.argv[2] === "fills") {
  const [b, p] = await open(1440), scan = () => p.evaluate(() => { const S = ".iso-fill,.iso-top,.iso-shade,.leaf,.road,.tyre,.dialface,.glass,.hub", out = new Set(), host = document.querySelector('[data-key="net"] .draw'); let n = 0;
    for (const s of [window.place.Place.whole, ...window.place.Place.parts]) for (const f of [.3, .6, 1]) { host.innerHTML = s.draw(s.dur * f, 1360, 560, false); for (const e of host.querySelectorAll(S)) { const c = getComputedStyle(e); if (c.display === "none" || c.fill === "none") continue; n++; const m = c.fill.match(/\d+/g); if (c.fill.startsWith("url")) { if (!/hatch/.test(c.fill)) out.add(c.fill); continue; } const [r, g, bl] = m.map(Number), hi = Math.max(r, g, bl), lo = Math.min(r, g, bl); if (hi > 6 && (hi - lo) / hi < .35) out.add(e.getAttribute("class") + " in " + e.closest("[class^=k]")?.getAttribute("class") + " " + c.fill); } } return { n, out: [...out] }; });
  const a = await scan(); if (a.n < 500) bad.push("only " + a.n + " shapes seen"); bad.push(...a.out);
  await p.evaluate(() => document.body.classList.remove("lines")); const c = await scan(); if (!c.out.length) bad.push("control: the filled look should have greys and the check saw none"); await b.close();
  console.log(bad.length ? "PROBLEMS\n" + bad.slice(0, 20).join("\n") : `FILLS_OK ${a.n} shapes`);
} else {
  await Promise.all([...["rooms", "page"].map((m) => run("node", [join(PLACE, "check.mjs"), m], { env: { ...process.env, PAGE } }).catch((e) => bad.push(m + ": " + e.stdout))), ...[390, 768, 1440].map(async (w) => { const [b, p] = await open(w), on = () => p.evaluate(() => document.body.classList.contains("lines"));
    const hit = await p.evaluate(() => { const a = document.querySelector(".look").getBoundingClientRect(), g = document.querySelector(".go").getBoundingClientRect(); return a.right > g.left - 8; }); if (hit) bad.push(w + ": the switch touches the menu");
    if (!(await on())) bad.push(w + ": does not open in lines"); await p.click('[data-look="filled"]'); if (await on()) bad.push(w + ": filled does not switch"); await p.reload(); if (await on()) bad.push(w + ": the choice is not kept"); await p.click('[data-look="lines"]'); if (!(await on())) bad.push(w + ": lines does not switch back"); await b.close(); })]);
  console.log(bad.length ? "PROBLEMS\n" + bad.join("\n") : "LINES_OK");
}
process.exit(bad.length ? 1 : 0);
