// Checks for the Branch 2 Selected works marquee proposal (reports/home-b2-marquee-2026-12/GATES.md).
// Usage: node scripts/check-home-b-marquee.mjs <plumbing|seam|widths|speed|spacing|reduced|tuner|clean|toolcheck|capture>
// Each mode prints its OK token only after every assertion in it passes, and exits 1 on any failure.
// Positions are read from the page (the track's computed transform and element boxes), never from the
// numbers marquee.js reports about itself.
import { readFileSync, existsSync, mkdirSync, writeFileSync } from "node:fs";
import { readFile } from "node:fs/promises";
import { createServer } from "node:http";
import { spawn, spawnSync } from "node:child_process";
import { createRequire } from "node:module";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const site = path.join(root, "site");
const DIR = "dev/home-b-marquee";
const PAGE = `/${DIR}/`;
const TODAY = "/"; // Branch 2's real Home: the band as it is today
const BAND = ".wk-b2 .wk__band";
const mode = process.argv[2];
const WIDTHS = [[1440, 900], [768, 1024], [390, 844]];
const fails = [];
const ok = (cond, msg) => { if (!cond) fails.push(msg); return cond; };
const near = (a, b, tol) => Math.abs(a - b) <= tol;
function finish(token) {
  if (fails.length) { for (const f of fails) console.log("FAIL  " + f); process.exit(1); }
  console.log(token);
}
const git = (args) => spawnSync("git", args, { cwd: root, encoding: "utf8" });

// ---------- static ----------
if (mode === "plumbing") {
  const js = readFileSync(path.join(site, DIR, "marquee.js"), "utf8");
  const code = js.replace(/^\s*\/\/.*$/gm, "");
  ok(!/requestAnimationFrame/.test(code), "marquee.js has its own requestAnimationFrame");
  ok(!/setInterval|setTimeout/.test(code), "marquee.js uses a timer");
  ok(/gsap\.ticker\.add\(tick\)/.test(code), "marquee.js does not move the band from gsap.ticker");
  const html = readFileSync(path.join(site, DIR, "index.html"), "utf8");
  const srcs = [...html.matchAll(/<script[^>]*src="([^"]+)"/g)].map((m) => m[1]);
  ok(srcs.length > 0, "no scripts found");
  ok(srcs.every((s) => s.startsWith("/")), "a script loads from outside the repo: " + srcs.filter((s) => !s.startsWith("/")).join(", "));
  ok(srcs.filter((s) => /lenis|locomotive|smooth-?scroll/i.test(s)).length === 1, "not exactly one smooth scroll library: " + srcs.join(", "));
  ok(srcs.includes(`/${DIR}/marquee.js`), "page does not load marquee.js");
  // Nothing in the parallax session's folder changed since this branch left it.
  const base = git(["merge-base", "HEAD", "origin/claude/home-b2-parallax"]).stdout.trim();
  ok(!!base, "no merge base with origin/claude/home-b2-parallax");
  if (base) {
    const d = git(["diff", "--name-only", base, "--", "site/dev/home-b-parallax"]);
    const u = git(["ls-files", "--others", "--exclude-standard", "--", "site/dev/home-b-parallax"]);
    ok(d.status === 0 && !d.stdout.trim() && !u.stdout.trim(), "site/dev/home-b-parallax changed: " + (d.stdout + u.stdout).trim());
  }
  finish("PLUMBING_OK");
}

// ---------- browser ----------
const types = { ".html": "text/html", ".css": "text/css", ".js": "text/javascript", ".mjs": "text/javascript", ".svg": "image/svg+xml", ".webp": "image/webp", ".png": "image/png", ".jpg": "image/jpeg", ".woff2": "font/woff2", ".json": "application/json", ".mp4": "video/mp4" };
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

