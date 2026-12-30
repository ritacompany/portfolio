#!/usr/bin/env node
// Makes page/, the tool Chadwick feels the scroll on: src/ plus copies of the real pages in page/pages/, made fresh from
// the site each time. The copies differ in two lines only: the new scroll and the script that lets the tool talk to them.
// Only reads the site, never writes to it. page/ is not kept in git. Usage: node build.mjs
import { execSync } from 'node:child_process'; import { tmpdir } from 'node:os'; import { mkdtempSync, cpSync, readFileSync, writeFileSync, rmSync, mkdirSync, readdirSync, statSync } from 'node:fs';
import { dirname, join, relative } from 'node:path'; import { fileURLToPath } from 'node:url';
const here = dirname(fileURLToPath(import.meta.url)), from = join(here, '..', '..', 'site'), out = join(here, 'page'), copy = join(out, 'pages');
rmSync(out, { recursive: true, force: true }); mkdirSync(copy, { recursive: true });
for (const f of ['index.html', 'tool-page.css', 'app.js', 'wheel-scroll.js', 'feel-page.js']) cpSync(join(here, 'src', f), join(out, f));
cpSync(join(here, 'vendor/kit'), join(out, 'kit'), { recursive: true });
const skip = /^(dev|motion-lab|soon)$/;
for (const f of readdirSync(from)) if (!skip.test(f)) cpSync(join(from, f), join(copy, f), { recursive: true });
const all = [], walk = (d) => { for (const f of readdirSync(d)) { const p = join(d, f); statSync(p).isDirectory() ? walk(p) : all.push(p); } }; walk(copy);
const pages = ['index.html', 'haven/index.html', 'mondai/index.html', 'mondai/framework/index.html'], top = 'assets|css|js|vendor|lib|haven|mondai';
for (const p of all) {
  if (!/\.(html|css|m?js)$/.test(p)) continue;
  const up = relative(dirname(p), copy) || '.', name = relative(copy, p); let s = readFileSync(p, 'utf8');
  if (p.endsWith('.css')) s = s.replace(new RegExp(`url\\((["']?)/(${top})/`, 'g'), `url($1${up}/$2/`);
  else if (/\.m?js$/.test(p)) s = s.replace(new RegExp(`((?:from|import)\\s*\\(?\\s*["'])/(${top})/`, 'g'), `$1${up}/$2/`);
  else if (pages.includes(name)) {
    s = s.replace(new RegExp(`((?:src|href|poster)=["'])/(${top})/([^"']*)`, 'g'), (m, a, b, c) => `${a}${up}/${b}/${/(^|\/)$/.test(c) ? c + 'index.html' : c}`)
      .replace(/href="\/(#[^"]*)?"/g, (m, h) => (name === 'index.html' && h ? `href="${h}"` : `href="${up}/index.html${h || ''}"`))
      .replace('</body>', `<script src="${up}/../wheel-scroll.js" defer></script>\n<script src="${up}/../feel-page.js" defer></script>\n</body>`);
    if (!s.includes('feel-page.js')) throw new Error(name + ' has no </body>');
  }
  writeFileSync(p, s);
}
// keep only what the pages lead to: a file stays when a file already kept names it
const kept = new Set(pages.map((p) => join(copy, p)));
for (const p of kept) { const t = /\.(html|css|m?js|svg|json)$/.test(p) ? readFileSync(p, 'utf8') : ''; if (t) for (const f of all) if (!kept.has(f) && t.includes(f.split('/').pop())) kept.add(f); }
for (const f of all) if (!kept.has(f)) rmSync(f);

// Home is the works section session's copy, so the laptop, square and phone turn and a scroll spins them, as Chadwick picked
// there (their Send back, 29 Dec). It is read from that branch and built by its own script in a temporary folder.
const WORKS = process.env.WORKS_REF || 'origin/claude/work-animations', PICK = { laptop: 'Slim, fixed top', set: { title: false, turn: 'spin', scroll: 'flick', who: 'all', arrive: 'none', move: 'shared', rate: 1, rule: { beat: 717, lap: 16 } } };
const tmp = mkdtempSync(join(tmpdir(), 'works-'));
try {
  execSync(`git archive ${WORKS} site scripts/review-preview prototypes/laptop-designer prototypes/work-animations | tar -x -C "${tmp}"`, { cwd: join(here, '../..'), shell: '/bin/bash', stdio: ['ignore', 'ignore', 'inherit'] });
  const w = join(tmp, 'prototypes/work-animations'); execSync('node build.mjs home', { cwd: w, stdio: ['ignore', 'ignore', 'inherit'] });
  cpSync(join(w, 'page/home'), join(out, 'works'), { recursive: true });
  const page = join(out, 'works/page.html'), html = readFileSync(page, 'utf8'); if (html.split('</body>').length !== 2) throw new Error('the works page has changed');
  writeFileSync(page, html.replace('</body>', '<script src="../wheel-scroll.js" defer></script>\n<script src="../feel-page.js" defer></script>\n</body>'));
  const lap = JSON.parse(readFileSync(join(w, 'data/laptops.json'), 'utf8')).find((l) => l.name === PICK.laptop); if (!lap) throw new Error('no laptop called ' + PICK.laptop);
  writeFileSync(join(out, 'works-set.js'), 'window.WORKS_SET = ' + JSON.stringify({ ...PICK.set, laptop: lap.s }).replace(/</g, '\\u003c') + ';\n');
} finally { rmSync(tmp, { recursive: true, force: true }); }
// the other pages link home to that copy
for (const f of pages.slice(1)) { const p = join(copy, f); writeFileSync(p, readFileSync(p, 'utf8').replace(/href="((?:\.\.\/)+)index\.html(#[^"]*)?"/g, (m, up, h) => `href="${up}../works/page.html${h || ''}"`)); }
rmSync(join(copy, 'index.html'));
const files = []; (function list(d) { for (const f of readdirSync(d)) { const p = join(d, f); statSync(p).isDirectory() ? list(p) : files.push(p); } })(out);
console.log(`${files.length} files, ${(files.reduce((n, f) => n + statSync(f).size, 0) / 1e6).toFixed(1)} MB in ${out}`);
