// Checks for the Branch 2 Selected works parallax proposal (reports/home-b2-parallax-2026-12/GATES.md).
// Usage: node scripts/check-home-b-parallax.mjs <vendor|loop|haven|mondai|hover|reduced|swap|expanded|tuner|clean|toolcheck>
// Each mode prints its OK token only after every assertion in it passes, and exits 1 on any failure.
import { readFileSync, existsSync, mkdirSync, writeFileSync } from "node:fs";
import { readFile } from "node:fs/promises";
import { createServer } from "node:http";
import { spawn, spawnSync } from "node:child_process";
import { createRequire } from "node:module";
import { tmpdir } from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const site = path.join(root, "site");
const DIR = "dev/home-b-parallax";
const PAGE = `/${DIR}/`;
const mode = process.argv[2];
const WIDTHS = [[1440, 900], [768, 1024], [390, 844]];
const fails = [];
const ok = (cond, msg) => { if (!cond) fails.push(msg); return cond; };
const near = (a, b, tol) => Math.abs(a - b) <= tol;
function finish(token) {
  if (fails.length) { for (const f of fails) console.log("FAIL  " + f); process.exit(1); }
  console.log(token);
}

// ---------- static modes ----------
if (mode === "vendor") {
  const st = path.join(site, DIR, "vendor/ScrollTrigger-3.13.0.min.js");
  ok(existsSync(st), "ScrollTrigger file missing");
  if (existsSync(st)) ok(/ScrollTrigger 3\.13\.0/.test(readFileSync(st, "utf8").slice(0, 200)), "ScrollTrigger banner is not 3.13.0");
  ok(/GSAP 3\.13\.0/.test(readFileSync(path.join(site, "vendor/gsap-3.13.0.min.js"), "utf8").slice(0, 200)), "GSAP banner is not 3.13.0");
  const html = readFileSync(path.join(site, DIR, "index.html"), "utf8");
  const srcs = [...html.matchAll(/<script[^>]*src="([^"]+)"/g)].map((m) => m[1]);
  ok(srcs.length > 0, "no scripts found");
  ok(srcs.every((s) => s.startsWith("/")), "a script loads from outside the repo: " + srcs.filter((s) => !s.startsWith("/")).join(", "));
  ok(srcs.includes(`/${DIR}/vendor/ScrollTrigger-3.13.0.min.js`) && srcs.includes("/vendor/gsap-3.13.0.min.js"), "page does not load the local GSAP and ScrollTrigger");
  finish("VENDOR_OK");
}

if (mode === "loop") {
  const js = readFileSync(path.join(site, DIR, "home-b.js"), "utf8");
  ok(!/requestAnimationFrame/.test(js), "home-b.js still has its own requestAnimationFrame loop");
  ok(/gsap\.ticker\.add\(\s*\(time\)\s*=>\s*lenis\.raf\(time \* 1000\)\s*\)/.test(js), "Lenis is not driven from gsap.ticker");
  ok(/lenis\.on\("scroll",\s*ScrollTrigger\.update\)/.test(js), "Lenis scroll does not call ScrollTrigger.update");
  ok(/lerp:\s*0\.1,\s*wheelMultiplier:\s*1\b/.test(js), "Lenis values changed from lerp 0.1, wheel 1");
}

// ---------- browser ----------
const types = { ".html": "text/html", ".css": "text/css", ".js": "text/javascript", ".mjs": "text/javascript", ".svg": "image/svg+xml", ".webp": "image/webp", ".png": "image/png", ".woff2": "font/woff2", ".json": "application/json" };
async function serve() {
  const server = createServer(async (req, res) => {
    try {
      let p = decodeURIComponent(new URL(req.url, "http://x").pathname); if (p.endsWith("/")) p += "index.html";
      const file = path.join(site, p); if (!file.startsWith(site)) throw 0;
      const body = await readFile(file);
      res.writeHead(200, { "content-type": types[path.extname(file)] || "application/octet-stream" }); res.end(body);
    } catch { res.writeHead(404); res.end(); }
  });
  await new Promise((r) => server.listen(0, "127.0.0.1", r));
  return { server, base: `http://127.0.0.1:${server.address().port}` };
}
function chromium() {
  const require = createRequire(import.meta.url);
  for (const where of [root, "/opt/node-tools", undefined]) {
    try { return (where ? require(require.resolve("playwright", { paths: [where] })) : require("playwright")).chromium; } catch {}
  }
  console.log("FAIL  Playwright not found"); process.exit(1);
}

