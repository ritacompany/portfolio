// Checks for the Mondai drift versions proposal (reports/home-b2-mondai-2026-12/GATES.md).
// Usage: node scripts/check-home-b-mondai.mjs <nomarquee|versions|size|haven|tuner|reduced|clean|toolcheck|capture>
// Each mode prints its OK token only after every assertion in it passes, and exits 1 on any failure.
// The laptop's top is measured from the rendered picture: the cutout's first opaque row is 148 of its 1024 px.
import { readFileSync, existsSync, mkdirSync, writeFileSync } from "node:fs";
import { readFile } from "node:fs/promises";
import { createServer } from "node:http";
import { spawn, spawnSync } from "node:child_process";
import { createRequire } from "node:module";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const site = path.join(root, "site");
const DIR = "dev/home-b-mondai";
const PAGE = `/${DIR}/`;
const TODAY = "/";
const MONDAI = ".wk-b2 .wk-media-mondai", HAVEN = ".wk-b2 .wk-media-haven", BAND = ".wk-b2 .wk__band";
const mode = process.argv[2];
const WIDTHS = [[1440, 900], [768, 1024], [390, 844]];
const SAMPLES = [0, 0.1, 0.2, 0.3, 0.4, 0.5, 0.6, 0.7, 0.8, 0.9, 1];
const fails = [];
const ok = (cond, msg) => { if (!cond) fails.push(msg); return cond; };
const near = (a, b, tol) => Math.abs(a - b) <= tol;
function finish(token) {
  if (fails.length) { for (const f of fails) console.log("FAIL  " + f); process.exit(1); }
  console.log(token);
}
const git = (args) => spawnSync("git", args, { cwd: root, encoding: "utf8" });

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
async function open(browser, base, [w, h], opts = {}) {
  const ctx = await browser.newContext({ viewport: { width: w, height: h }, reducedMotion: opts.reduced ? "reduce" : "no-preference" });
  const page = await ctx.newPage();
  const errors = [];
  page.on("pageerror", (e) => errors.push(String(e)));
  page.on("console", (m) => { if (m.type() === "error") errors.push(m.text()); });
  if (opts.beforeLoad) await page.addInitScript(opts.beforeLoad);
  await page.goto(base + (opts.path || PAGE), { waitUntil: "load" });
  await page.evaluate(() => document.fonts.ready);
  await page.evaluate(() => Promise.all([...document.querySelectorAll(".wk-b2 img")].map((i) => { i.loading = "eager"; return i.decode().catch(() => {}); })));
  // p for a frame: 0 when its top meets the screen's bottom, 1 when its bottom meets the top.
  const at = (sel, p) => page.evaluate(([sel, p]) => {
    const r = document.querySelector(sel).getBoundingClientRect(); const top = r.top + scrollY;
    const y = top - innerHeight + (innerHeight + r.height) * p;
    const l = window.HomeB && window.HomeB.lenis; if (l) l.scrollTo(y, { immediate: true, force: true });
    scrollTo(0, y); if (window.ScrollTrigger) window.ScrollTrigger.update();
  }, [sel, p]).then(() => page.waitForTimeout(60));
  return { page, ctx, errors, at };
}
// The laptop's top and width in px relative to the frame, and how far the picture's foot sits below the frame.
// The cutout covers its box from the bottom (object-fit cover, object-position bottom), so its rendered
// content is worked out from the box; k is the layer's scale as rendered.
const laptop = (page) => page.evaluate((s) => {
  const fe = document.querySelector(s), ie = fe.querySelector(".wk-media-mondai__laptop");
  const f = fe.getBoundingClientRect(), im = ie.getBoundingClientRect();
  const w0 = ie.offsetWidth, h0 = ie.offsetHeight, c = Math.max(w0 / 817, h0 / 1024), k = im.width / w0;
  return { top: im.top - f.top + k * (h0 - 1024 * c + 148 * c), w: k * c * (718 - 119), h: f.height, foot: im.bottom - f.bottom };
}, MONDAI);
// As drawn: the drift switched off, so the art sits where the layout puts it at size 1.
const drawnTop = async (page, at) => {
  await page.evaluate(() => window.HomeB.apply({ on: false })); await at(MONDAI, 0.5);
  const m = await laptop(page);
  await page.evaluate(() => window.HomeB.apply({ on: true })); await page.waitForTimeout(60);
  return m;
};
const setVersion = async (page, v, extra = {}) => {
  await page.waitForFunction(() => window.EditPanel && window.EditPanel.group("home-b-mondai"));
  await page.evaluate(([v, extra]) => { const g = window.EditPanel.group("home-b-mondai"); g.set({ version: v }); g.set(extra); }, [v, extra]);
  await page.waitForTimeout(120);
};
const items = (page) => page.evaluate((s) => [...document.querySelector(s).children].map((e) => { const r = e.getBoundingClientRect(), b = document.querySelector(s).getBoundingClientRect(); return [e.tagName, +(r.left - b.left).toFixed(1), +(r.top - b.top).toFixed(1)]; }), BAND);

