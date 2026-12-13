// Copies the live Haven page into the flow timing tuner (site/dev/final-motion/flow-timing/haven/) with every path
// relative, so the tuner works from any folder: on the dev server, and in a review preview published from a
// folder rather than the domain root. Final motion pass, 29 Nov.
//   node reports/final-motion-2026-11-28/tools/snapshot-haven.mjs
// Run it again after any change to site/haven, so the tuner keeps running the shipped code. It also rewrites the
// file list inside the tuner (the <template id="haven-files"> block), which is what makes the review preview
// build (scripts/review-preview/build.mjs) copy the snapshot: it copies every src="/dev/..." the page names.
import { cpSync, mkdirSync, readFileSync, writeFileSync, rmSync, readdirSync, statSync } from "node:fs";
import { join, dirname, relative } from "node:path";
import { fileURLToPath } from "node:url";
import { execSync } from "node:child_process";

const repo = join(dirname(fileURLToPath(import.meta.url)), "..", "..", "..");
const site = join(repo, "site");
const tuner = join(site, "dev", "final-motion", "flow-timing");
const out = join(tuner, "haven");
const UP = "../../../../"; // from site/dev/final-motion/flow-timing/haven/ to site/

rmSync(out, { recursive: true, force: true });
mkdirSync(out, { recursive: true });
const skip = new Set(["profile-study.html"]); // a study page, not part of the case study
for (const f of readdirSync(join(site, "haven"))) if (!skip.has(f)) cpSync(join(site, "haven", f), join(out, f), { recursive: true });
// chat-rotate.js imports site/lib/motion.js; the preview build does not copy lib/, so it travels with the snapshot
mkdirSync(join(out, "_lib"), { recursive: true });
cpSync(join(site, "lib", "motion.js"), join(out, "_lib", "motion.js"));
// Loose files at the top of site/assets (the Satoshi fonts) are not copied by the preview build, which copies only
// its folders, so the ones Haven names travel with the snapshot too
mkdirSync(join(out, "_fonts"), { recursive: true });
const loose = new Set();
for (const f of readdirSync(join(site, "haven"))) if (/\.(html|css|js)$/.test(f)) for (const m of readFileSync(join(site, "haven", f), "utf8").matchAll(/(?:\.\.\/|["'(]\/)assets\/([^/"')]+\.(?:woff2|woff|ttf|otf))/g)) loose.add(m[1]);
for (const n of loose) cpSync(join(site, "assets", n), join(out, "_fonts", n));
// the page is renamed so the site has one Haven index; the tuner fetches page.html
cpSync(join(out, "index.html"), join(out, "page.html")); rmSync(join(out, "index.html"));

const rewrite = (text) => text
  .replace(/\.\.\/lib\//g, "./_lib/")
  .replace(/(?:\.\.\/|(?<=["'(])\/)assets\/([^/"')]+\.(?:woff2|woff|ttf|otf))/g, "_fonts/$1")
  .replace(/\.\.\/(assets|vendor|js|css)\//g, UP + "$1/")
  .replace(/(["'(`])\/(assets|css|js|vendor)\//g, "$1" + UP + "$2/");
const files = [];
(function walk(d) {
  for (const f of readdirSync(d)) {
    const p = join(d, f);
    if (statSync(p).isDirectory()) { walk(p); continue; }
    if (/\.(html|css|js|mjs)$/.test(f)) writeFileSync(p, rewrite(readFileSync(p, "utf8")));
    files.push(relative(tuner, p).split("\\").join("/"));
  }
})(out);
files.sort();

const sha = (() => { try { return execSync("git rev-parse --short HEAD", { cwd: repo }).toString().trim(); } catch { return "unknown"; } })();
const list = `<template id="haven-files" data-from="site/haven at ${sha}">\n${files.map((f) => `  <img alt="" src="/dev/final-motion/flow-timing/${f}">`).join("\n")}\n</template>`;
const page = join(tuner, "index.html");
const html = readFileSync(page, "utf8");
const next = /<template id="haven-files"[\s\S]*?<\/template>/.test(html)
  ? html.replace(/<template id="haven-files"[\s\S]*?<\/template>/, list)
  : html.replace("</body>", list + "\n</body>");
writeFileSync(page, next);
console.log(`SNAPSHOT_OK ${files.length} files from site/haven at ${sha}`);