async function open(browser, base, [w, h], opts = {}) {
  const ctx = await browser.newContext({ viewport: { width: w, height: h }, reducedMotion: opts.reduced ? "reduce" : "no-preference" });
  const page = await ctx.newPage();
  const errors = [];
  page.on("pageerror", (e) => errors.push(String(e)));
  page.on("console", (m) => { if (m.type() === "error") errors.push(m.text()); });
  if (opts.beforeLoad) await page.addInitScript(opts.beforeLoad);
  await page.goto(base + (opts.path || PAGE), { waitUntil: "load" });
  await page.evaluate(() => document.fonts.ready);
  await page.evaluate((s) => { const b = document.querySelector(s); scrollTo(0, b.getBoundingClientRect().top + scrollY - innerHeight / 3); }, BAND);
  await page.waitForTimeout(400);
  return { page, ctx, errors };
}

// The track's current x from its computed transform (0 when there is no track).
const trackX = (page) => page.evaluate((s) => {
  const t = document.querySelector(`${s} .mq__track`); if (!t) return 0;
  return new DOMMatrixReadOnly(getComputedStyle(t).transform).m41;
}, BAND);
// The band's own words and asterisks: today, its direct children; with the marquee, the first group's.
const items = (page) => page.evaluate((s) => {
  const b = document.querySelector(s); const g = b.querySelector(".mq__group") || b;
  const br = b.getBoundingClientRect();
  return { band: { l: br.left, r: br.right, h: br.height }, list: [...g.children].map((e) => { const r = e.getBoundingClientRect(); return { tag: e.tagName, l: r.left - br.left, r: r.right - br.left, t: r.top - br.top, b: r.bottom - br.top }; }) };
}, BAND);
const gapAfterFirstWord = async (page) => { const { list } = await items(page); return list[1].l - list[0].r; };
const period = (page) => page.evaluate((s) => { const g = document.querySelector(`${s} .mq__group`); return g ? g.getBoundingClientRect().width : 0; }, BAND);
// Sets the track to x directly, bypassing the wrap, with the loop held.
const holdAt = (page, x) => page.evaluate(([s, x]) => {
  window.Marquee.apply({ on: false });
  document.querySelector(`${s} .mq__track`).style.transform = `translate3d(${x}px, 0, 0)`;
}, [BAND, x]);
async function shot(page) { await page.waitForTimeout(80); return page.locator(BAND).screenshot({ animations: "allow" }); }
// Share of cells that differ by more than 24 in any channel, compared in a blank page's canvas after both
// pictures are shrunk 4 times. Chrome rasterises the moving layer's text at slightly different sub pixel
// phases from copy to copy (measured: 2 to 4.6 percent of full size pixels differ between two identical
// placements), so full size pixels cannot judge a seam. Shrunk, missing or misplaced content still shows;
// the exact fit is judged by geometry (seamFit).
async function diff(browser, a, b) {
  const p = await browser.newPage();
  const r = await p.evaluate(async ([a, b]) => {
    const load = async (s) => { const i = new Image(); i.src = "data:image/png;base64," + s; await i.decode(); return i; };
    const [ia, ib] = await Promise.all([load(a), load(b)]);
    if (ia.width !== ib.width || ia.height !== ib.height) return 1;
    const w = Math.round(ia.width / 4), h = Math.round(ia.height / 4);
    const c = (i) => { const cv = document.createElement("canvas"); cv.width = w; cv.height = h; const x = cv.getContext("2d"); x.imageSmoothingQuality = "high"; x.drawImage(i, 0, 0, w, h); return x.getImageData(0, 0, w, h).data; };
    const da = c(ia), db = c(ib); let n = 0;
    for (let k = 0; k < da.length; k += 4) if (Math.abs(da[k] - db[k]) > 24 || Math.abs(da[k + 1] - db[k + 1]) > 24 || Math.abs(da[k + 2] - db[k + 2]) > 24) n++;
    return n / (da.length / 4);
  }, [a.toString("base64"), b.toString("base64")]);
  await p.close();
  return r;
}
// Geometry of the seam: every item of each copy sits exactly one period after the same item in the copy
// before, and the gap at the seam equals the gap between the first two items. Returns the worst misfit in px.
const seamFit = (page) => page.evaluate((s) => {
  const g = [...document.querySelectorAll(`${s} .mq__group`)];
  const P = g[0].getBoundingClientRect().width; let worst = 0;
  for (let k = 1; k < g.length; k++) [...g[k].children].forEach((e, i) => {
    const a = g[k - 1].children[i].getBoundingClientRect(), b = e.getBoundingClientRect();
    worst = Math.max(worst, Math.abs(b.left - a.left - P), Math.abs(b.width - a.width), Math.abs(b.top - a.top));
  });
  const inner = g[0].children[1].getBoundingClientRect().left - g[0].children[0].getBoundingClientRect().right;
  const seam = g[1].firstElementChild.getBoundingClientRect().left - g[0].lastElementChild.getBoundingClientRect().right;
  return { worst, copies: g.length, inner, seam };
}, BAND);
// Real frames for ms: the track's x and the frame time, sampled in the page. Sampled from gsap.ticker after
// the marquee's own tick, since a separate requestAnimationFrame can run before or after it frame to frame
// and would read a held frame that never showed.
const sample = (page, ms) => page.evaluate(([s, ms]) => new Promise((done) => {
  const t = document.querySelector(`${s} .mq__track`); const out = [];
  let t0 = null;
  const f = (time) => {
    const now = time * 1000; if (t0 === null) t0 = now;
    out.push([now, new DOMMatrixReadOnly(getComputedStyle(t).transform).m41]);
    if (now - t0 >= ms) { window.gsap.ticker.remove(f); done(out); }
  };
  window.gsap.ticker.add(f);
}), [BAND, ms]);
// Unwrapped travel (positive is leftwards) and px per second over the samples.
function travel(samples, P) {
  let total = 0; const steps = [];
  for (let i = 1; i < samples.length; i++) {
    let d = samples[i - 1][1] - samples[i][1];
    if (d > P / 2) d -= P; if (d < -P / 2) d += P;
    total += d; steps.push([samples[i][0] - samples[i - 1][0], d]);
  }
  const secs = (samples.at(-1)[0] - samples[0][0]) / 1000;
  return { total, rate: total / secs, steps };
}

