// Rebus round 3 checks, run against the canvas source kept in docs/rebus/canvas/project.
//   structure: 20 boards in canvas.json, each file present, the 10 round 2 boards byte-identical to docs/rebus/canvas/round2
//   space:     renders each new board and measures its empty share on a 24 column grid (cells whose luminance barely
//              varies), the same measure used on his references; needs 5 or more at 40 percent and up, 2 or more at 25 and under
//   scale:     measures each new board's main line pitch (the line height carrying the most type by area) as a share of
//              the 800 frame; needs 4 or more at 9 percent or less and 2 or more at 12 percent or more
//   render:    nothing past the 1440 by 800 frame, no em or en dash, no double hyphen, no Oxford comma in visible copy
// Prints "round3 <mode> ok" on success.
import { createRequire } from "node:module";
import { existsSync, readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { join, resolve } from "node:path";
import { tmpdir } from "node:os";

const require = createRequire(import.meta.url);
let chromium;
try { ({ chromium } = require("playwright")); } catch { ({ chromium } = require("/opt/node-tools/node_modules/playwright")); }

const mode = process.argv[2];
const root = resolve(new URL("../../docs/rebus/canvas/", import.meta.url).pathname);
const proj = join(root, "project");
const ROUND2 = ["Main", "Index", "Objects", "Footnotes", "Swaps", "Sums", "Diagonal", "Loops", "Constellation", "Banner"].map((n) => n + ".dc.html");
const index = JSON.parse(readFileSync(join(proj, "canvas.json"), "utf8"));
const fresh = index.order.filter((f) => !ROUND2.includes(f));
const fonts = {
  a7a05ede7089ef4927f19af1bd87070c: resolve(new URL("../../site/assets/fonts/satoshi-500.woff2", import.meta.url).pathname),
  "173a78441da44ff5b5d28d24afe2ff98": resolve(new URL("../../site/assets/fonts/satoshi-700.woff2", import.meta.url).pathname),
};
const bad = [];

if (mode === "structure") {
  if (index.order.length !== 20) bad.push(`${index.order.length} boards, want 20`);
  if (fresh.length !== 10) bad.push(`${fresh.length} new boards, want 10`);
  for (const f of index.order) {
    if (!index.boards[f]) bad.push(`${f} has no boards entry`);
    if (!existsSync(join(proj, f))) bad.push(`${f} missing`);
  }
  for (const f of ROUND2) {
    const a = join(proj, f), b = join(root, "round2", f);
    if (!existsSync(b) || readFileSync(a, "utf8") !== readFileSync(b, "utf8")) bad.push(`${f} changed from round 2`);
  }
} else {
  const out = join(tmpdir(), "rebus-round3"); mkdirSync(out, { recursive: true });
  const browser = await chromium.launch();
  const results = [];
  for (const f of fresh) {
    let s = readFileSync(join(proj, f), "utf8");
    let body = s.slice(s.indexOf("<x-dc>") + 6, s.indexOf("</x-dc>")).replace(/<\/?helmet>/g, "");
    for (const [id, p] of Object.entries(fonts)) body = body.replaceAll("/_blob/" + id, "file://" + p);
    const tmp = join(out, f + ".html");
    writeFileSync(tmp, "<!doctype html><meta charset=utf-8><body style=margin:0>" + body);
    const page = await browser.newPage({ viewport: { width: 1440, height: 800 } });
    await page.goto("file://" + tmp); await page.evaluate(() => document.fonts.ready); await page.waitForTimeout(250);
    const r = await page.evaluate(() => {
      const frame = document.querySelector("body > div");
      const fb = frame.getBoundingClientRect();
      const spill = [];
      for (const el of frame.querySelectorAll("*")) {
        const b = el.getBoundingClientRect();
        if (!b.width || !b.height) continue;
        if (getComputedStyle(el).position === "absolute" && el.closest("[data-bleed]")) continue;
        if (b.right > fb.right + 1 || b.bottom > fb.bottom + 1 || b.left < fb.left - 1 || b.top < fb.top - 1) spill.push(el.tagName + (el.textContent || "").trim().slice(0, 20));
      }
      // Main line pitch: the computed line height that carries the most type by area (characters times font size squared).
      const weight = new Map();
      const walker = document.createTreeWalker(frame, NodeFilter.SHOW_TEXT);
      while (walker.nextNode()) {
        const n = walker.currentNode, t = n.textContent.trim();
        if (!t || /^(STYLE|SCRIPT|LINK)$/.test(n.parentElement.tagName) || n.parentElement.closest("[data-picture-slot]")) continue;
        const cs = getComputedStyle(n.parentElement);
        let lh = parseFloat(cs.lineHeight); if (isNaN(lh)) lh = parseFloat(cs.fontSize) * 1.2;
        const k = Math.round(lh);
        const fs = parseFloat(cs.fontSize);
        weight.set(k, (weight.get(k) || 0) + t.length * fs * fs);
      }
      const pitch = [...weight.entries()].sort((a, b) => b[1] - a[1])[0]?.[0] || 0;
      const text = frame.innerText;
      return { spill: [...new Set(spill)].slice(0, 4), pitch, text, h: fb.height };
    });
    const png = join(out, f.replace(".dc.html", ".png"));
    await page.screenshot({ path: png });
    await page.close();
    results.push({ f, png, ...r });
  }
  await browser.close();

  if (mode === "space") {
    const { execFileSync } = await import("node:child_process");
    const py = resolve(new URL("./empty.py", import.meta.url).pathname);
    const lines = execFileSync("python3", [py, ...results.map((r) => r.png)], { encoding: "utf8" }).trim().split("\n");
    const shares = lines.map((l) => +l.match(/empty\s+(\d+)%/)[1]);
    results.forEach((r, i) => console.log(`${r.f.padEnd(26)} empty ${shares[i]}%`));
    if (shares.filter((v) => v >= 40).length < 5) bad.push("fewer than 5 boards at 40 percent empty or more");
    if (shares.filter((v) => v <= 25).length < 2) bad.push("fewer than 2 boards at 25 percent empty or less");
  }
  if (mode === "scale") {
    const pct = results.map((r) => (100 * r.pitch) / 800);
    results.forEach((r, i) => console.log(`${r.f.padEnd(26)} pitch ${r.pitch}px, ${pct[i].toFixed(1)}% of 800`));
    if (pct.filter((v) => v <= 9).length < 4) bad.push("fewer than 4 boards at 9 percent pitch or less");
    if (pct.filter((v) => v >= 12).length < 2) bad.push("fewer than 2 boards at 12 percent pitch or more");
  }
  if (mode === "render") {
    for (const r of results) {
      if (r.spill.length) bad.push(`${r.f} spills: ${r.spill.join(", ")}`);
      if (/[\u2013\u2014]/.test(r.text)) bad.push(`${r.f} has an em or en dash`);
      if (/\w--\w|\s--\s/.test(r.text)) bad.push(`${r.f} has a double hyphen`);
      const ox = r.text.replace(/\s+/g, " ").match(/\b\w+, \w+(?: \w+)?, and\b/gi);
      if (ox) bad.push(`${r.f} Oxford comma: ${ox.join(" | ")}`);
    }
  }
}
if (bad.length) { console.log(bad.join("\n")); process.exit(1); }
console.log(`round3 ${mode} ok`);
