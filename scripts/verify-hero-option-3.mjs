// Checks for the Hero option 3 page (site/dev/hero-option-3/, Figma 5324:19620). Serves site/ itself on a free port.
// Usage: node scripts/verify-hero-option-3.mjs <mode> [out]
//   shot <width> <out.png>   screenshot the page at that width (frame height at 1440, full page otherwise)
//   geometry                 1440: every element's box against the Figma numbers, prints GEOMETRY_OK n/n
//   pixels                   1440: render against the Figma export, prints PIXELS_OK <mean diff>
//   layout                   390, 768, 1024, 1199, 1200, 1440, 1920: no sideways scroll, nothing overlaps the copy,
//                            every image loaded, prints LAYOUT_OK n/n
//   scope                    only the hero page, this script and its ledger differ from main, prints SCOPE_OK
//   selftest                 proves geometry and pixels can fail: shifts the wordmark 6 px, prints SELFTEST_OK
import { createServer } from "node:http";
import { readFileSync, statSync, existsSync, writeFileSync, mkdtempSync } from "node:fs";
import { extname, join, normalize, resolve } from "node:path";
import { tmpdir } from "node:os";
import { spawnSync } from "node:child_process";
import { createRequire } from "node:module";
const { chromium } = createRequire(import.meta.url)("playwright");

const repo = resolve(new URL("..", import.meta.url).pathname);
const root = join(repo, "site");
const types = { ".html": "text/html", ".css": "text/css", ".js": "text/javascript", ".svg": "image/svg+xml", ".webp": "image/webp", ".png": "image/png", ".woff2": "font/woff2" };
const server = createServer((req, res) => {
  let path = normalize(decodeURIComponent(new URL(req.url, "http://x").pathname)).replace(/^\/+/, "");
  let file = join(root, path);
  if (existsSync(file) && statSync(file).isDirectory()) file = join(file, "index.html");
  if (!file.startsWith(root) || !existsSync(file)) { res.writeHead(404); res.end(); return; }
  res.writeHead(200, { "content-type": types[extname(file)] || "application/octet-stream" });
  res.end(readFileSync(file));
});
await new Promise((r) => server.listen(0, "127.0.0.1", r));
const url = `http://127.0.0.1:${server.address().port}/dev/hero-option-3/`;
const browser = await chromium.launch();

async function open(width, height = 900, shift = 0) {
  const page = await browser.newPage({ viewport: { width, height }, deviceScaleFactor: 1 });
  await page.goto(url, { waitUntil: "networkidle" });
  await page.evaluate(() => document.fonts.ready);
  if (shift) await page.addStyleTag({ content: `.hx__name { translate: ${shift}px ${shift}px; }` });
  return page;
}
const done = (code) => { browser.close().then(() => { server.close(); process.exit(code); }); };

// Figma 5324:19620 at 1440 (get_design_context). Text tops are cap tops, as Figma trims text to cap height.
const FIGMA = {
  ".hx": { x: 0, y: 0, w: 1440, h: 817 },
  ".hx-nav": { x: 0, y: 0, w: 1440, h: 52 },
  ".navbar__logo": { x: 40, w: 47.358, h: 14.037 },
  ".navbar__role": { x: 389.358 },
  ".hx__name": { x: -77.29, y: 158.47 },
  ".hx__portrait": { x: -41.46, y: 71.53, w: 823.913, h: 747.269 },
  ".hx__lead": { x: 857, y: 522.26, w: 404.264 },
  ".hx__city": { x: 857, y: 627 },
  ".hx__move img": { x: 857, w: 16, h: 16 },
  ".link-nav[aria-label=Contact]": { right: 1400 + 6 },
};
async function geometry(shift = 0) {
  const page = await open(1440, 817, shift);
  const boxes = await page.evaluate((sels) => Object.fromEntries(sels.map((s) => {
    const r = document.querySelector(s).getBoundingClientRect();
    return [s, { x: r.left, y: r.top, w: r.width, h: r.height, right: r.right }];
  })), Object.keys(FIGMA));
  await page.close();
  let ok = 0, total = 0;
  const lines = [];
  for (const [sel, want] of Object.entries(FIGMA)) for (const [k, v] of Object.entries(want)) {
    total++;
    const got = boxes[sel][k];
    const pass = Math.abs(got - v) <= 1.5;
    if (pass) ok++;
    lines.push(`${pass ? "ok  " : "FAIL"} ${sel} ${k} figma ${v} built ${got.toFixed(2)}`);
  }
  return { ok, total, lines };
}
// The wordmark's glyphs, the copy and the portrait, compared with the Figma export. Mean channel difference over the
// frame and the share of pixels more than 48 levels off, both in Python (PIL), which the repo's other checks use.
async function pixels(shift = 0) {
  const dir = mkdtempSync(join(tmpdir(), "hx-"));
  const out = join(dir, "built.png");
  const page = await open(1440, 817, shift);
  await page.screenshot({ path: out });
  await page.close();
  const py = `
from PIL import Image, ImageChops
a = Image.open(${JSON.stringify(out)}).convert("L")
b = Image.open(${JSON.stringify(join(root, "dev/hero-option-3/figma-1440.png"))}).convert("L")
d = ImageChops.difference(a, b)
h = d.histogram()
n = a.size[0] * a.size[1]
mean = sum(i * c for i, c in enumerate(h)) / n
off = sum(h[49:]) / n
print(f"{mean:.3f} {off:.4f}")`;
  const r = spawnSync("python3", ["-I", "-c", py], { encoding: "utf8" });
  const [mean, off] = r.stdout.trim().split(" ").map(Number);
  return { mean, off, pass: r.status === 0 && mean < 1.6 && off < 0.009 };
}

