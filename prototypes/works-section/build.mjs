#!/usr/bin/env node
// Builds page/: home/ (a fresh copy of the real home page with the mouse, the turning objects and the card words live on it) and
// index.html (the tool). site/ and the three tools this one brings together are read and never changed. Usage: node build.mjs [home|tool|flat]
import { execFileSync } from 'node:child_process'; import { readFileSync, writeFileSync, rmSync, readdirSync, statSync, mkdirSync, copyFileSync, existsSync } from 'node:fs'; import { dirname, join } from 'node:path'; import { fileURLToPath } from 'node:url'; import { plug } from './src/screen/plug.mjs';
const here = dirname(fileURLToPath(import.meta.url)), only = process.argv[2], out = join(here, 'page/home'), site = join(here, '../../site'), mouse = join(here, '../mouse-tool'), work = join(here, '../work-animations'), three = join(site, 'vendor/three-0.170'); mkdirSync(join(here, 'page'), { recursive: true });
const pack = (from, to) => { const a = [from, '--bundle', '--format=iife', '--charset=utf8', '--legal-comments=inline', '--log-level=error', '--loader:.webp=dataurl', '--loader:.txt=json', `--alias:three=${three}/three.module.min.js`, `--alias:three/addons=${three}/addons`, `--outfile=${to}`]; process.env.ESBUILD ? execFileSync(process.env.ESBUILD, a, { stdio: 'inherit' }) : execFileSync('npx', ['--yes', 'esbuild@0.25.0', ...a], { stdio: 'inherit' }); };
const read = (p) => readFileSync(p, 'utf8'), safe = (s) => s.replace(/<\/script/g, '<\\/script');
if (only !== 'tool' && only !== 'flat') {
  const file = (f) => join(out, f), put = (f, s) => writeFileSync(file(f), s), n = (s, a) => (typeof a === 'string' ? s.split(a).length - 1 : (s.match(new RegExp(a.source, a.flags + 'g')) || []).length);
  const swap = (f, a, b, times = 1) => { const s = read(file(f)); if (n(s, a) !== times) throw new Error(`${f}: expected "${String(a).slice(0, 60)}" ${times} time(s), found ${n(s, a)}. The site changed, so look again`); put(f, typeof a === 'string' ? s.replaceAll(a, () => b) : s.replace(a, () => b)); };
  execFileSync('node', [join(here, '../../scripts/review-preview/build.mjs'), '.', out, 'Home'], { stdio: 'ignore' });
  // the mouse: the tool's cursor in place of the site's own (as in ../mouse-tool/build-home.mjs)
  swap('css/components.css', /\/\* Site cursor \(docs\/motion\/site-cursor\/\)[\s\S]*?\.site-cursor\.is-reduced \* \{[^}]*\}/, read(join(mouse, 'engine/site-cursor.css')).replaceAll('url(/assets/', 'url(../assets/'));
  swap('css/work-grid.css', /body:has\(\.wg-card\.is-hover\) \.site-cursor\[data-state="pill"\] \.site-cursor__shape \{[^}]*\}/, ''); copyFileSync(join(mouse, 'engine/site-cursor.js'), file('js/site-cursor.js'));
  // the turning objects (as in ../work-animations/build.mjs): the laptop is drawn by them, the phone is handed over to them, and they set the hover
  swap('js/work-devices.js', "if (framework) makeDevice(framework, 'laptop');", ''); swap('js/work-devices.js', 'const S = {', 'const S = window.__siteValues = {'); swap('js/work-devices.js', "const canHover = matchMedia('(hover: hover) and (pointer: fine)').matches;", 'const canHover = false;');
  swap('js/work-grid.js', "if (e.pointerType !== 'touch') card.classList.add('is-hover');", ''); swap('js/work-grid.js', "card.addEventListener('pointerleave', () => card.classList.remove('is-hover'));", ''); { const t = join(here, 'src/.home.js'); writeFileSync(t, plug(read(join(work, 'src/home.js')))); try { pack(t, file('js/work-motion.js')); } finally { rmSync(t); } } // with the laptop's screen plugged in
  // the words on the cards
  put('css/work-grid.css', read(file('css/work-grid.css')) + '\n' + read(join(here, 'engine/card-text.css'))); copyFileSync(join(here, 'engine/card-text.js'), file('js/card-text.js')); copyFileSync(join(here, 'src/home-page.js'), file('js/home-page.js')); copyFileSync(join(here, '../wheel-scroll/src/wheel-scroll.js'), file('js/wheel-scroll.js')); copyFileSync(join(here, 'engine/page-scroll.js'), file('js/page-scroll.js'));
  put('css/home-mvp.css', read(file('css/home-mvp.css')) + '\n' + read(join(here, 'engine/cats.css')));
  swap('page.html', '<a class="wg-card" href="#"', '<a class="wg-card" href="next"', 2); swap('page.html', '</body>', ['work-motion', 'card-text', 'wheel-scroll', 'page-scroll', 'home-page'].map((f) => `<script src="js/${f}.js" defer></script>\n`).join('') + '</body>');
  for (const f of ['index.html', 'files.json', 'assets/work/laptop.glb', 'assets/work/laptop-screen.webp', 'assets/framework', 'assets/haven-end', 'assets/collection']) rmSync(file(f), { recursive: true, force: true });
  // keep only what the page leads to: a file stays when a file already kept names it
  const files = [], walk = (d) => { for (const f of readdirSync(d)) { const p = join(d, f); statSync(p).isDirectory() ? walk(p) : files.push(p); } }; walk(out);
  const kept = new Set([file('page.html')]), text = (p) => (/\.(html|css|js|svg)$/.test(p) && !p.endsWith('work-motion.js') ? read(p) : ''); for (const p of kept) { const t = text(p); for (const f of files) { const name = f.split('/').pop(), dir = f.split('/').at(-2); if (!kept.has(f) && t.includes(name) && (!/^three/.test(dir) || t.includes(dir + '/' + name) || p.includes('/' + dir + '/'))) kept.add(f); } }
  for (const f of files) if (!kept.has(f)) rmSync(f); console.log(kept.size + ' files in page/home, ' + ([...kept].reduce((q, f) => q + statSync(f).size, 0) / 1e6).toFixed(1) + ' MB');
}
if (!only || only === 'flat') pack(join(here, 'src/screen/flat.js'), join(here, 'page/.flat.js')); // the screen by itself, for the checks
if (only !== 'home' && only !== 'flat') {
  const tmp = join(here, 'page/.app.js'), kit = join(mouse, 'vendor/kit'); pack(join(here, 'src/app.js'), tmp); const app = safe(read(tmp)); rmSync(tmp);
  const fonts = [400, 500, 700].map((w) => `@font-face{font-family:"Satoshi";src:url(data:font/woff2;base64,${readFileSync(join(site, `assets/fonts/satoshi-${w}.woff2`)).toString('base64')}) format("woff2");font-weight:${w}}`).join('\n');
  const all = read(join(site, 'css/tokens.css')), tokens = ':root{' + ['--neutral-000', '--neutral-100', '--neutral-900', '--font', '--ease-quart-out'].map((k) => { const m = all.match(new RegExp(k + ':\\s*([^;]+);')); if (!m) throw new Error('no ' + k); return `${k}:${m[1]}`; }).join(';') + '}';
  const parts = { FONTS: fonts, TOKENS: tokens, CURSOR: read(join(mouse, 'engine/site-cursor.css')).replaceAll(/::view-transition[^{]*\{[^}]*\}/g, ''), LOOK: read(join(mouse, 'src/look.css')) + '\n' + read(join(here, 'src/look.css')), ENGINE: safe(read(join(mouse, 'engine/site-cursor.js'))), APP: app };
  let html = read(join(here, 'src/page.html')); for (const [k, v] of Object.entries(parts)) { if (!html.includes(`>${k}<`)) throw new Error('page.html has no place for ' + k); html = html.replace(`>${k}<`, () => `>${v}<`); }
  const mid = join(kit, '.works.html'); writeFileSync(mid, html); try { execFileSync('node', [join(kit, 'inline.mjs'), mid, join(here, 'page/index.html')], { stdio: 'inherit' }); } finally { rmSync(mid); }
  // the big set of shapes comes from the private swipe repo beside this one; without it the tool still works with its own shapes
  const set = process.env.SHAPE_PACK || join(here, '../../../swipe/resources/abstract-shapes/pack.json'); if (existsSync(set)) writeFileSync(join(here, 'page/pack.js'), 'window.__shapePack=' + read(set) + ';'); else console.log('no shape pack found, so the abstract shapes are left out: attach ritacompany/swipe');
}
