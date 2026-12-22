// Rebus round 4 checks against the canvas source in docs/rebus/canvas/project.
//   structure: 30 boards, each file present, the 20 earlier boards byte-identical to docs/rebus/canvas/round3
//   words:     each new board's visible text, placeholders excluded, is exactly his 14 tags, each once, nothing left
//              over; placeholders hold no text
//   between:   13 or more placeholders, and walking the board in document order a placeholder sits between every
//              two tags
//   render:    nothing past the 1440 by 800 frame
// Prints "round4 <mode> ok".
import { createRequire } from "node:module";
import { existsSync, readFileSync, writeFileSync, mkdirSync, readdirSync } from "node:fs";
import { join, resolve } from "node:path";
import { tmpdir } from "node:os";

const require = createRequire(import.meta.url);
let chromium;
try { ({ chromium } = require("playwright")); } catch { ({ chromium } = require("/opt/node-tools/node_modules/playwright")); }

export const TAGS = ["Systems thinker", "Collaborative", "Occasional idiot", "Future-minded", "Cat dad", "Impact-driven",
  "People-focused", "An eye for what's quietly moving the needle", "Nuance-led", "Intentional design", "Verbal processor",
  "A proclivity for pattern recognition", "Homosexual", "The kind of energy that pulls people in"];
const norm = (t) => t.replace(/[\u2018\u2019]/g, "'").replace(/\s+/g, " ").trim().toLowerCase();

const mode = process.argv[2];
const root = resolve(new URL("../../docs/rebus/canvas/", import.meta.url).pathname);
const proj = join(root, "project");
const index = JSON.parse(readFileSync(join(proj, "canvas.json"), "utf8"));
const earlier = readdirSync(join(root, "round3")).filter((f) => f.endsWith(".dc.html"));
const fresh = index.order.filter((f) => !earlier.includes(f));
const fonts = {
  a7a05ede7089ef4927f19af1bd87070c: resolve(new URL("../../site/assets/fonts/satoshi-500.woff2", import.meta.url).pathname),
  "173a78441da44ff5b5d28d24afe2ff98": resolve(new URL("../../site/assets/fonts/satoshi-700.woff2", import.meta.url).pathname),
};
const bad = [];

if (mode === "structure") {
  if (index.order.length !== 30) bad.push(`${index.order.length} boards, want 30`);
  if (earlier.length !== 20) bad.push(`${earlier.length} earlier boards in round3 baseline, want 20`);
  for (const f of index.order) if (!index.boards[f] || !existsSync(join(proj, f))) bad.push(`${f} missing`);
  for (const f of earlier) if (readFileSync(join(proj, f), "utf8") !== readFileSync(join(root, "round3", f), "utf8")) bad.push(`${f} changed`);
} else {
  const out = join(tmpdir(), "rebus-round4"); mkdirSync(out, { recursive: true });
  const browser = await chromium.launch();
  for (const f of fresh) {
    let s = readFileSync(join(proj, f), "utf8");
    let body = s.slice(s.indexOf("<x-dc>") + 6, s.indexOf("</x-dc>")).replace(/<\/?helmet>/g, "");
    for (const [id, p] of Object.entries(fonts)) body = body.replaceAll("/_blob/" + id, "file://" + p);
    const tmp = join(out, f + ".html");
    writeFileSync(tmp, "<!doctype html><meta charset=utf-8><body style=margin:0>" + body);
    const page = await browser.newPage({ viewport: { width: 1440, height: 800 } });
    await page.goto("file://" + tmp); await page.evaluate(() => document.fonts.ready); await page.waitForTimeout(200);
    const r = await page.evaluate(() => {
      const frame = document.querySelector("body > div");
      const fb = frame.getBoundingClientRect();
      const slots = [...frame.querySelectorAll("[data-picture-slot]")];
      const slotText = slots.map((e) => e.textContent.trim()).filter(Boolean);
      // Reading sequence in document order: text runs and placeholders.
      const seq = [];
      const walk = (n) => {
        if (n.nodeType === 1 && n.hasAttribute("data-picture-slot")) { seq.push({ slot: true }); return; }
        if (n.nodeType === 1 && /^(STYLE|SCRIPT|LINK)$/.test(n.tagName)) return;
        if (n.nodeType === 3) { if (n.textContent.trim()) seq.push({ text: n.textContent }); return; }
        for (const c of n.childNodes) walk(c);
      };
      walk(frame);
      const spill = [];
      for (const el of frame.querySelectorAll("*")) {
        const b = el.getBoundingClientRect();
        if (!b.width || !b.height) continue;
        if (b.right > fb.right + 1 || b.bottom > fb.bottom + 1 || b.left < fb.left - 1 || b.top < fb.top - 1) spill.push(el.tagName + " " + (el.textContent || "").trim().slice(0, 24));
      }
      return { slots: slots.length, slotText, seq, spill: [...new Set(spill)].slice(0, 4) };
    });
    await page.close();
    if (mode === "words") {
      let rest = " " + norm(r.seq.filter((x) => x.text).map((x) => x.text).join(" ")) + " ";
      for (const t of TAGS) {
        const k = " " + norm(t) + " ";
        const n = rest.split(k).length - 1;
        if (n !== 1) bad.push(`${f}: "${t}" appears ${n} times`);
        rest = rest.replace(k, " ");
      }
      if (rest.trim()) bad.push(`${f}: extra text "${rest.trim().slice(0, 60)}"`);
      if (r.slotText.length) bad.push(`${f}: placeholder text "${r.slotText[0]}"`);
    }
    if (mode === "between") {
      if (r.slots < 13) bad.push(`${f}: ${r.slots} placeholders`);
      // Merge text runs between placeholders; each merged run must be exactly one tag.
      const runs = []; let cur = "";
      for (const x of r.seq) { if (x.slot) { if (cur.trim()) runs.push(cur); cur = ""; } else cur += " " + x.text; }
      if (cur.trim()) runs.push(cur);
      const tags = new Set(TAGS.map(norm));
      for (const run of runs) if (!tags.has(norm(run))) bad.push(`${f}: "${norm(run).slice(0, 50)}" is not one tag on its own`);
    }
    if (mode === "render" && r.spill.length) bad.push(`${f} spills: ${r.spill.join(", ")}`);
  }
  await browser.close();
}
if (bad.length) { console.log(bad.join("\n")); process.exit(1); }
console.log(`round4 ${mode} ok`);