const browserModes = ["seam", "widths", "speed", "spacing", "reduced", "tuner", "clean", "toolcheck", "capture"];
if (browserModes.includes(mode)) {
  const { server, base } = await serve();
  const browser = await chromium().launch();
  try {
    if (mode === "seam") {
      for (const vp of WIDTHS) {
        const { page, ctx } = await open(browser, base, vp);
        const P = await period(page);
        ok(P > 100, `${vp[0]}: no period measured (${P})`);
        const fit = await seamFit(page);
        ok(fit.copies >= 2 && fit.worst < 0.05, `${vp[0]}: copies misfit by ${fit.worst.toFixed(3)} px (${fit.copies} copies)`);
        ok(near(fit.seam, fit.inner, 0.05), `${vp[0]}: gap at the seam ${fit.seam.toFixed(2)} against ${fit.inner.toFixed(2)} inside`);
        await holdAt(page, 0); const a = await shot(page);
        await holdAt(page, -P); const b = await shot(page);
        await holdAt(page, -P / 2); const c = await shot(page);
        const same = await diff(browser, a, b), control = await diff(browser, a, c);
        ok(same < 0.005, `${vp[0]}: offset 0 and one period differ on ${(same * 100).toFixed(2)} percent of pixels`);
        ok(control > 0.05, `${vp[0]}: positive control failed, half a period differs on only ${(control * 100).toFixed(2)} percent`);
        // Real frames: no backward step, each step close to speed times frame time.
        await page.evaluate(() => window.Marquee.apply({ on: true, speed: 40, direction: "left" }));
        const rate = 40 * (await page.evaluate((s) => parseFloat(getComputedStyle(document.querySelector(`${s} .wk__band-text`)).fontSize) / 96, BAND));
        const { steps } = travel(await sample(page, 2000), P);
        const bad = steps.filter(([dt, d]) => d < -0.01 || (dt > 8 && dt < 100 && Math.abs(d - (rate * dt) / 1000) > 0.5 * (rate * dt) / 1000 + 0.05));
        ok(steps.length > 30, `${vp[0]}: only ${steps.length} frames sampled`);
        ok(bad.length === 0, `${vp[0]}: ${bad.length} of ${steps.length} steps go backwards or stray from the speed: ${JSON.stringify(bad.slice(0, 4))}`);
        await ctx.close();
      }
      finish("SEAM_OK");
    }

    if (mode === "widths") {
      const check = async (page, tag) => {
        const P = await period(page);
        const todayH = baseH[await page.evaluate(() => innerWidth)];
        for (const f of [0, 0.25, 0.5, 0.75, 0.999]) {
          await page.evaluate(([x]) => { window.Marquee.apply({ on: true, speed: 0.0001 }); window.Marquee.setOffset(x); }, [f * P]);
          await page.waitForTimeout(60);
          const m = await page.evaluate((s) => {
            const b = document.querySelector(s), t = b.querySelector(".mq__track");
            const br = b.getBoundingClientRect(), tr = t.getBoundingClientRect();
            return { bl: br.left, brr: br.right, bh: br.height, tl: tr.left, tr: tr.right, sw: document.documentElement.scrollWidth, cw: document.documentElement.clientWidth, vw: innerWidth };
          }, BAND);
          ok(m.tl <= Math.max(m.bl, 0) + 0.5 && m.tr >= Math.min(m.brr, m.vw) - 0.5, `${tag} at ${f} of a period: track ${m.tl.toFixed(1)} to ${m.tr.toFixed(1)} does not cover the band ${m.bl} to ${m.brr}`);
          ok(m.bl <= 0.5 && m.brr >= m.vw - 0.5, `${tag}: band ${m.bl} to ${m.brr} is not edge to edge`);
          ok(m.sw <= m.cw, `${tag}: sideways page scroll (${m.sw} over ${m.cw})`);
          if (todayH) ok(near(m.bh, todayH, 0.5), `${tag}: band height ${m.bh} against today's ${todayH}`);
        }
      };
      const sizes = [[390, 844], [768, 1024], [1024, 800], [1440, 900], [1920, 1080]];
      const baseH = {};
      for (const vp of sizes) {
        const { page, ctx } = await open(browser, base, vp, { path: TODAY });
        baseH[vp[0]] = (await items(page)).band.h;
        await ctx.close();
      }
      for (const vp of sizes) {
        const { page, ctx } = await open(browser, base, vp);
        await check(page, `${vp[0]}`);
        await ctx.close();
      }
      const { page, ctx } = await open(browser, base, [1440, 900]);
      for (const vp of [[390, 844], [1440, 900]]) {
        await page.setViewportSize({ width: vp[0], height: vp[1] });
        await page.waitForTimeout(400);
        await check(page, `resized to ${vp[0]}`);
      }
      await ctx.close();
      finish("WIDTHS_OK");
    }

    if (mode === "speed") {
      const { page, ctx } = await open(browser, base, [1440, 900]);
      const P = await period(page);
      for (const sp of [40, 100]) {
        await page.evaluate((sp) => window.Marquee.apply({ on: true, speed: sp, direction: "left" }), sp);
        await page.waitForTimeout(200);
        const { rate } = travel(await sample(page, 2000), P);
        ok(near(rate, sp, sp * 0.05), `1440: speed ${sp} measured ${rate.toFixed(2)} px/s`);
      }
      await page.evaluate(() => window.Marquee.apply({ speed: 40, direction: "right" }));
      await page.waitForTimeout(200);
      const r = travel(await sample(page, 1500), P).rate;
      ok(near(r, -40, 2), `1440: right measured ${r.toFixed(2)} px/s, expected -40`);
      await page.evaluate(() => window.Marquee.apply({ on: false }));
      await page.waitForTimeout(200);
      const s = await sample(page, 1000);
      ok(s.every(([, x]) => Math.abs(x) < 0.01), "1440: off does not hold the band still at today's place");
      await ctx.close();
      const ph = await open(browser, base, [390, 844]);
      const P2 = await period(ph.page);
      await ph.page.evaluate(() => window.Marquee.apply({ on: true, speed: 40, direction: "left" }));
      await ph.page.waitForTimeout(200);
      const r2 = travel(await sample(ph.page, 2000), P2).rate;
      ok(near(r2, (40 * 40) / 96, ((40 * 40) / 96) * 0.05), `390: measured ${r2.toFixed(2)} px/s, expected ${((40 * 40) / 96).toFixed(2)}`);
      await ph.ctx.close();
      finish("SPEED_OK");
    }

    if (mode === "spacing") {
      for (const [vp, gap] of [[[1440, 900], 65], [[390, 844], 24]]) {
        const today = await open(browser, base, vp, { path: TODAY });
        const t = await items(today.page);
        await today.ctx.close();
        const { page, ctx } = await open(browser, base, vp);
        await page.evaluate(() => window.Marquee.apply({ on: false, spacing: 65 }));
        await page.waitForTimeout(100);
        const m = await items(page);
        ok(m.list.length === t.list.length && m.list.length === 6, `${vp[0]}: ${m.list.length} items against today's ${t.list.length}`);
        m.list.forEach((e, i) => { const o = t.list[i]; if (o) ok(e.tag === o.tag && near(e.l, o.l, 1) && near(e.r, o.r, 1) && near(e.t, o.t, 1), `${vp[0]}: item ${i + 1} at ${e.l.toFixed(1)} to ${e.r.toFixed(1)}, today ${o.l.toFixed(1)} to ${o.r.toFixed(1)}`); });
        ok(near(await gapAfterFirstWord(page), gap, 0.5), `${vp[0]}: start gap ${(await gapAfterFirstWord(page)).toFixed(2)}, expected ${gap}`);
        await page.evaluate(() => window.Marquee.apply({ spacing: 130 }));
        await page.waitForTimeout(250);
        ok(near(await gapAfterFirstWord(page), gap * 2, 0.5), `${vp[0]}: spacing 130 gives ${(await gapAfterFirstWord(page)).toFixed(2)}, expected ${gap * 2}`);
        const seamGap = await page.evaluate((s) => { const g = [...document.querySelectorAll(`${s} .mq__group`)]; return g[1].firstElementChild.getBoundingClientRect().left - g[0].lastElementChild.getBoundingClientRect().right; }, BAND);
        ok(near(seamGap, gap * 2, 0.5), `${vp[0]}: the gap at the seam is ${seamGap.toFixed(2)}, expected ${gap * 2}`);
        const P = await period(page);
        const fit = await seamFit(page);
        ok(fit.worst < 0.05, `${vp[0]}: at spacing 130 copies misfit by ${fit.worst.toFixed(3)} px`);
        await holdAt(page, 0); const a = await shot(page);
        await holdAt(page, -P); const b = await shot(page);
        const d = await diff(browser, a, b);
        ok(d < 0.005, `${vp[0]}: at spacing 130 one period differs on ${(d * 100).toFixed(2)} percent of pixels`);
        await ctx.close();
      }
      finish("SPACING_OK");
    }

    if (mode === "reduced") {
      for (const vp of [[1440, 900], [390, 844]]) {
        const today = await open(browser, base, vp, { path: TODAY, reduced: true });
        const t = await items(today.page);
        await today.ctx.close();
        const { page, ctx } = await open(browser, base, vp, { reduced: true });
        const a = await items(page);
        await page.waitForTimeout(2000);
        const b = await items(page);
        ok(JSON.stringify(a) === JSON.stringify(b), `${vp[0]}: the band moved under reduced motion`);
        a.list.forEach((e, i) => { const o = t.list[i]; ok(o && near(e.l, o.l, 1) && near(e.r, o.r, 1), `${vp[0]}: item ${i + 1} not where today's page has it`); });
        ok(!(await page.evaluate((s) => !!document.querySelector(`${s} .mq__track`), BAND)), `${vp[0]}: the marquee was built under reduced motion`);
        await page.evaluate(() => window.Marquee.apply({ spacing: 130 }));
        await page.waitForTimeout(100);
        const want = vp[0] === 1440 ? 130 : 48;
        ok(near(await gapAfterFirstWord(page), want, 0.5), `${vp[0]}: spacing does not apply under reduced motion (${(await gapAfterFirstWord(page)).toFixed(2)})`);
        await ctx.close();
      }
      finish("REDUCED_OK");
    }

    if (mode === "tuner") {
      const js = readFileSync(path.join(site, DIR, "marquee.js"), "utf8");
      const obj = js.match(/const MARQUEE = \{([^}]*)\}/);
      ok(!!obj, "MARQUEE not found in marquee.js");
      const keys = obj ? [...obj[1].matchAll(/(\w+):/g)].map((m) => m[1]).sort() : [];
      const { page, ctx } = await open(browser, base, [1440, 900]);
      await page.waitForFunction(() => window.EditPanel && window.EditPanel.group("home-b-marquee"));
      const panelKeys = Object.keys(await page.evaluate(() => window.EditPanel.group("home-b-marquee").values())).sort();
      ok(JSON.stringify(panelKeys) === JSON.stringify(keys), `panel keys ${panelKeys} against MARQUEE keys ${keys}`);
      const text = await page.evaluate(() => window.EditPanel.copyText());
      for (const k of keys) ok(new RegExp(`^\\s+${k}: `, "im").test(text), `Copy values does not name ${k}:\n${text}`);
      await page.evaluate(() => window.EditPanel.group("home-b-marquee").set({ speed: 77 }));
      await page.waitForTimeout(300);
      await page.reload({ waitUntil: "load" });
      await page.waitForFunction(() => window.EditPanel && window.EditPanel.group("home-b-marquee"));
      await page.waitForTimeout(300);
      const back = await page.evaluate(() => [window.EditPanel.group("home-b-marquee").get("speed"), window.Marquee.values.speed]);
      ok(back[0] === 77 && back[1] === 77, `speed after a reload: panel ${back[0]}, marquee ${back[1]}`);
      await ctx.close();
      finish("TUNER_OK");
    }

    if (mode === "clean") {
      for (const vp of WIDTHS) {
        const { page, ctx, errors } = await open(browser, base, vp, {
          beforeLoad: () => { window.__cls = 0; new PerformanceObserver((l) => { for (const e of l.getEntries()) if (!e.hadRecentInput) window.__cls += e.value; }).observe({ type: "layout-shift", buffered: true }); },
        });
        for (let y = 0; y <= 1; y += 0.1) { await page.evaluate((y) => scrollTo(0, (document.documentElement.scrollHeight - innerHeight) * y), y); await page.waitForTimeout(150); }
        const cls = await page.evaluate(() => window.__cls);
        ok(cls < 0.01, `${vp[0]}: layout shift ${cls.toFixed(4)}`);
        ok(errors.length === 0, `${vp[0]}: console errors: ${errors.join(" | ")}`);
        await ctx.close();
      }
      const d = git(["diff", "--name-only", "origin/claude/home-branch-2", "--", "site", ":(exclude)site/dev"]);
      const u = git(["ls-files", "--others", "--exclude-standard", "--", "site", ":(exclude)site/dev"]);
      ok(d.status === 0, "git diff failed: " + d.stderr);
      ok(!d.stdout.trim() && !u.stdout.trim(), "site files outside site/dev changed: " + (d.stdout + u.stdout).trim());
      finish("CLEAN_OK");
    }

    if (mode === "toolcheck") {
      const tool = "/home/user/ritacompany/claude-harness/skills/tool-defaults/scripts/tool-check.mjs";
      ok(existsSync(tool), "tool-check.mjs not found (clone ritacompany/claude-harness to /home/user/ritacompany/claude-harness)");
      if (existsSync(tool)) {
        const out = path.join(root, "output/tool-check/home-b-marquee"); mkdirSync(out, { recursive: true });
        const r = await new Promise((done) => {
          const c = spawn(process.execPath, [tool, base + PAGE, "--out", out], { env: { ...process.env, NODE_PATH: "/opt/node-tools/node_modules" } });
          let stdout = "", stderr = "";
          c.stdout.on("data", (d) => (stdout += d)); c.stderr.on("data", (d) => (stderr += d));
          const kill = setTimeout(() => c.kill(), 240000);
          c.on("close", (status) => { clearTimeout(kill); done({ status, stdout, stderr }); });
        });
        writeFileSync(path.join(out, "report.txt"), (r.stdout || "") + (r.stderr || ""));
        // The checker looks for saving only in the page's own HTML; the shared edit panel saves from its own
        // file. Its save finding is accepted only when a reload proves a changed value comes back.
        const problems = (r.stdout || "").split("\n").filter((l) => /^\w+: /.test(l) && !/^tool-check/.test(l));
        const others = problems.filter((l) => !/^save: /.test(l));
        let saved = false;
        if (problems.some((l) => /^save: /.test(l))) {
          const { page, ctx } = await open(browser, base, [1440, 900]);
          await page.waitForFunction(() => window.EditPanel && window.EditPanel.group("home-b-marquee"));
          await page.evaluate(() => window.EditPanel.group("home-b-marquee").set({ spacing: 90 }));
          await page.waitForTimeout(300);
          await page.reload({ waitUntil: "load" });
          await page.waitForFunction(() => window.EditPanel && window.EditPanel.group("home-b-marquee"));
          await page.waitForTimeout(300);
          saved = (await page.evaluate(() => window.EditPanel.group("home-b-marquee").get("spacing"))) === 90 && (await page.evaluate(() => window.Marquee.values.spacing)) === 90;
          await ctx.close();
          ok(saved, "the tuner does not keep a changed value across a reload");
        }
        ok(r.status === 0 ? /tool-check passed/.test(r.stdout) : others.length === 0 && saved && /tool-check failed: 1 problem/.test(r.stdout),
          "tool-check did not pass:\n" + (r.stdout || "").split("\n").slice(-25).join("\n"));
      }
      finish("TOOLCHECK_OK");
    }

    if (mode === "capture") {
      const r = await new Promise((done) => {
        const c = spawn(process.execPath, [path.join(root, "scripts/live-capture.mjs"), "--page", base + PAGE, "--target", BAND, "--items", `${BAND} .mq__track`, "--dur", "3"],
          { cwd: root, env: { ...process.env, PLAYWRIGHT_MODULE: process.env.PLAYWRIGHT_MODULE || "/opt/node-tools/node_modules/playwright/index.mjs" } });
        let out = ""; c.stdout.on("data", (d) => (out += d)); c.stderr.on("data", (d) => (out += d));
        c.on("close", (status) => done({ status, out }));
      });
      writeFileSync(path.join(root, "output/motion/live/home-b-marquee/check.txt"), r.out);
      ok(r.status === 0 && /LIVE_CAPTURE_CLEAN/.test(r.out), "live-capture is not clean:\n" + r.out.split("\n").slice(-20).join("\n"));
      finish("CAPTURE_OK");
    }
  } finally {
    await browser.close(); server.close();
  }
} else if (mode !== "plumbing") {
  console.log("Usage: node scripts/check-home-b-marquee.mjs <plumbing|" + browserModes.join("|") + ">");
  process.exit(2);
}
