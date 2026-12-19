// Rebus round 7 checks: round 6 modes plus
//   flow: every placeholder between two tags sits in the line of type next to it (vertical overlap at least half
//         the smaller height) and is 0.5 to 2.2 times that type's font size; a letter swap is 0.6 to 2.6 times.
//         This is the move all nine of his 18 Dec web picks share: pictures in the flow of big words, at word size.
//   quality (round 7): 5+ titles name a reference, 3+ boards with type play, median main type 80 px or more.
// Baseline is docs/rebus/canvas/round6 (50 boards); structure wants 59.
// Earlier header kept below.
// Rebus round 6 checks against the canvas source in docs/rebus/canvas/project. The tag list is read from
// docs/rebus/BRIEF.md (line starting "TAGS:"), so his word calls live in one place.
// Extra modes over round 5:
//   brief: every rendered word is in capitals, and no element with a visible border and rounded corners holds tag
//          text (his no chips call)
//   grid:  each board's first word starts on a column of the site grid (40 + n x 116.67) within 3 px
//   tall:  each new board is taller than one 800 px screen
// Pass --files A.dc.html,B.dc.html to check named boards instead of the new ones.
// Earlier header kept below.
// Rebus round 5 checks against the canvas source in docs/rebus/canvas/project.
//   structure: 40 boards, the 30 earlier ones byte-identical to docs/rebus/canvas/round4
//   words:     visible words are exactly his 11 tags (18 Dec), each once; a placeholder with data-letter stands in
//              for that letter; placeholders carry no text
//   between:   a placeholder between every two tags in document order; "Cat dad" sits in one text node and never in
//              justified text
//   quality:   5+ titles name a reference ("from"), 3+ boards with a second typeface or a letter swap, 5+ boards with
//              a hero placeholder 1.4x the main type or more, median main type 50 px or more
//   render:    nothing past the 1440 by 800 frame
// Prints "round5 <mode> ok".
import { createRequire } from "node:module";
import { existsSync, readFileSync, writeFileSync, mkdirSync, readdirSync } from "node:fs";
import { join, resolve } from "node:path";
import { tmpdir } from "node:os";

const require = createRequire(import.meta.url);
let chromium;
try { ({ chromium } = require("playwright")); } catch { ({ chromium } = require("/opt/node-tools/node_modules/playwright")); }

const brief = readFileSync(resolve(new URL("../../docs/rebus/BRIEF.md", import.meta.url).pathname), "utf8");
const TAGS = brief.match(/^TAGS: (.+)$/m)[1].split("|").map((t) => t.trim());
const norm = (t) => t.replace(/[\u2018\u2019]/g, "'").replace(/\s+/g, " ").trim().toLowerCase();

const mode = process.argv[2];
const root = resolve(new URL("../../docs/rebus/canvas/", import.meta.url).pathname);
const proj = join(root, "project");
const index = JSON.parse(readFileSync(join(proj, "canvas.json"), "utf8"));
const earlier = readdirSync(join(root, "round6")).filter((f) => f.endsWith(".dc.html"));
const fi = process.argv.indexOf("--files");
const fresh = fi > 0 ? process.argv[fi + 1].split(",") : index.order.filter((f) => !earlier.includes(f));
const fonts = {
  a7a05ede7089ef4927f19af1bd87070c: resolve(new URL("../../site/assets/fonts/satoshi-500.woff2", import.meta.url).pathname),
  "173a78441da44ff5b5d28d24afe2ff98": resolve(new URL("../../site/assets/fonts/satoshi-700.woff2", import.meta.url).pathname),
};
const bad = [];

