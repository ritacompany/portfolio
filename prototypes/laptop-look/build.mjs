#!/usr/bin/env node
// Builds page/: home/ (the works section's own copy of the home page, with Chadwick's settings in it, the look on the laptop and the phone in
// Glossy) and index.html (the tool). site/ and the other tools are read and never changed: the work is done in a folder outside the repo.
// Usage: node build.mjs [home|tool]      ESBUILD=/path/to/esbuild skips npx
import { execFileSync } from 'node:child_process'; import { readFileSync, writeFileSync, rmSync, mkdirSync, copyFileSync, cpSync, symlinkSync, mkdtempSync, existsSync, readdirSync, statSync } from 'node:fs'; import { tmpdir } from 'node:os'; import { dirname, join } from 'node:path'; import { fileURLToPath } from 'node:url';
const here = dirname(fileURLToPath(import.meta.url)), root = join(here, '../..'), page = join(here, 'page'), only = process.argv[2], read = (p) => readFileSync(p, 'utf8'); mkdirSync(page, { recursive: true });
const esbuild = (...a) => (process.env.ESBUILD ? execFileSync(process.env.ESBUILD, a, { stdio: 'inherit' }) : execFileSync('npx', ['--yes', 'esbuild@0.25.0', ...a], { stdio: 'inherit' }));
const swap = (f, a, b) => { const s = read(f); if (s.split(a).length !== 2) throw new Error(`${f} no longer has "${a.slice(0, 60)}" once, so look again`); writeFileSync(f, s.replace(a, () => b)); };
if (only !== 'tool') {
  const box = mkdtempSync(join(tmpdir(), 'laptop-look-')), at = join(box, 'prototypes'), works = join(at, 'works-section'), out = join(page, 'home');
  try {
    mkdirSync(at); for (const d of ['site', 'scripts', 'docs']) symlinkSync(join(root, d), join(box, d)); for (const d of readdirSync(join(root, 'prototypes'))) if (d !== 'works-section') symlinkSync(join(root, 'prototypes', d), join(at, d)); cpSync(join(root, 'prototypes/works-section'), works, { recursive: true, filter: (f) => !/\/(page|release|shots|versions|audit)$/.test(f) });
    copyFileSync(join(here, 'src/plug.mjs'), join(works, 'src/screen/mine.mjs')); { const f = join(works, 'src/screen/plug.mjs'); writeFileSync(f, "import { mine } from './mine.mjs';\n" + read(f)); swap(f, 'export const plug = (s) =>', 'export const plug = (s) => mine(theirs(s)); const theirs = (s) =>'); }
    // what the works section tool sends its page for Chadwick's settings, worked out by its own code
    const cjs = join(box, 'settings.cjs'); esbuild(join(works, 'src/settings.js'), '--bundle', '--format=cjs', '--loader:.txt=json', '--log-level=error', '--outfile=' + cjs); const W = (await import(cjs)).default, s = W.clean(JSON.parse(read(join(here, 'picks/works-section-now.json'))).settings);
    const sent = { mouse: W.toCursor(s, () => null), words: W.toText(s), ground: W.toGround(s), wait: s.wWait, scroll: W.toScroll(false), work: { ...W.toWork(s), screen: W.toScreen(s) }, speed: s.wSpeed };
    writeFileSync(join(works, 'src/home-page.js'), read(join(here, 'src/laptop-page.js')).replace("'WORKS'", () => JSON.stringify(sent)));
    execFileSync('node', [join(works, 'build.mjs'), 'home'], { stdio: 'inherit' }); rmSync(out, { recursive: true, force: true }); cpSync(join(works, 'page/home'), out, { recursive: true });
  } finally { rmSync(box, { recursive: true, force: true }); }
  copyFileSync(join(here, 'phone/phone-look.js'), join(out, 'js/phone-look.js')); copyFileSync(join(here, 'phone/phone-screen.webp'), join(out, 'assets/work/phone-screen-haven.webp')); writeFileSync(join(out, 'css/work-grid.css'), read(join(out, 'css/work-grid.css')) + '\n' + read(join(here, 'src/laptop-page.css')));
}
if (only !== 'home') {
  // the tool only needs the settings and names in the look module, so it is bundled without the 3D library
  const work = join(page, '.work'), tmp = join(page, '.app.js'), kit = join(root, 'prototypes/mouse-tool/vendor/kit'); rmSync(work, { recursive: true, force: true }); for (const d of ['src', 'look']) cpSync(join(here, d), join(work, d), { recursive: true });
  swap(join(work, 'look/laptop-look.js'), "import * as THREE from 'three';", 'const THREE = { Color: class {}, MathUtils: {} };'); { const f = join(work, 'look/laptop-look.js'), s = read(f), a = s.indexOf('const RADIANCE'), b = s.indexOf('const PARS'); writeFileSync(f, s.slice(0, a) + "const RADIANCE = '';\n" + s.slice(b)); }
  esbuild(join(work, 'src/app.js'), '--bundle', '--format=iife', '--charset=utf8', '--log-level=error', '--outfile=' + tmp); const app = read(tmp).replace(/<\/script/g, '<\\/script'); rmSync(tmp); rmSync(work, { recursive: true });
  let html = read(join(here, 'src/page.html')); for (const [k, v] of [['LOOK', read(join(root, 'prototypes/mouse-tool/src/look.css')) + '\n' + read(join(here, 'src/look.css'))], ['APP', app]]) { if (!html.includes(`>${k}<`)) throw new Error('page.html has no place for ' + k); html = html.replace(`>${k}<`, () => `>${v}<`); }
  // the kit puts its parts in by relative path, so the page stands beside a copy of it for a moment
  const k2 = join(page, '.kit'); cpSync(kit, k2, { recursive: true }); writeFileSync(join(k2, 'laptop.html'), html); try { execFileSync('node', [join(k2, 'inline.mjs'), join(k2, 'laptop.html'), join(page, 'index.html')], { stdio: 'inherit' }); } finally { rmSync(k2, { recursive: true }); }
}
