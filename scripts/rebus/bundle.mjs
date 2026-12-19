// Bundles the rebus options page (site/dev/rebus) for publishing as one artifact: the page, its starter chrome, the
// in-place frame and only the site files the frame loads, with root paths made relative.
// Usage: node scripts/rebus/bundle.mjs <out dir>. Prints the files list for the Artifact publish.
import { cpSync, existsSync, mkdirSync, readFileSync, readdirSync, rmSync, statSync, writeFileSync } from "node:fs";
import { dirname, join, relative, resolve } from "node:path";

const out = resolve(process.argv[2] || "rebus-bundle");
const site = resolve(new URL("../../site/", import.meta.url).pathname);
const dev = join(site, "dev/rebus");
rmSync(out, { recursive: true, force: true });
mkdirSync(out, { recursive: true });

for (const f of ["index.html", "tool.css", "tool.js", "rebus.css"]) cpSync(join(dev, f), join(out, f));
cpSync(join(dev, "fonts"), join(out, "fonts"), { recursive: true });

const copy = (p) => { const src = join(site, p); if (!existsSync(src)) return; mkdirSync(join(out, dirname(p)), { recursive: true }); cpSync(src, join(out, p)); };
let frame = readFileSync(join(dev, "frame.html"), "utf8");
for (const [, p] of frame.matchAll(/(?:src|href)="\/([^"#]+\.(?:css|js|svg|webp|png|woff2))"/g)) if (!p.startsWith("dev/")) copy(p);
frame = frame.replace(/(src|href)="\/dev\/rebus\//g, '$1="').replace(/(src|href)="\/(?!\/)/g, '$1="').replace(/href="(?![a-z]+\.|#)[^"]*\/"/g, 'href="#"');
frame = frame.replace(/href=""/g, 'href="#"');
writeFileSync(join(out, "frame.html"), frame);

// Stylesheets sit in css/, so their root url(/...) paths become ../...; copy every file they point at.
for (const f of readdirSync(join(out, "css"))) {
  const p = join(out, "css", f);
  let css = readFileSync(p, "utf8");
  for (const [, u] of css.matchAll(/url\(["']?\/([^"')]+)["']?\)/g)) copy(u);
  for (const [, u] of css.matchAll(/url\(["']?\.\.\/([^"')]+)["']?\)/g)) copy(u);
  css = css.replace(/url\((["']?)\/(?!\/)/g, "url($1../");
  writeFileSync(p, css);
}
const files = [];
(function walk(d) { for (const f of readdirSync(d)) { const p = join(d, f); statSync(p).isDirectory() ? walk(p) : files.push(relative(out, p)); } })(out);
const map = Object.fromEntries(files.filter((f) => f !== "index.html").map((f) => [f, f]));
writeFileSync(join(out, "files.json"), JSON.stringify(map, null, 1));
console.log(`${files.length} files in ${out}`);
