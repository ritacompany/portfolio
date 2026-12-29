#!/usr/bin/env node
// Makes page/home/, the copy of the real home page that the tool shows: built fresh from site/, never edited by hand and
// not kept in git. Only the cursor changes: engine/ takes the place of the site's own script and styles, and
// src/home-page.js lets the tool talk to it. Usage: node build-home.mjs [out folder] [--as-is keeps the site's own cursor, for the checks]
import { execFileSync } from 'node:child_process'; import { readFileSync, writeFileSync, rmSync, readdirSync, statSync, copyFileSync } from 'node:fs'; import { dirname, join, resolve } from 'node:path'; import { fileURLToPath } from 'node:url';
const here = dirname(fileURLToPath(import.meta.url)), asIs = process.argv.includes('--as-is'), out = resolve(process.argv.slice(2).find((a) => !a.startsWith('--')) || join(here, 'page/home'));
const read = (f) => readFileSync(join(out, f), 'utf8'), put = (f, s) => writeFileSync(join(out, f), s), once = (f, a) => { const s = read(f), n = typeof a === 'string' ? s.split(a).length - 1 : (s.match(new RegExp(a.source, a.flags + 'g')) || []).length; if (n !== 1) throw new Error(`${f}: expected one "${String(a).slice(0, 60)}", found ${n}. The site changed, so look again`); return s; };
execFileSync('node', [join(here, '../../scripts/review-preview/build.mjs'), '.', out, 'Home'], { stdio: 'ignore' });
if (!asIs) {
  // the site's cursor styles, from their heading to the last of them, and the work section's colours for the label
  const part = /\/\* Site cursor \(docs\/motion\/site-cursor\/\)[\s\S]*?\.site-cursor\.is-reduced \* \{[^}]*\}/, cards = /body:has\(\.wg-card\.is-hover\) \.site-cursor\[data-state="pill"\] \.site-cursor__shape \{[^}]*\}/;
  put('css/components.css', once('css/components.css', part).replace(part, () => readFileSync(join(here, 'engine/site-cursor.css'), 'utf8').replaceAll('url(/assets/', 'url(../assets/')));
  put('css/work-grid.css', once('css/work-grid.css', cards).replace(cards, ''));
  copyFileSync(join(here, 'engine/site-cursor.js'), join(out, 'js/site-cursor.js')); copyFileSync(join(here, 'src/home-page.js'), join(out, 'js/home-page.js')); put('page.html', once('page.html', '</body>').replace('</body>', '<script src="js/home-page.js" defer></script>\n</body>'));
}
// a click on a card is a link to somewhere else, as on the site; on this copy every other link leads nowhere
if (!asIs) { const s = read('page.html'), n = s.split('<a class="wg-card" href="#"').length - 1; if (n !== 2) throw new Error('page.html: expected two linked work cards, found ' + n); put('page.html', s.replaceAll('<a class="wg-card" href="#"', '<a class="wg-card" href="next"')); }
for (const f of ['index.html', 'files.json', 'assets/framework', 'assets/haven-end', 'assets/collection']) rmSync(join(out, f), { recursive: true, force: true });
const files = [], walk = (d) => { for (const f of readdirSync(d)) { const p = join(d, f); statSync(p).isDirectory() ? walk(p) : files.push(p); } }; walk(out);
// keep only what the page leads to: a file stays when a file already kept names it
const kept = new Set([join(out, 'page.html')]), text = (p) => (/\.(html|css|js|svg)$/.test(p) ? readFileSync(p, 'utf8') : ''); for (const p of kept) { const t = text(p); for (const f of files) { const name = f.split('/').pop(), dir = f.split('/').at(-2); if (!kept.has(f) && t.includes(name) && (!/^three/.test(dir) || t.includes(dir + '/' + name) || p.includes('/' + dir + '/'))) kept.add(f); } }
for (const f of files) if (!kept.has(f)) rmSync(f);
console.log(kept.size + ' files in ' + out + ', ' + ([...kept].reduce((n, f) => n + statSync(f).size, 0) / 1e6).toFixed(1) + ' MB');
