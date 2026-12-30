#!/usr/bin/env node
// Builds page/: index.html (the page Chadwick opens), home/ (a copy of the real home page with the turntable and the screen in it) and
// flat.js (the screen by itself, for the checks). site/, prototypes/laptop-designer/ and prototypes/work-animations/ are read and never changed.
// Usage: node build.mjs [flat|home|tool]
import { execFileSync } from 'node:child_process'; import { mkdirSync, readFileSync, writeFileSync, readdirSync, statSync } from 'node:fs'; import { dirname, join, relative } from 'node:path'; import { fileURLToPath } from 'node:url'; import { pack } from './pack.mjs'; import { plug } from './plug.mjs';
const here = dirname(fileURLToPath(import.meta.url)), only = process.argv[2], page = join(here, 'page'), out = join(page, 'home'), kit = join(here, '../laptop-designer/vendor/kit'); mkdirSync(page, { recursive: true });
if (!only || only === 'flat') pack(join(here, 'src/flat.js'), join(page, 'flat.js'));
if (!only || only === 'home') {
  const swap = (f, a, b) => { const s = readFileSync(join(out, f), 'utf8'); if (s.split(a).length !== 2) throw new Error(`${f} no longer has "${a}" once; the site changed, so look again`); writeFileSync(join(out, f), s.replace(a, () => b)); };
  execFileSync('node', [join(here, '../../scripts/review-preview/build.mjs'), '.', out, 'Home'], { stdio: 'ignore' });
  // the same changes to the copy as prototypes/work-animations/build.mjs makes: the site's laptop is left out and the phone and the hover are handed over
  swap('js/work-devices.js', "if (framework) makeDevice(framework, 'laptop');", ''); swap('js/work-devices.js', 'const S = {', 'const S = window.__siteValues = {'); swap('js/work-devices.js', "const canHover = matchMedia('(hover: hover) and (pointer: fine)').matches;", 'const canHover = false;');
  swap('js/work-grid.js', "if (e.pointerType !== 'touch') card.classList.add('is-hover');", ''); swap('js/work-grid.js', "card.addEventListener('pointerleave', () => card.classList.remove('is-hover'));", '');
  writeFileSync(join(here, 'src/.home.js'), plug(readFileSync(join(here, '../work-animations/src/home.js'), 'utf8'))); pack(join(here, 'src/.home.js'), join(out, 'js/work-motion.js')); swap('page.html', '</body>', '<script src="js/work-motion.js" defer></script>\n</body>');
  // list only what the page leads to; that list is what gets published
  const files = [], walk = (d) => { for (const f of readdirSync(d)) { const p = join(d, f); statSync(p).isDirectory() ? walk(p) : files.push(p); } }; walk(out); const heavy = /assets\/(framework|haven-end|collection)\/|assets\/work\/laptop|\/index\.html$|\/files\.json$/;
  const kept = new Set([join(out, 'page.html')]), text = (p) => (/\.(html|css|js|svg)$/.test(p) && !p.endsWith('work-motion.js') ? readFileSync(p, 'utf8') : ''); for (const p of kept) { const t = text(p); for (const f of files) { const name = f.split('/').pop(), dir = f.split('/').at(-2); if (!kept.has(f) && !heavy.test(f) && t.includes(name) && (!/^three/.test(dir) || t.includes(dir + '/' + name) || p.includes('/' + dir + '/'))) kept.add(f); } }
  writeFileSync(join(page, 'home-files.txt'), [...kept].map((f) => relative(page, f)).join('\n')); console.log(kept.size + ' files of page/home are needed (page/home-files.txt), ' + ([...kept].reduce((n, f) => n + statSync(f).size, 0) / 1e6).toFixed(1) + ' MB');
}
if (!only || only === 'tool') {
  pack(join(here, 'src/app.js'), join(page, 'app.js')); const app = readFileSync(join(page, 'app.js'), 'utf8').replace(/<\/script/g, '<\\/script');
  const css = readFileSync(join(kit, 'tool.css'), 'utf8').replace(/url\((fonts\/[^)]+\.woff)\)/g, (m, p) => `url(data:font/woff;base64,${readFileSync(join(kit, p)).toString('base64')})`), js = readFileSync(join(kit, 'tool.js'), 'utf8');
  writeFileSync(join(page, 'index.html'), readFileSync(join(here, 'src/page.html'), 'utf8').replace('/* KIT CSS */', () => css).replace('/* KIT JS */', () => js).replace('/* APP */', () => app)); console.log('page/index.html');
}