// Opens the page and returns helpers. scrollTo progress p for a frame: 0 when its top meets the screen's
// bottom, 1 when its bottom meets the top.
async function open(browser, base, [w, h], opts = {}) {
  const ctx = await browser.newContext({ viewport: { width: w, height: h }, reducedMotion: opts.reduced ? "reduce" : "no-preference" });
  const page = await ctx.newPage();
  const errors = [];
  page.on("pageerror", (e) => errors.push(String(e)));
  page.on("console", (m) => { if (m.type() === "error") errors.push(m.text()); });
  if (opts.route) await page.route(opts.route.match, opts.route.handler);
  if (opts.beforeLoad) await page.addInitScript(opts.beforeLoad);
  await page.goto(base + PAGE, { waitUntil: "load" });
  await page.evaluate(() => document.fonts.ready);
  await page.evaluate(() => Promise.all([...document.querySelectorAll(".wk-b2 img")].map((i) => { i.loading = "eager"; return i.decode().catch(() => {}); })));
  await page.evaluate(() => window.ScrollTrigger && window.ScrollTrigger.refresh());
  const at = async (sel, p) => {
    await page.evaluate(([sel, p]) => {
      const f = document.querySelector(sel);
      const top = f.getBoundingClientRect().top + scrollY, hgt = f.offsetHeight;
      const y0 = top - innerHeight, y1 = top + hgt;
      const y = y0 + (y1 - y0) * p;
      if (window.HomeB && window.HomeB.lenis) window.HomeB.lenis.scrollTo(y, { immediate: true, force: true });
      else scrollTo(0, y);
    }, [sel, p]);
    await page.evaluate(() => new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r))));
    await page.evaluate(() => window.ScrollTrigger && window.ScrollTrigger.update());
    await page.evaluate(() => new Promise((r) => requestAnimationFrame(r)));
  };
  return { ctx, page, errors, at };
}
const HAVEN = ".wk-media-haven", MONDAI = ".wk-media-mondai";
const rects = (page, sels) => page.evaluate((sels) => sels.map((s) => { const r = document.querySelector(s).getBoundingClientRect(); return { l: r.left, t: r.top, r: r.right, b: r.bottom, w: r.width, h: r.height }; }), sels);
const prop = (page, sel, k) => page.evaluate(([sel, k]) => window.gsap.getProperty(document.querySelector(sel), k), [sel, k]);
const SAMPLES = Array.from({ length: 21 }, (_, i) => i / 20);

