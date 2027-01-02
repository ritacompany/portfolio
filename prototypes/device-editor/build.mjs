#!/usr/bin/env node
// Builds page/: home/ (the works section's own copy of the home page, with Chadwick's settings for it, the laptop from look/laptop.js and the phone
// from look/phone-look.js) and index.html (the tool). site/ and the other tools are read and never changed.
// Usage: node build.mjs [home|tool|check]. check: a home page that also holds Laptop look as it was, to compare with. ESBUILD=/path/to/esbuild skips npx
import { execFileSync } from 'node:child_process'; import { readFileSync, writeFileSync, rmSync, mkdirSync, copyFileSync, cpSync } from 'node:fs'; import { join } from 'node:path'; import { here, root, box, load, esbuild } from './works.mjs';
const page = join(here, 'page'), only = process.argv[2], read = (p) => readFileSync(p, 'utf8'); mkdirSync(page, { recursive: true });
const swap = (f, a, b) => { const s = read(f); if (s.split(a).length !== 2) throw new Error(`${f} no longer has "${a.slice(0, 60)}" once, so look again`); writeFileSync(f, s.replace(a, () => b)); };
if (only !== 'tool') {
  const b = box(), out = join(page, only === 'check' ? 'check' : 'home'), works = b.works;
  try {
    copyFileSync(join(here, 'src/plug.mjs'), join(works, 'src/screen/mine.mjs')); { const f = join(works, 'src/screen/plug.mjs'); writeFileSync(f, "import { mine } from './mine.mjs';\n" + read(f)); swap(f, 'export const plug = (s) =>', 'export const plug = (s) => mine(theirs(s)); const theirs = (s) =>'); }
    if (only === 'check') { const f = join(works, 'src/screen/mine.mjs'); swap(f, "import { dress as dressLaptop,", "import { dress as dress0 } from '../../laptop-look/look/laptop-look.js';\\nimport { dress as dressLaptop,"); swap(f, 'stats.look1 = { dress: dressLaptop,', 'stats.look1 = { dress0, dress: dressLaptop,'); }
    // what the works section tool sends its page for Chadwick's settings, worked out by its own code
    const W = load(join(works, 'src/settings.js'), join(b.at, 'settings.cjs')), s = W.clean(JSON.parse(read(join(here, 'picks/works-section.json'))));
    const sent = { mouse: W.toCursor(s, () => null), words: W.toText(s), ground: W.toGround(s), wait: s.wWait, scroll: W.toScroll(false), work: { ...W.toWork(s), screen: W.toScreen(s) }, speed: s.wSpeed };
    writeFileSync(join(works, 'src/home-page.js'), read(join(here, 'src/page-both.js')).replace("'WORKS'", () => JSON.stringify(sent)));
    execFileSync('node', [join(works, 'build.mjs'), 'home'], { stdio: 'inherit' }); rmSync(out, { recursive: true, force: true }); cpSync(join(works, 'page/home'), out, { recursive: true });
  } finally { b.done(); }
  copyFileSync(join(here, 'look/phone-look.js'), join(out, 'js/phone-look.js')); copyFileSync(join(here, 'look/phone-screen.webp'), join(out, 'assets/work/phone-screen-haven.webp')); writeFileSync(join(out, 'css/work-grid.css'), read(join(out, 'css/work-grid.css')) + '\n' + read(join(here, 'src/page-both.css')));
}
if (only !== 'home' && only !== 'check') {
  // the tool only needs the settings and names of the phone, so that module goes in without the 3D library
  const b = box(), at = join(b.at, 'tool/device-editor'), tmp = join(b.at, 'app.js'), kit = join(root, 'prototypes/mouse-tool/vendor/kit'), old = "import * as THREE from '../vendor/three-0.170/three.module.min.js';";
  try {
    for (const d of ['src', 'look', 'picks']) cpSync(join(here, d), join(at, d), { recursive: true }); cpSync(join(root, 'prototypes/laptop-designer/src'), join(b.at, 'tool/laptop-designer/src'), { recursive: true }); swap(join(at, 'look/phone-look.js'), old, 'const THREE = { Color: class {}, MathUtils: {} };');
    esbuild(join(at, 'src/app.js'), '--bundle', '--minify-whitespace', '--format=iife', '--charset=utf8', '--log-level=error', '--define:import.meta.url="http://x/"', '--outfile=' + tmp); const app = read(tmp).replace(/<\/script/g, '<\\/script');
    let html = read(join(here, 'src/page.html')); for (const [k, v] of [['LOOK', read(join(root, 'prototypes/mouse-tool/src/look.css')) + '\n' + read(join(here, 'src/look.css'))], ['APP', app]]) { if (!html.includes(`>${k}<`)) throw new Error('page.html has no place for ' + k); html = html.replace(`>${k}<`, () => `>${v}<`); }
    const k2 = join(b.at, 'kit'); cpSync(kit, k2, { recursive: true }); writeFileSync(join(k2, 'tool.html'), html); execFileSync('node', [join(k2, 'inline.mjs'), join(k2, 'tool.html'), join(page, 'index.html')], { stdio: 'inherit' });
  } finally { b.done(); }
}
