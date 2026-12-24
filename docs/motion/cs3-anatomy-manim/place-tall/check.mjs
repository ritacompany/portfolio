// BASE=<filled page as first built> PAGE=<this page> node check.mjs   Names come from the canvas's own file, read from git.
import { readFileSync } from "node:fs";
import { execFileSync } from "node:child_process";
import { createRequire } from "node:module";
const { BASE, PAGE } = process.env, bad = [], src = JSON.parse(execFileSync("git", ["show", "45d4e19:reference/design-system-cs/versions/the-harness-r8.json"], { cwd: new URL(".", import.meta.url) })), want = src.parts.map(([a, b]) => [a.replace(/^\d+\. /, ""), b]);
const { chromium } = createRequire(import.meta.url)("playwright"), b = await chromium.launch(), read = async (f) => { const p = await b.newPage({ viewport: { width: 1440, height: 900 } }); await p.goto("file://" + f); await p.evaluate(() => document.fonts.ready); return p; };
const p = await read(PAGE), q = await read(BASE), text = (x) => x.evaluate(() => [...document.querySelectorAll("section p,section h3,section button,#whole h2")].map((e) => e.textContent.trim()).join("\n"));
if ((await text(p)) !== (await text(q))) bad.push("words outside the titles changed");
const got = await p.evaluate(() => ({ menu: [...document.querySelectorAll(".go li a")].slice(1).map((a) => a.textContent), heads: [...document.querySelectorAll("section:not(#whole) h2")].map((h) => [h.firstChild.textContent, h.querySelector(".nick").textContent]) }));
if (JSON.stringify(got.menu) !== JSON.stringify(want.map((w) => w[0]))) bad.push("menu: " + got.menu); if (JSON.stringify(got.heads) !== JSON.stringify(want)) bad.push("sections: " + JSON.stringify(got.heads));
for (const [w, h, s] of [[1360, 720, 6.8], [1000, 640, 8.9]]) { const r = await p.evaluate(([w, h, s]) => { const v = document.querySelector('[data-key="whole"] .draw'), P = window.place.Place; v.innerHTML = P.whole.draw(9.6, w, h, false, s); const t = [...v.querySelectorAll("text")].filter((e) => e.textContent !== "Aa"); return { words: t.map((e) => e.textContent).join(" "), wide: t.map((e) => [e.textContent, e.getComputedTextLength()]) }; }, [w, h, s]);
  for (const [n, k] of want) { if (!r.words.includes(n.toUpperCase())) bad.push(`${w}: no card says ${n}`); if (r.words.includes(k.toUpperCase())) bad.push(`${w}: a card still says ${k}`); } r.wide.filter(([t]) => !t.startsWith("AI DRAWS")).forEach(([t, l]) => l > 97 && bad.push(`${w}: ${t} is ${l.toFixed(0)} wide on a 110 card`)); }
await b.close(); console.log(bad.length ? "PROBLEMS\n" + bad.join("\n") : "NAMES_OK"); process.exit(bad.length ? 1 : 0);