if (["loop", "haven", "mondai", "hover", "reduced", "swap", "expanded", "tuner", "clean", "toolcheck"].includes(mode)) {
  const { server, base } = await serve();
  const browser = await chromium().launch();
  try {
    if (mode === "loop") {
      const { page, ctx } = await open(browser, base, WIDTHS[0]);
      const v = await page.evaluate(() => { const l = window.HomeB && window.HomeB.lenis; return l && { lerp: l.options.lerp, wheel: l.options.wheelMultiplier }; });
      ok(v && v.lerp === 0.1 && v.wheel === 1, "Lenis on the page is not lerp 0.1, wheel 1: " + JSON.stringify(v));
      await ctx.close();
      finish("LOOP_OK");
    }

    if (mode === "haven") {
      for (const vp of WIDTHS) {
        const { page, ctx, at } = await open(browser, base, vp);
        const tag = `${vp[0]}`;
        for (const p of SAMPLES) {
          await at(HAVEN, p);
          const yp = await prop(page, `${HAVEN} .wk-par`, "yPercent"), sc = await prop(page, `${HAVEN} .wk-par`, "scale");
          ok(near(sc, 1.19, 0.001), `${tag} p${p}: scale ${sc}, not 1.19`);
          ok(near(yp, 19 * p, 0.35), `${tag} p${p}: yPercent ${yp.toFixed(2)}, expected ${(19 * p).toFixed(2)}`);
          const [f, l] = await rects(page, [HAVEN, `${HAVEN} .wk-par`]);
          ok(l.l <= f.l + 0.5 && l.r >= f.r - 0.5 && l.t <= f.t + 0.5 && l.b >= f.b - 0.5, `${tag} p${p}: picture does not cover its frame`);
        }
        const origin = await page.evaluate((s) => getComputedStyle(document.querySelector(s)).transformOrigin, `${HAVEN} .wk-par`);
        const [f0] = await rects(page, [HAVEN]);
        ok(origin === `${f0.w / 2}px ${f0.h}px` || near(parseFloat(origin.split(" ")[1]), f0.h, 0.6), `${tag}: origin ${origin} is not the bottom centre`);
        await at(HAVEN, 0.5);
        const [f, l] = await rects(page, [HAVEN, `${HAVEN} .wk-par`]);
        const dx = 0.095 * f.w, dy = 0.095 * f.h;
        ok(near(l.l, f.l - dx, 1) && near(l.r, f.r + dx, 1) && near(l.t, f.t - dy, 1) && near(l.b, f.b + dy, 1),
          `${tag} midpoint: picture box ${JSON.stringify(l)} is not the frame grown 9.5% each side ${JSON.stringify(f)}`);
        await ctx.close();
      }
      finish("HAVEN_OK");
    }

    if (mode === "mondai") {
      for (const vp of WIDTHS) {
        const { page, ctx, at } = await open(browser, base, vp);
        const tag = `${vp[0]}`;
        for (const p of SAMPLES) {
          await at(MONDAI, p);
          // Near the top of a tall screen the frame is already partway in at scroll 0, so use the real progress.
          const pr = await page.evaluate((sel) => window.ScrollTrigger.getAll().find((t) => t.trigger === document.querySelector(sel)).progress, MONDAI);
          ok(near(pr, p, 0.01) || (p < pr && (await page.evaluate(() => scrollY)) < 1), `${tag} p${p}: scroll progress ${pr}`);
          const [f, a, lap] = await rects(page, [MONDAI, `${MONDAI} .wk-media-mondai__art`, `${MONDAI} .wk-media-mondai__laptop`]);
          const y = await prop(page, `${MONDAI} .wk-media-mondai__art`, "y"), sc = await prop(page, `${MONDAI} .wk-media-mondai__art`, "scale");
          ok(near(sc, 1, 1e-6), `${tag} p${p}: art scale ${sc}`);
          ok(near(y, 0.19 * f.h * pr, 1), `${tag} p${p}: art drift ${y.toFixed(1)} px, expected ${(0.19 * f.h * pr).toFixed(1)}`);
          ok(a.t < f.t - 1, `${tag} p${p}: art top inside the frame`);
          ok(a.l <= f.l && a.r >= f.r && a.b >= f.b, `${tag} p${p}: art does not span the frame`);
          // His 5 Dec ask lifts the art about 20 percent, which puts the laptop's top edge past the frame for part
          // of the drift. That is reported for him to judge, not failed.
          const laptopTop = lap.t + (147 / 1024) * lap.h; // first opaque row of the laptop cutout
          if ([0, 0.5, 1].includes(p)) console.log(`INFO ${tag} p${p}: laptop top ${(((laptopTop - f.t) / f.h) * 100).toFixed(1)}% of the frame below its top edge (negative is cut)`);
        }
        // At rest: the art 118.08% wide and centred as drawn, 27.2% above the frame plus his lift (percent of the frame).
        await at(MONDAI, 0);
        const [f, a] = await rects(page, [MONDAI, `${MONDAI} .wk-media-mondai__art`]);
        const y0 = await prop(page, `${MONDAI} .wk-media-mondai__art`, "y");
        const lift = await page.evaluate((s) => parseFloat(getComputedStyle(document.querySelector(s)).getPropertyValue("--mondai-lift")), MONDAI);
        ok(near(lift, 20, 0.01), `${tag}: Mondai lift is ${lift}, not his 20`);
        ok(near(a.w, 1.1808 * f.w, 1) && near(a.l, f.l - 0.0904 * f.w, 1) && near(a.t - y0, f.t - (0.272 + lift / 100) * f.h, 1), `${tag}: art at rest is not at the drawn place plus the lift`);
        await ctx.close();
      }
      finish("MONDAI_OK");
    }

    if (mode === "hover") {
      const { page, ctx, at } = await open(browser, base, WIDTHS[0]);
      for (const [frame, layer, zoom] of [[HAVEN, `${HAVEN} .wk-par`, `${HAVEN} .wk-zoom`], [MONDAI, `${MONDAI} .wk-media-mondai__art`, `${MONDAI} .wk-zoom`]]) {
        const td = await page.evaluate((s) => getComputedStyle(document.querySelector(s)).transitionDuration, layer);
        ok(td.split(",").every((d) => parseFloat(d) === 0), `${layer} carries a transition (${td})`);
        await at(frame, 0.4);
        const [r] = await rects(page, [frame]);
        await page.mouse.move(r.l + r.w / 2, r.t + r.h / 2);
        await page.waitForTimeout(1300);
        const z = await page.evaluate((s) => new DOMMatrix(getComputedStyle(document.querySelector(s)).transform).a, zoom);
        ok(near(z, 1.035, 0.002), `${zoom} hover zoom is ${z}, not 1.035`);
        const k = frame === HAVEN ? "yPercent" : "y";
        const before = await prop(page, layer, k);
        await at(frame, 0.55);
        const after = await prop(page, layer, k);
        ok(after > before + 0.1, `${layer} stopped drifting while hovered (${before} to ${after})`);
        const r2 = (await rects(page, [frame]))[0];
        await page.mouse.move(r2.l + r2.w / 2, r2.t + r2.h / 2);
        await page.waitForTimeout(200);
        const z2 = await page.evaluate((s) => new DOMMatrix(getComputedStyle(document.querySelector(s)).transform).a, zoom);
        ok(z2 > 1.02, `${zoom} lost its hover zoom after scrolling (${z2})`);
        await page.mouse.move(5, 5);
        await page.waitForTimeout(1300);
        const z3 = await page.evaluate((s) => new DOMMatrix(getComputedStyle(document.querySelector(s)).transform).a, zoom);
        ok(near(z3, 1, 0.002), `${zoom} did not return from hover (${z3})`);
      }
      await ctx.close();
      finish("HOVER_OK");
    }

    if (mode === "reduced") {
      for (const vp of WIDTHS) {
        const { page, ctx, at } = await open(browser, base, vp, { reduced: true });
        const tag = `${vp[0]}`;
        ok(await page.evaluate(() => !window.HomeB && !document.documentElement.classList.contains("lenis")), `${tag}: Lenis or the parallax started under reduced motion`);
        const seen = { h: new Set(), m: new Set() };
        for (const p of [0, 0.25, 0.5, 0.75, 1]) {
          await at(HAVEN, p);
          seen.h.add(await page.evaluate((s) => getComputedStyle(document.querySelector(s)).transform, `${HAVEN} .wk-par`));
          await at(MONDAI, p);
          seen.m.add(await page.evaluate((s) => getComputedStyle(document.querySelector(s)).transform, `${MONDAI} .wk-media-mondai__art`));
        }
        ok(seen.h.size === 1 && seen.m.size === 1, `${tag}: something moved with scroll under reduced motion`);
        await at(HAVEN, 0.5);
        const [f, l] = await rects(page, [HAVEN, `${HAVEN} .wk-par`]);
        ok(near(l.l, f.l - 0.095 * f.w, 1) && near(l.b, f.b + 0.095 * f.h, 1) && near(l.t, f.t - 0.095 * f.h, 1), `${tag}: Haven is not held at the midpoint`);
        ok([...seen.m][0] === "none", `${tag}: Mondai is not as drawn (${[...seen.m][0]})`);
        await ctx.close();
      }
      finish("REDUCED_OK");
    }

    if (mode === "swap") {
      // A stand in for the expanded file: the current picture centred on a canvas 1.19 times its size,
      // the margin painted pure green (the picture has none, its cable is purple) so any margin in the frame is countable.
      const tmp = path.join(tmpdir(), "home-b-parallax-swap.png");
      const py = spawnSync("python3", ["-I", "-c", `
from PIL import Image
im = Image.open(${JSON.stringify(path.join(site, "assets/home-b/haven-card.webp"))}).convert("RGB")
W, H = round(im.width * 1.19), round(im.height * 1.19)
c = Image.new("RGB", (W, H), (0, 255, 0)); c.paste(im, ((W - im.width) // 2, (H - im.height) // 2)); c.save(${JSON.stringify(tmp)})
print(W, H)`], { encoding: "utf8" });
      ok(py.status === 0, "could not build the stand in file: " + py.stderr);
      const body = readFileSync(tmp);
      const route = { match: "**/haven-card*.webp", handler: (r) => r.fulfill({ body, contentType: "image/png" }) };
      for (const vp of WIDTHS) {
        const { page, ctx, at } = await open(browser, base, vp, { route });
        // The frame's ends are off screen at p 0 and 1, so the positive control holds the frame at the
        // midpoint of the screen and drives its tween to the end state instead.
        const count = async (p, drive) => {
          await at(HAVEN, 0.5);
          if (drive !== undefined) await page.evaluate(([sel, d]) => {
            const st = window.ScrollTrigger.getAll().find((t) => t.trigger === document.querySelector(sel));
            st.animation.progress(d);
          }, [HAVEN, drive]);
          await page.waitForTimeout(50);
          const [f] = await rects(page, [HAVEN]);
          const shot = await page.screenshot({ clip: { x: f.l + 2, y: f.t + 2, width: f.w - 4, height: f.h - 4 } });
          return page.evaluate(async (b64) => {
            const img = new Image(); img.src = "data:image/png;base64," + b64; await img.decode();
            const c = document.createElement("canvas"); c.width = img.width; c.height = img.height;
            const g = c.getContext("2d"); g.drawImage(img, 0, 0);
            const d = g.getImageData(0, 0, c.width, c.height).data; let n = 0;
            for (let i = 0; i < d.length; i += 4) if (d[i] < 40 && d[i + 1] > 215 && d[i + 2] < 40) n++;
            return n;
          }, shot.toString("base64"));
        };
        const mid = await count(0.5), start = await count(0.5, 0), end = await count(0.5, 1);
        ok(mid === 0, `${vp[0]}: ${mid} margin pixels show in the frame at the midpoint`);
        ok(start > 50 && end > 50, `${vp[0]}: positive control failed, margin not visible at the ends (${start}, ${end})`);
        await ctx.close();
      }
      finish("SWAP_OK");
    }

    if (mode === "expanded") {
      // The page serves the expanded Haven file: 1.19 times the original each way, the original exactly in the
      // centre (only the margin is AI), and at the scroll midpoint the frame shows the original picture.
      const html = readFileSync(path.join(site, DIR, "index.html"), "utf8");
      const m = html.match(/wk-media-haven[^>]*>\s*<span[^>]*>\s*<img[^>]*src="([^"]+)"/);
      ok(m && /haven-card-expanded\.webp$/.test(m[1]), "the Haven frame does not load the expanded file");
      const py = spawnSync("python3", ["-I", "-c", `
from PIL import Image
import numpy as np
e = np.asarray(Image.open(${JSON.stringify(path.join(site, DIR, "haven-card-expanded.webp"))}).convert("RGB")).astype(int)
o = np.asarray(Image.open(${JSON.stringify(path.join(site, "assets/home-b/haven-card.webp"))}).convert("RGB")).astype(int)
H, W = e.shape[:2]; h, w = o.shape[:2]
oy, ox = (H - h) // 2, (W - w) // 2
print(W, H, round(W / w, 4), round(H / h, 4), round(float(np.abs(e[oy:oy+h, ox:ox+w] - o).mean()), 3))`], { encoding: "utf8" });
      ok(py.status === 0, "could not read the files: " + py.stderr);
      if (py.status === 0) {
        const [W, H, rx, ry, diff] = py.stdout.trim().split(/\s+/).map(Number);
        ok(near(rx, 1.19, 0.002) && near(ry, 1.19, 0.002), `expanded file is ${W} by ${H}, ${rx} and ${ry} times the original, not 1.19`);
        ok(diff < 1.5, `the centre differs from the original by ${diff} on average (more than encoding noise)`);
        ok(W * 1 >= 349 * 1.19 * 2 * 1.0 && W >= 830, `expanded file ${W} px wide is under 2x at the 1440 frame`);
      }
      finish("EXPANDED_OK");
    }

    if (mode === "tuner") {
      const { page, ctx, at } = await open(browser, base, WIDTHS[0]);
      await page.waitForFunction(() => window.EditPanel && window.EditPanel.group("home-b-parallax"));
      const set = async (v) => { await page.evaluate((v) => window.EditPanel.group("home-b-parallax").set(v), v); await page.waitForTimeout(150); };
      await set({ travel: 10 });
      await at(HAVEN, 1);
      const y10 = await prop(page, `${HAVEN} .wk-par`, "yPercent"), s10 = await prop(page, `${HAVEN} .wk-par`, "scale");
      ok(near(y10, 10, 0.3) && near(s10, 1.1, 0.002), `travel 10 gave yPercent ${y10}, scale ${s10}`);
      await set({ on: false });
      const t1 = await page.evaluate((s) => getComputedStyle(document.querySelector(s)).transform, `${HAVEN} .wk-par`);
      await at(HAVEN, 0.2);
      const t2 = await page.evaluate((s) => getComputedStyle(document.querySelector(s)).transform, `${HAVEN} .wk-par`);
      ok(t1 === t2, "parallax off still moves with scroll");
      await page.evaluate(() => window.EditPanel.group("home-b-parallax").reset());
      await page.waitForTimeout(150);
      await at(HAVEN, 1);
      const y19 = await prop(page, `${HAVEN} .wk-par`, "yPercent");
      ok(near(y19, 19, 0.3), `Spec values did not bring travel 19 back (${y19})`);
      const g2 = await page.evaluate(() => !!window.EditPanel.group("home-b-scroll"));
      ok(g2, "scroll feel group missing");
      if (g2) {
        await page.evaluate(() => window.EditPanel.group("home-b-scroll").set({ lerp: 0.075, wheel: 0.9 }));
        const v = await page.evaluate(() => ({ l: window.HomeB.lenis.options.lerp, w: window.HomeB.lenis.virtualScroll.options.wheelMultiplier }));
        ok(v.l === 0.075 && v.w === 0.9, "scroll feel controls do not reach Lenis " + JSON.stringify(v));
      }
      await ctx.close();
      finish("TUNER_OK");
    }

    if (mode === "clean") {
      for (const vp of WIDTHS) {
        const { page, ctx, errors, at } = await open(browser, base, vp, {
          beforeLoad: () => { window.__cls = 0; new PerformanceObserver((l) => { for (const e of l.getEntries()) if (!e.hadRecentInput) window.__cls += e.value; }).observe({ type: "layout-shift", buffered: true }); },
        });
        for (const p of [0, 0.25, 0.5, 0.75, 1]) { await at(MONDAI, p); }
        for (const p of [0, 0.25, 0.5, 0.75, 1]) { await at(HAVEN, p); }
        const cls = await page.evaluate(() => window.__cls);
        ok(cls < 0.01, `${vp[0]}: layout shift ${cls.toFixed(4)}`);
        ok(errors.length === 0, `${vp[0]}: console errors: ${errors.join(" | ")}`);
        await ctx.close();
      }
      const diff = spawnSync("git", ["diff", "--name-only", "origin/claude/home-branch-2", "--", "site", ":(exclude)site/dev"], { cwd: root, encoding: "utf8" });
      const untracked = spawnSync("git", ["ls-files", "--others", "--exclude-standard", "--", "site", ":(exclude)site/dev"], { cwd: root, encoding: "utf8" });
      ok(diff.status === 0, "git diff failed: " + diff.stderr);
      ok(!diff.stdout.trim() && !untracked.stdout.trim(), "site files outside site/dev changed: " + (diff.stdout + untracked.stdout).trim());
      finish("CLEAN_OK");
    }

    if (mode === "toolcheck") {
      const tool = "/home/user/ritacompany/claude-harness/skills/tool-defaults/scripts/tool-check.mjs";
      ok(existsSync(tool), "tool-check.mjs not found (clone ritacompany/claude-harness to /home/user/ritacompany/claude-harness)");
      if (existsSync(tool)) {
        const out = path.join(root, "output/tool-check/home-b-parallax"); mkdirSync(out, { recursive: true });
        // Async: a blocking spawn would stop this process's server from answering the checker.
        const r = await new Promise((done) => {
          const c = spawn(process.execPath, [tool, base + PAGE, "--out", out], { env: { ...process.env, NODE_PATH: "/opt/node-tools/node_modules" } });
          let stdout = "", stderr = "";
          c.stdout.on("data", (d) => (stdout += d)); c.stderr.on("data", (d) => (stderr += d));
          const kill = setTimeout(() => c.kill(), 240000);
          c.on("close", (status) => { clearTimeout(kill); done({ status, stdout, stderr }); });
        });
        writeFileSync(path.join(out, "report.txt"), (r.stdout || "") + (r.stderr || ""));
        // The checker looks for saving only in the page's own HTML; the shared edit panel saves from its own
        // file (localStorage, edit-panel:v1). So its "save" finding is accepted only when a reload here
        // proves a changed value comes back. Every other finding still fails.
        const problems = (r.stdout || "").split("\n").filter((l) => /^\w+: /.test(l) && !/^tool-check/.test(l));
        const others = problems.filter((l) => !/^save: /.test(l));
        let saved = false;
        if (problems.some((l) => /^save: /.test(l))) {
          const { page, ctx } = await open(browser, base, WIDTHS[0]);
          await page.waitForFunction(() => window.EditPanel && window.EditPanel.group("home-b-parallax"));
          await page.evaluate(() => window.EditPanel.group("home-b-parallax").set({ travel: 12.5 }));
          await page.waitForTimeout(300);
          await page.reload({ waitUntil: "load" });
          await page.waitForFunction(() => window.EditPanel && window.EditPanel.group("home-b-parallax"));
          await page.waitForTimeout(300);
          saved = (await page.evaluate(() => window.EditPanel.group("home-b-parallax").get("travel"))) === 12.5 && (await page.evaluate(() => window.HomeB.parallax.travel)) === 12.5;
          await ctx.close();
          ok(saved, "the tuner does not keep a changed value across a reload");
        }
        ok(r.status === 0 ? /tool-check passed/.test(r.stdout) : others.length === 0 && saved && /tool-check failed: 1 problem/.test(r.stdout),
          "tool-check did not pass:\n" + (r.stdout || "").split("\n").slice(-25).join("\n"));
      }
      finish("TOOLCHECK_OK");
    }
  } finally {
    await browser.close(); server.close();
  }
} else if (!["vendor"].includes(mode)) {
  console.log("Usage: node scripts/check-home-b-parallax.mjs <vendor|loop|haven|mondai|hover|reduced|swap|expanded|tuner|clean|toolcheck>");
  process.exit(2);
}