const mode = process.argv[2];
if (mode === "shot") {
  const width = Number(process.argv[3]);
  const page = await open(width, width >= 1200 ? Math.round(817 * Math.min(width, 1920) / 1440) : 900);
  await page.screenshot({ path: process.argv[4], fullPage: width < 1200 });
  console.log(`SHOT ${width}`);
  done(0);
} else if (mode === "geometry") {
  const g = await geometry();
  console.log(g.lines.join("\n"));
  const pass = g.ok === g.total;
  console.log(pass ? `GEOMETRY_OK ${g.ok}/${g.total}` : `GEOMETRY_FAIL ${g.ok}/${g.total}`);
  done(pass ? 0 : 1);
} else if (mode === "pixels") {
  const p = await pixels();
  console.log(p.pass ? `PIXELS_OK mean ${p.mean} off ${p.off}` : `PIXELS_FAIL mean ${p.mean} off ${p.off}`);
  done(p.pass ? 0 : 1);
} else if (mode === "layout") {
  const widths = [390, 768, 1024, 1199, 1200, 1440, 1920];
  let ok = 0;
  for (const w of widths) {
    const page = await open(w);
    const r = await page.evaluate(() => {
      const box = (s) => document.querySelector(s).getBoundingClientRect();
      const problems = [];
      if (document.documentElement.scrollWidth > innerWidth) problems.push(`scrolls sideways ${document.documentElement.scrollWidth}`);
      for (const img of document.images) if (!img.complete || !img.naturalWidth) problems.push(`image not loaded ${img.getAttribute("src")}`);
      for (const img of document.images) if (/figma\.com/.test(img.currentSrc)) problems.push("temporary Figma URL");
      const stage = box(".hx__stage"), lead = box(".hx__lead"), meta = box(".hx__meta"), pic = box(".hx__portrait"), hero = box(".hx");
      const nav = [...document.querySelectorAll(".hx-nav > *")].filter((e) => getComputedStyle(e).display !== "none").map((e) => e.getBoundingClientRect());
      for (let i = 1; i < nav.length; i++) if (nav[i].left < nav[i - 1].right) problems.push("navbar items overlap");
      if (nav.some((n) => n.right > innerWidth)) problems.push("navbar runs off the page");
      if (lead.right > Math.min(innerWidth, hero.right) - 16) problems.push(`copy too close to the edge ${lead.right}`);
      if (meta.top < lead.bottom + 8) problems.push("location sits on the copy");
      if (meta.bottom > hero.bottom) problems.push("location cropped by the hero");
      if (lead.left < pic.right - 1 && lead.top < Math.min(pic.bottom, stage.bottom, hero.bottom)) problems.push("copy over the portrait");
      return problems;
    });
    await page.close();
    console.log(`${r.length ? "FAIL" : "ok  "} ${w}${r.length ? " " + r.join("; ") : ""}`);
    if (!r.length) ok++;
  }
  console.log(ok === widths.length ? `LAYOUT_OK ${ok}/${widths.length}` : `LAYOUT_FAIL ${ok}/${widths.length}`);
  done(ok === widths.length ? 0 : 1);
} else if (mode === "scope") {
  // Everything this branch changed, committed or not, must be the hero page, this script or its ledger.
  const git = (args) => spawnSync("git", args, { cwd: repo, encoding: "utf8" }).stdout;
  const changed = [...git(["diff", "--name-only", "origin/main...HEAD"]).split("\n"), ...git(["status", "--porcelain"]).split("\n").map((l) => l.slice(3))]
    .map((f) => f.trim()).filter(Boolean);
  const outside = changed.filter((f) => !/^(site\/dev\/hero-option-3\/|scripts\/verify-hero-option-3\.mjs$|reports\/hero-option-3\/)/.test(f));
  console.log(outside.length ? `OUTSIDE ${outside.join(" ")}` : `SCOPE_OK ${changed.length} files`);
  done(outside.length ? 1 : 0);
} else if (mode === "selftest") {
  const g = await geometry(6);
  const p = await pixels(6);
  const pass = g.ok < g.total && !p.pass;
  console.log(pass ? "SELFTEST_OK geometry and pixels both catch a 6 px shift" : `SELFTEST_FAIL geometry ${g.ok}/${g.total} pixels ${p.pass}`);
  done(pass ? 0 : 1);
} else {
  console.error("mode: shot, geometry, pixels, layout or selftest");
  done(2);
}