const { server, base } = await serve();
const browser = await chromium().launch();
try {
  if (mode === "nomarquee") {
    const html = readFileSync(path.join(site, DIR, "index.html"), "utf8");
    ok(!/marquee/i.test(html.replace(/<title>[^<]*<\/title>/, "")), "the versions page still loads a marquee file");
    for (const vp of [[1440, 900], [390, 844]]) {
      const t = await open(browser, base, vp, { path: TODAY }); await t.page.evaluate((s) => document.querySelector(s).scrollIntoView({ block: "center" }), BAND);
      const want = await items(t.page); await t.ctx.close();
      const { page, ctx } = await open(browser, base, vp); await page.evaluate((s) => document.querySelector(s).scrollIntoView({ block: "center" }), BAND);
      const a = await items(page); await page.waitForTimeout(1500); const b = await items(page);
      ok(JSON.stringify(a) === JSON.stringify(want), `${vp[0]}: band items ${JSON.stringify(a)} against today's ${JSON.stringify(want)}`);
      ok(JSON.stringify(a) === JSON.stringify(b), `${vp[0]}: the band moved`);
      ok(!(await page.evaluate(() => !!document.querySelector(".mq__track") || !!window.Marquee)), `${vp[0]}: marquee code is running`);
      await ctx.close();
    }
    finish("NOMARQUEE_OK");
  }

  if (mode === "versions") {
    for (const vp of WIDTHS) {
      const { page, ctx, at } = await open(browser, base, vp);
      const drawn = (await drawnTop(page, at)).top;
      const rows = {};
      for (const v of ["a", "b", "c", "today"]) {
        await setVersion(page, v);
        rows[v] = [];
        for (const p of SAMPLES) { await at(MONDAI, p); const m = await laptop(page); rows[v].push({ p, d: ((m.top - drawn) / m.h) * 100, top: m.top }); }
      }
      const tag = `${vp[0]}`;
      for (const v of ["a", "b", "c"]) {
        const r = rows[v];
        ok(r[0].top < -0.5, `${tag} ${v}: the laptop's top starts at ${r[0].top.toFixed(1)} px, not tucked under the frame's top`);
        ok(Math.max(...r.map((x) => x.d)) <= 4.5, `${tag} ${v}: the laptop goes ${Math.max(...r.map((x) => x.d)).toFixed(2)} percent below as drawn`);
        for (let i = 1; i < r.length; i++) ok(r[i].d >= r[i - 1].d - 0.05, `${tag} ${v}: the laptop moves back up between p ${r[i - 1].p} and ${r[i].p}`);
      }
      ok(near(rows.a.at(-1).d, 0, 0.3), `${tag} a: ends ${rows.a.at(-1).d.toFixed(2)} percent from as drawn`);
      ok(rows.b.filter((x) => x.p >= 0.5).every((x) => near(x.d, 0, 0.3)), `${tag} b: not held as drawn from mid screen on: ${rows.b.map((x) => x.d.toFixed(1)).join(" ")}`);
      ok(rows.b.filter((x) => x.p > 0 && x.p < 0.5).every((x) => x.d < -0.3), `${tag} b: does not move into place before mid screen`);
      ok(near(rows.c.at(-1).d, 4, 0.3), `${tag} c: ends ${rows.c.at(-1).d.toFixed(2)} percent below, expected 4`);
      ok(near(rows.today.at(-1).d, 19, 0.3), `${tag} today: control ends ${rows.today.at(-1).d.toFixed(2)} percent, expected 19`);
      await ctx.close();
    }
    finish("VERSIONS_OK");
  }

  if (mode === "size") {
    for (const vp of WIDTHS) {
      const { page, ctx, at } = await open(browser, base, vp);
      const t = await drawnTop(page, at);
      await setVersion(page, "a", { from: 0, to: 0 }); await at(MONDAI, 0.5); const a = await laptop(page);
      ok(near(a.w / t.w, 1.08, 0.003), `${vp[0]}: laptop ${a.w.toFixed(1)} wide against today's ${t.w.toFixed(1)}, ratio ${(a.w / t.w).toFixed(4)}`);
      ok(near(a.top, t.top, 0.6), `${vp[0]}: the bigger laptop's top sits at ${a.top.toFixed(1)}, drawn at ${t.top.toFixed(1)}`);
      for (const v of ["a", "b", "c"]) {
        await setVersion(page, v);
        for (const p of [0, 0.5, 1]) { await at(MONDAI, p); const m = await laptop(page); ok(m.foot > 10, `${vp[0]} ${v} p${p}: the chair's foot is only ${m.foot.toFixed(1)} px below the frame`); }
      }
      await ctx.close();
    }
    finish("SIZE_OK");
  }

  if (mode === "haven") {
    for (const vp of WIDTHS) {
      const { page, ctx, at } = await open(browser, base, vp);
      await setVersion(page, "a");
      const yp = () => page.evaluate((s) => window.gsap.getProperty(document.querySelector(`${s} .wk-par`), "yPercent"), HAVEN);
      await at(HAVEN, 1); ok(near(await yp(), 19, 0.35), `${vp[0]}: Haven at the end ${(await yp()).toFixed(2)}, expected 19`);
      await at(HAVEN, 0.5); ok(near(await yp(), 9.5, 0.35), `${vp[0]}: Haven midpoint ${(await yp()).toFixed(2)}`);
      await page.evaluate(() => window.EditPanel.group("home-b-mondai").set({ haven: false })); await page.waitForTimeout(100);
      for (const p of [0, 1]) { await at(HAVEN, p); ok(near(await yp(), 9.5, 0.05), `${vp[0]} off p${p}: Haven at ${(await yp()).toFixed(2)}, expected held at 9.5`); }
      await ctx.close();
    }
    finish("HAVEN_OK");
  }

  if (mode === "tuner") {
    const js = readFileSync(path.join(site, DIR, "home-b.js"), "utf8");
    const keys = [...(js.match(/const MONDAI = \{([^}]*)\}/) || [, ""])[1].matchAll(/(\w+):/g)].map((m) => m[1]);
    ok(keys.length === 5, "MONDAI not found in home-b.js");
    ok(/haven: true/.test(js.match(/const PARALLAX = \{[^}]*\}/)[0]), "PARALLAX has no haven key");
    const { page, ctx } = await open(browser, base, [1440, 900]);
    await setVersion(page, "c");
    const v = await page.evaluate(() => window.EditPanel.group("home-b-mondai").values());
    ok(v.from === -8 && v.to === 4 && v.size === 1.08 && v.ends === "top", "picking C did not load its values: " + JSON.stringify(v));
    const m = await page.evaluate(() => ({ ...window.HomeB.mondai }));
    ok(m.from === -8 && m.to === 4 && m.version === "c", "picking C did not reach MONDAI: " + JSON.stringify(m));
    ok(JSON.stringify(Object.keys(v).sort()) === JSON.stringify([...keys, "haven"].sort()), `panel keys ${Object.keys(v)} against MONDAI ${keys} and haven`);
    const text = await page.evaluate(() => window.EditPanel.copyText());
    for (const k of ["Version", "Starts at", "Ends at", "Size", "Drift ends when", "Haven parallax"]) ok(text.includes(`  ${k}: `), `Copy values does not name ${k}`);
    await page.evaluate(() => window.EditPanel.group("home-b-mondai").set({ from: -10 })); await page.waitForTimeout(300);
    await page.reload({ waitUntil: "load" });
    await page.waitForFunction(() => window.EditPanel && window.EditPanel.group("home-b-mondai")); await page.waitForTimeout(300);
    const back = await page.evaluate(() => [window.EditPanel.group("home-b-mondai").get("from"), window.HomeB.mondai.from, window.HomeB.mondai.version]);
    ok(back[0] === -10 && back[1] === -10 && back[2] === "c", "after a reload: " + JSON.stringify(back));
    await ctx.close();
    finish("TUNER_OK");
  }

  if (mode === "reduced") {
    for (const vp of [[1440, 900], [390, 844]]) {
      const t = await open(browser, base, vp, { reduced: true, path: TODAY }); await t.at(MONDAI, 0.5);
      const todayL = await laptop(t.page); await t.ctx.close();
      const { page, ctx, at } = await open(browser, base, vp, { reduced: true });
      const pos = [];
      for (const p of [0, 0.5, 1]) { await at(MONDAI, p); pos.push(await laptop(page)); }
      ok(pos.every((m) => near(m.top, pos[0].top, 0.3)), `${vp[0]}: Mondai moves with scroll under reduced motion`);
      ok(near(pos[0].top, todayL.top, 0.6), `${vp[0]}: laptop top ${pos[0].top.toFixed(1)} against drawn ${todayL.top.toFixed(1)}`);
      ok(near(pos[0].w / todayL.w, 1.08, 0.003), `${vp[0]}: laptop not at the version size (${(pos[0].w / todayL.w).toFixed(4)})`);
      await ctx.close();
    }
    finish("REDUCED_OK");
  }

  if (mode === "clean") {
    for (const vp of WIDTHS) {
      const { page, ctx, errors } = await open(browser, base, vp, {
        beforeLoad: () => { window.__cls = 0; new PerformanceObserver((l) => { for (const e of l.getEntries()) if (!e.hadRecentInput) window.__cls += e.value; }).observe({ type: "layout-shift", buffered: true }); },
      });
      for (let y = 0; y <= 1.001; y += 0.1) { await page.evaluate((y) => scrollTo(0, (document.documentElement.scrollHeight - innerHeight) * y), y); await page.waitForTimeout(150); }
      const cls = await page.evaluate(() => window.__cls);
      ok(cls < 0.01, `${vp[0]}: layout shift ${cls.toFixed(4)}`);
      ok(errors.length === 0, `${vp[0]}: console errors: ${errors.join(" | ")}`);
      await ctx.close();
    }
    const d = git(["diff", "--name-only", "origin/claude/home-branch-2", "--", "site", ":(exclude)site/dev"]);
    const u = git(["ls-files", "--others", "--exclude-standard", "--", "site", ":(exclude)site/dev"]);
    ok(d.status === 0 && !d.stdout.trim() && !u.stdout.trim(), "site files outside site/dev changed: " + (d.stdout + u.stdout + d.stderr).trim());
    const mb = git(["merge-base", "HEAD", "origin/claude/home-b2-parallax"]).stdout.trim();
    const pd = git(["diff", "--name-only", mb, "--", "site/dev/home-b-parallax"]);
    ok(!!mb && !pd.stdout.trim(), "site/dev/home-b-parallax changed: " + pd.stdout.trim());
    finish("CLEAN_OK");
  }

  if (mode === "toolcheck") {
    const tool = "/home/user/ritacompany/claude-harness/skills/tool-defaults/scripts/tool-check.mjs";
    ok(existsSync(tool), "tool-check.mjs not found (clone ritacompany/claude-harness to /home/user/ritacompany/claude-harness)");
    if (existsSync(tool)) {
      const out = path.join(root, "output/tool-check/home-b-mondai"); mkdirSync(out, { recursive: true });
      const r = await new Promise((done) => {
        const c = spawn(process.execPath, [tool, base + PAGE, "--out", out], { env: { ...process.env, NODE_PATH: "/opt/node-tools/node_modules" } });
        let stdout = "", stderr = ""; c.stdout.on("data", (d) => (stdout += d)); c.stderr.on("data", (d) => (stderr += d));
        const kill = setTimeout(() => c.kill(), 240000);
        c.on("close", (status) => { clearTimeout(kill); done({ status, stdout, stderr }); });
      });
      writeFileSync(path.join(out, "report.txt"), (r.stdout || "") + (r.stderr || ""));
      const problems = (r.stdout || "").split("\n").filter((l) => /^\w+: /.test(l) && !/^tool-check/.test(l));
      const others = problems.filter((l) => !/^save: /.test(l));
      let saved = false;
      if (problems.some((l) => /^save: /.test(l))) {
        const { page, ctx } = await open(browser, base, [1440, 900]);
        await setVersion(page, "a", { size: 1.12 }); await page.waitForTimeout(200);
        await page.reload({ waitUntil: "load" });
        await page.waitForFunction(() => window.EditPanel && window.EditPanel.group("home-b-mondai")); await page.waitForTimeout(300);
        saved = (await page.evaluate(() => window.HomeB.mondai.size)) === 1.12;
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
      const c = spawn(process.execPath, [path.join(root, "scripts/live-capture.mjs"), "--page", base + PAGE, "--target", MONDAI, "--items", `${MONDAI} .wk-media-mondai__art`, "--dur", "3"],
        { cwd: root, env: { ...process.env, PLAYWRIGHT_MODULE: process.env.PLAYWRIGHT_MODULE || "/opt/node-tools/node_modules/playwright/index.mjs" } });
      let out = ""; c.stdout.on("data", (d) => (out += d)); c.stderr.on("data", (d) => (out += d));
      c.on("close", (status) => done({ status, out }));
    });
    mkdirSync(path.join(root, "output/motion/live/home-b-mondai"), { recursive: true });
    writeFileSync(path.join(root, "output/motion/live/home-b-mondai/check.txt"), r.out);
    // The drift travels by design, which live-capture flags as a rise on entry and says is fine when the style
    // guide declares it. Accepted only on the motion runs, only with the declaration in the style guide, and
    // only when the reduced motion runs show the art never moving; every other P0 still fails.
    const rep = JSON.parse(readFileSync(path.join(root, "output/motion/live/home-b-mondai/report.json"), "utf8"));
    const guide = readFileSync(path.join(root, "docs/motion/home-b-mondai/style_guide.md"), "utf8");
    const declared = /travels by design/i.test(guide);
    const others = rep.p0.filter((x) => !(declared && /^\d+-motion: items 1 travel \d+ px while visible/.test(x)));
    const still = rep.runs.filter((x) => x.reduced).every((x) => x.items.every((i) => i.start === null && i.travelPx === 0));
    ok(/LIVE_CAPTURE_(CLEAN|P0)/.test(r.out), "live-capture did not finish:\n" + r.out.split("\n").slice(-20).join("\n"));
    ok(others.length === 0, "live-capture P0: " + others.join(" | "));
    ok(still, "the art moves under reduced motion");
    ok(rep.runs.every((x) => x.cls < 0.01), "layout shift in a capture run");
    finish("CAPTURE_OK");
  }
  if (!["nomarquee", "versions", "size", "haven", "tuner", "reduced", "clean", "toolcheck", "capture"].includes(mode)) {
    console.log("Usage: node scripts/check-home-b-mondai.mjs <nomarquee|versions|size|haven|tuner|reduced|clean|toolcheck|capture>"); process.exitCode = 2;
  }
} finally {
  await browser.close(); server.close();
}
