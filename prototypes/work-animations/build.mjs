#!/usr/bin/env node
// Builds page/: index.html (the page Chadwick opens) and home/ (a copy of the real home page with src/home.js moving its works section).
// site/ and prototypes/laptop-designer/ are read and never changed. Usage: node build.mjs [home|tool]
import { execFileSync } from 'node:child_process'; import { readFileSync, writeFileSync, rmSync, readdirSync, statSync, mkdirSync, cpSync, existsSync } from 'node:fs'; import { dirname, join } from 'node:path'; import { fileURLToPath } from 'node:url';
const here = dirname(fileURLToPath(import.meta.url)), only = process.argv[2], out = join(here, 'page/home'), three = join(here, '../../site/vendor/three-0.170'), kit = join(here, '../laptop-designer/vendor/kit'); mkdirSync(join(here, 'page'), { recursive: true });
const pack = (from, to) => { const a = [from, '--bundle', '--format=iife', '--charset=utf8', '--legal-comments=inline', '--log-level=error', '--loader:.webp=dataurl', `--alias:three=${three}/three.module.min.js`, `--alias:three/addons=${three}/addons`, `--outfile=${to}`]; process.env.ESBUILD ? execFileSync(process.env.ESBUILD, a, { stdio: 'inherit' }) : execFileSync('npx', ['--yes', 'esbuild@0.25.0', ...a], { stdio: 'inherit' }); };
if (only !== 'tool') {
  const swap = (f, a, b) => { const s = readFileSync(join(out, f), 'utf8'); if (s.split(a).length !== 2) throw new Error(`${f} no longer has "${a}" once; the site changed, so look again`); writeFileSync(join(out, f), s.replace(a, () => b)); };
  execFileSync('node', [join(here, '../../scripts/review-preview/build.mjs'), '.', out, 'Home'], { stdio: 'ignore' });
  // the site's laptop is left out, its phone stays but stops answering the mouse by itself, and its numbers can be read from outside
  swap('js/work-devices.js', "if (framework) makeDevice(framework, 'laptop');", ''); swap('js/work-devices.js', 'const S = {', 'const S = window.__siteValues = {'); swap('js/work-devices.js', "const canHover = matchMedia('(hover: hover) and (pointer: fine)').matches;", 'const canHover = false;');
  swap('js/work-grid.js', "if (e.pointerType !== 'touch') card.classList.add('is-hover');", ''); swap('js/work-grid.js', "card.addEventListener('pointerleave', () => card.classList.remove('is-hover'));", '');
  pack(join(here, 'src/home.js'), join(out, 'js/work-motion.js')); swap('page.html', '</body>', '<script src="js/work-motion.js" defer></script>\n</body>');
  for (const f of ['index.html', 'files.json', 'assets/work/laptop.glb', 'assets/work/laptop-screen.webp', 'assets/framework', 'assets/haven-end', 'assets/collection']) rmSync(join(out, f), { recursive: true, force: true });
  const files = [], walk = (d) => { for (const f of readdirSync(d)) { const p = join(d, f); statSync(p).isDirectory() ? walk(p) : files.push(p); } }; walk(out);
  // keep only what the page leads to: a file stays when a file already kept names it
  const kept = new Set([join(out, 'page.html')]), text = (p) => (/\.(html|css|js|svg)$/.test(p) && !p.endsWith('work-motion.js') ? readFileSync(p, 'utf8') : ''); for (const p of kept) { const t = text(p); for (const f of files) { const name = f.split('/').pop(), dir = f.split('/').at(-2); if (!kept.has(f) && t.includes(name) && (!/^three/.test(dir) || t.includes(dir + '/' + name) || p.includes('/' + dir + '/'))) kept.add(f); } }
  for (const f of files) if (!kept.has(f)) rmSync(f); console.log(kept.size + ' files in page/home, ' + ([...kept].reduce((n, f) => n + statSync(f).size, 0) / 1e6).toFixed(1) + ' MB');
}
if (only !== 'home' && existsSync(join(here, 'src/page.html'))) {
  const tmp = join(here, 'page/.app.js'), mid = join(kit, '.work.html'), mine = join(here, 'page/.mid.html'); pack(join(here, 'src/app.js'), tmp); const app = readFileSync(tmp, 'utf8').replace(/<\/script/g, '<\\/script'); rmSync(tmp);
  const css = readFileSync(join(kit, 'tool.css'), 'utf8').replace(/url\((fonts\/[^)]+\.woff)\)/g, (m, p) => `url(data:font/woff;base64,${readFileSync(join(kit, p)).toString('base64')})`), js = readFileSync(join(kit, 'tool.js'), 'utf8');
  writeFileSync(join(here, 'page/index.html'), readFileSync(join(here, 'src/page.html'), 'utf8').replace('/* KIT CSS */', () => css).replace('/* KIT JS */', () => js).replace('/* APP */', () => app)); console.log('page/index.html');
}
