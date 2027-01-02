#!/usr/bin/env node
// Makes page/home/, the copy of the real home page behind the Your site view: built fresh from site/, never edited by hand and
// not kept in git. Only the laptop changes: the page's own one is left out and home-card.js takes its place. Usage: node build-home.mjs
import { execFileSync } from 'node:child_process'; import { readFileSync, writeFileSync, rmSync, readdirSync, statSync, copyFileSync } from 'node:fs'; import { dirname, join } from 'node:path'; import { fileURLToPath } from 'node:url';
const here = dirname(fileURLToPath(import.meta.url)), out = join(here, 'page/home'), swap = (f, a, b) => { const s = readFileSync(join(out, f), 'utf8'); if (s.split(a).length !== 2) throw new Error(`${f} no longer has "${a}" once; the site changed, so look again`); writeFileSync(join(out, f), s.replace(a, () => b)); };
execFileSync('node', [join(here, '../../scripts/review-preview/build.mjs'), '.', out, 'Home'], { stdio: 'ignore' });
swap('js/work-devices.js', "if (framework) makeDevice(framework, 'laptop');", ''); copyFileSync(join(here, 'src/home-card.js'), join(out, 'js/home-card.js')); swap('page.html', '</body>', '<script type="module" src="js/home-card.js"></script>\n</body>');
for (const f of ['index.html', 'files.json', 'assets/work/laptop.glb', 'assets/work/laptop-screen.webp', 'assets/framework', 'assets/haven-end', 'assets/collection']) rmSync(join(out, f), { recursive: true, force: true });
const files = [], walk = (d) => { for (const f of readdirSync(d)) { const p = join(d, f); statSync(p).isDirectory() ? walk(p) : files.push(p); } }; walk(out);
// keep only what the page leads to: a file stays when a file already kept names it
const kept = new Set([join(out, 'page.html')]), text = (p) => (/\.(html|css|js|svg)$/.test(p) ? readFileSync(p, 'utf8') : ''); for (const p of kept) { const t = text(p); for (const f of files) { const name = f.split('/').pop(), dir = f.split('/').at(-2); if (!kept.has(f) && t.includes(name) && (!/^three/.test(dir) || t.includes(dir + '/' + name) || p.includes('/' + dir + '/'))) kept.add(f); } }
for (const f of files) if (!kept.has(f)) rmSync(f);
console.log(kept.size + ' files in page/home, ' + ([...kept].reduce((n, f) => n + statSync(f).size, 0) / 1e6).toFixed(1) + ' MB');
