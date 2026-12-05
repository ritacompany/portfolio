// Bundles a motion lab page into one self contained HTML file: stylesheets, fonts, images, classic scripts
// and the motion.js module are all inlined, so the file opens anywhere (a browser from disk, an artifact,
// his other account reading the repo) and still looks and scrolls exactly as the page in site/.
//
//   node scripts/bundle-standalone.mjs site/motion-lab/capabilities-accordion.html docs/motion/capabilities-accordion/live.html
//
// Prints BUNDLE_OK <bytes> and fails if any local reference is left unresolved.
import { readFileSync, writeFileSync } from "node:fs";
import path from "node:path";

const [src, out] = process.argv.slice(2);
if (!src || !out) { console.error("usage: bundle-standalone.mjs <page.html> <out.html>"); process.exit(2); }
const dir = path.dirname(path.resolve(src));
const mime = { ".woff2": "font/woff2", ".svg": "image/svg+xml", ".png": "image/png", ".jpg": "image/jpeg", ".webp": "image/webp" };
const dataUri = (file) => `data:${mime[path.extname(file)] || "application/octet-stream"};base64,${readFileSync(file).toString("base64")}`;
const local = (ref) => !/^(https?:|data:|#|\/\/)/.test(ref);

// url(...) inside a stylesheet resolves against that stylesheet's folder.
const inlineCss = (css, base) => css.replace(/url\(\s*["']?([^"')]+)["']?\s*\)/g, (m, ref) => (local(ref) ? `url("${dataUri(path.resolve(base, ref))}")` : m));

let html = readFileSync(src, "utf8");

html = html.replace(/<link\s+rel="stylesheet"\s+href="([^"]+)"\s*\/?>/g, (m, href) => {
  const file = path.resolve(dir, href);
  return `<style>/* ${href} */\n${inlineCss(readFileSync(file, "utf8"), path.dirname(file))}</style>`;
});
html = html.replace(/<style>([\s\S]*?)<\/style>/g, (m, css) => `<style>${inlineCss(css, dir)}</style>`);
html = html.replace(/<script\s+src="([^"]+)"><\/script>/g, (m, s) => `<script>/* ${s} */\n${readFileSync(path.resolve(dir, s), "utf8").replace(/<\/script/gi, "<\\/script")}</script>`);
html = html.replace(/<img([^>]*?)\ssrc="([^"]+)"/g, (m, pre, s) => (local(s) ? `<img${pre} src="${dataUri(path.resolve(dir, s))}"` : m));
// Module imports: inline the imported file with its export keywords removed.
html = html.replace(/^\s*import\s*\{[^}]*\}\s*from\s*"([^"]+)";\s*$/gm, (m, s) =>
  `/* ${s} */\n${readFileSync(path.resolve(dir, s), "utf8").replace(/^export\s+/gm, "")}`);

const left = [...html.matchAll(/(?:href|src)="(?!data:|https?:|#)([^"]+)"|url\("(?!data:)([^"]+)"\)|from\s+"(\.[^"]+)"/g)].map((m) => m[1] || m[2] || m[3]);
if (left.length) { console.error("FAIL unresolved local references: " + left.join(", ")); process.exit(1); }
writeFileSync(out, html);
console.log(`BUNDLE_OK ${Buffer.byteLength(html)}`);