if (mode === "structure") {
  // He curates the canvas himself (19 Dec he took four round 7 boards off it), so the count is not fixed: every board
  // listed must exist, and every earlier board must still be listed and unchanged.
  for (const f of earlier) if (!index.order.includes(f)) bad.push(`${f} no longer on the canvas`);
  if (earlier.length !== 50) bad.push(`${earlier.length} boards in the round6 baseline, want 50`);
  for (const f of index.order) if (!index.boards[f] || !existsSync(join(proj, f))) bad.push(`${f} missing`);
  for (const f of earlier) if (readFileSync(join(proj, f), "utf8") !== readFileSync(join(root, "round6", f), "utf8")) bad.push(`${f} changed`);
} else {
  const out = join(tmpdir(), "rebus-round7"); mkdirSync(out, { recursive: true });
  const browser = await chromium.launch();
  const q = [];
  for (const f of fresh) {
    let s = readFileSync(join(proj, f), "utf8");
    let body = s.slice(s.indexOf("<x-dc>") + 6, s.indexOf("</x-dc>")).replace(/<\/?helmet>/g, "");
    for (const [id, p] of Object.entries(fonts)) body = body.replaceAll("/_blob/" + id, "file://" + p);
    const tmp = join(out, f + ".html");
    writeFileSync(tmp, "<!doctype html><meta charset=utf-8><body style=margin:0>" + body);
    const H = +(s.match(/"height":(\d+)/) || [0, index.boards[f]?.h || 800])[1];
    const page = await browser.newPage({ viewport: { width: 1440, height: H } });
    await page.goto("file://" + tmp); await page.evaluate(() => document.fonts.ready); await page.waitForTimeout(300);
    const r = await page.evaluate(() => {
      const frame = document.querySelector("body > div");
      const fb = frame.getBoundingClientRect();
      const slots = [...frame.querySelectorAll("[data-picture-slot]")];
      const seq = []; const labels = [];
      const walk = (n) => {
        if (n.nodeType === 1 && n.hasAttribute("data-picture-slot")) {
          const b = n.getBoundingClientRect();
          seq.push(n.dataset.letter ? { text: n.dataset.letter, letter: true, box: { t: b.top, b: b.bottom, h: b.height } } : { slot: true, box: { t: b.top, b: b.bottom, h: b.height } }); return;
        }
        if (n.nodeType === 1 && /^(STYLE|SCRIPT|LINK)$/.test(n.tagName)) return;
        if (n.nodeType === 1 && n.hasAttribute("data-label")) { labels.push(n.textContent.trim()); return; }
        if (n.nodeType === 1 && n.tagName === "BR") { seq.push({ text: " " }); return; }
        if (n.nodeType === 3) { if (n.textContent.trim()) { const rg = document.createRange(); rg.selectNodeContents(n); const rs = [...rg.getClientRects()].filter((x) => x.width);
          const fs = parseFloat(getComputedStyle(n.parentElement).fontSize);
          seq.push({ text: n.textContent, el: n.parentElement, fs, first: rs[0] && { t: rs[0].top, b: rs[0].bottom }, last: rs.length && { t: rs[rs.length - 1].top, b: rs[rs.length - 1].bottom } }); } return; }
        if (n.nodeType === 1 && seq.length && getComputedStyle(n).display !== "inline") seq.push({ text: " " });
        for (const c of n.childNodes) walk(c);
        if (n.nodeType === 1 && getComputedStyle(n).display !== "inline") seq.push({ text: " " });
      };
      walk(frame);
      const catNodes = []; const tw = document.createTreeWalker(frame, NodeFilter.SHOW_TEXT);
      while (tw.nextNode()) if (/cat\s+dad/i.test(tw.currentNode.textContent)) {
        const e = tw.currentNode.parentElement; catNodes.push({ justify: /justify/.test(getComputedStyle(e).textAlign) || /justify/.test(getComputedStyle(e).textAlignLast), ws: getComputedStyle(e).whiteSpace });
      }
      const w = new Map(); const fams = new Set();
      const tw2 = document.createTreeWalker(frame, NodeFilter.SHOW_TEXT);
      while (tw2.nextNode()) { const e = tw2.currentNode.parentElement; const t = tw2.currentNode.textContent.trim();
        if (!t || /^(STYLE|SCRIPT|LINK)$/.test(e.tagName)) continue;
        const cs = getComputedStyle(e); const fs = parseFloat(cs.fontSize); fams.add(cs.fontFamily.split(",")[0].replace(/["']/g, "").trim());
        w.set(fs, (w.get(fs) || 0) + t.length * fs * fs); }
      const main = [...w.entries()].sort((a, b) => b[1] - a[1])[0]?.[0] || 0;
      const big = Math.max(0, ...slots.filter((e) => !e.dataset.letter).map((e) => Math.min(e.getBoundingClientRect().height, e.getBoundingClientRect().width)));
      const spill = [];
      for (const el of frame.querySelectorAll("*")) { if (el.closest("[data-picture-slot]") || ![...el.childNodes].some((c) => c.nodeType === 3 && c.textContent.trim())) continue; const b = el.getBoundingClientRect(); if (!b.width || !b.height) continue;
        if (b.right > fb.right + 1 || b.bottom > fb.bottom + 1 || b.left < fb.left - 1 || b.top < fb.top - 1) spill.push(el.tagName + " " + (el.textContent || "").trim().slice(0, 24)); }
      const lower = []; const tw3 = document.createTreeWalker(frame, NodeFilter.SHOW_TEXT);
      const loops = []; let firstLeft = null;
      while (tw3.nextNode()) { const n = tw3.currentNode; const t = n.textContent.trim(); const e = n.parentElement;
        if (!t || /^(STYLE|SCRIPT|LINK)$/.test(e.tagName)) continue;
        const shown = getComputedStyle(e).textTransform === "uppercase" ? t.toUpperCase() : t;
        if (/[a-z]/.test(shown)) lower.push(t.slice(0, 20));
        for (let a = e; a && a !== frame.parentElement; a = a.parentElement) { const cs = getComputedStyle(a);
          if (parseFloat(cs.borderTopWidth) > 0 && cs.borderTopStyle !== "none" && parseFloat(cs.borderTopLeftRadius) > 0) { loops.push(t.slice(0, 20)); break; } }
        const rg = document.createRange(); rg.selectNodeContents(n); const rr = rg.getClientRects()[0];
        if (rr && !e.closest("[data-label]") && (firstLeft === null || rr.top < firstLeft.top - 2 || (Math.abs(rr.top - firstLeft.top) <= 2 && rr.left < firstLeft.left))) firstLeft = { top: rr.top, left: rr.left };
      }
      return { labels, lower, loops, firstLeft: firstLeft && firstLeft.left, frameH: fb.height, seq: seq.map(({ text, slot, letter, box, fs, first, last }) => ({ text, slot, letter, box, fs, first, last })), slotText: slots.map((e) => e.textContent.trim()).filter(Boolean), catNodes, main, fams: fams.size, swaps: slots.filter((e) => e.dataset.letter).length, heroRatio: main ? big / main : 0, spill: [...new Set(spill)].slice(0, 4) };
    });
    await page.close();
    if (mode === "words") {
      const ok = new Set(TAGS.map(norm));
      for (const l of r.labels) for (const part of l.split(/\s*[|/]\s*|\s{2,}/)) if (part && !ok.has(norm(part)) && !/^\d{1,2}$/.test(part.trim())) bad.push(`${f}: label "${l.slice(0, 40)}" is not one of his tags or an index number`);
      let all = " " + norm(r.seq.map((x) => (x.slot ? " " : x.text)).join("").replace(/\s+/g, " ")) + " ";
      // Swapped letters sit inside a word with no spaces around them; join them back.
      for (const t of TAGS) { const k = " " + norm(t) + " "; const n = all.split(k).length - 1; if (n !== 1) bad.push(`${f}: "${t}" appears ${n} times`); all = all.replace(k, " "); }
      if (all.trim()) bad.push(`${f}: extra text "${all.trim().slice(0, 60)}"`);
      if (r.slotText.length) bad.push(`${f}: placeholder text "${r.slotText[0]}"`);
    }
    if (mode === "between") {
      const runs = []; let cur = "";
      for (const x of r.seq) { if (x.slot) { if (cur.trim()) runs.push(cur); cur = ""; } else cur += x.text; }
      if (cur.trim()) runs.push(cur);
      const tags = new Set(TAGS.map(norm));
      for (const run of runs) if (!tags.has(norm(run))) bad.push(`${f}: "${norm(run).slice(0, 50)}" is not one tag on its own`);
      if (!r.catNodes.length) bad.push(`${f}: "Cat dad" not in one text node`);
      for (const c of r.catNodes) if (c.justify) bad.push(`${f}: "Cat dad" sits in justified text`);
    }
    if (mode === "brief") { if (r.lower.length) bad.push(`${f}: lowercase "${r.lower[0]}"`); if (r.loops.length) bad.push(`${f}: ${r.loops.length} words inside an outlined rounded box, first "${r.loops[0]}"`); }
    if (mode === "grid") { const n = Math.round((r.firstLeft - 40) / (1360 / 12 + 40 / 12)); const col = 40 + n * (1400 / 12); if (r.firstLeft === null || Math.abs(r.firstLeft - col) > 3) bad.push(`${f}: first word starts at ${r.firstLeft && r.firstLeft.toFixed(1)}px, nearest column ${col.toFixed(1)}px`); }
    if (mode === "flow") {
      const tx = r.seq.map((x, i) => [x, i]).filter(([x]) => x.fs);
      r.seq.forEach((x, i) => {
        if (!x.box) return;
        const prev = [...tx].reverse().find(([, j]) => j < i); const next = tx.find(([, j]) => j > i);
        const ok = [prev && [prev[0], prev[0].last], next && [next[0], next[0].first]].filter((p) => p && p[1]).some(([t, ln]) => {
          const ov = Math.min(x.box.b, ln.b) - Math.max(x.box.t, ln.t); const lh = ln.b - ln.t;
          const k = x.box.h / t.fs; const [lo, hi] = x.letter ? [0.6, 2.6] : [0.5, 2.2];
          return ov >= 0.5 * Math.min(x.box.h, lh) && k >= lo && k <= hi;
        });
        if (!ok && prev && next) bad.push(`${f}: placeholder ${i} after "${norm(prev[0].text).slice(-20)}" is not in the line at word size (${x.box.h.toFixed(0)}px)`);
      });
    }
    if (mode === "tall" && r.frameH <= 800) bad.push(`${f}: ${r.frameH}px tall, not past one screen`);
    if (mode === "render" && r.spill.length) bad.push(`${f} spills: ${r.spill.join(", ")}`);
    q.push({ f, ...r });
  }
  await browser.close();
  if (mode === "quality") {
    const titles = fresh.filter((f) => / from /.test(index.boards[f].title || "")).length;
    const play = q.filter((x) => x.fams > 1 || x.swaps > 0).length;
    const hero = q.filter((x) => x.heroRatio >= 1.4).length;
    const mains = q.map((x) => x.main).sort((a, b) => a - b); const med = mains.length % 2 ? mains[(mains.length - 1) / 2] : (mains[mains.length / 2 - 1] + mains[mains.length / 2]) / 2;
    for (const x of q) console.log(`${x.f.padEnd(22)} main ${x.main}px  faces ${x.fams}  swaps ${x.swaps}  hero ${x.heroRatio.toFixed(2)}x`);
    console.log(`titles naming a reference ${titles}, type play ${play}, hero boards ${hero}, median main ${med}px`);
    if (titles < 5) bad.push("fewer than 5 titles name a reference");
    if (med < 80) bad.push(`median main type ${med}px, want 80 or more`);
    if (play < 3) bad.push("fewer than 3 boards with a second typeface or letter swap");
    if (med < 50) bad.push(`median main type ${med}px, under 50`);
  }
}
if (bad.length) { console.log(bad.join("\n")); process.exit(1); }
console.log(`round7 ${mode} ok`);
