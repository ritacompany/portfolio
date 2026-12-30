// Gates for round 1. Usage: node check.mjs page|copy|readers   (page needs PAGE=<built html>, default the scratch build)
import fs from 'node:fs'; import path from 'node:path'; import { spawnSync } from 'node:child_process'; import { createRequire } from 'node:module';
import { lines } from './readers.mjs'; import { readerCheck } from '../../../../../.claude/hooks/lib-reader-check.mjs';
const here = path.dirname(new URL(import.meta.url).pathname), repo = path.join(here, '../../../../..'), copy = JSON.parse(fs.readFileSync(path.join(here, 'copy.json'), 'utf8')), mode = process.argv[2], bad = [];
const PAGE = process.env.PAGE || '/tmp/claude-0/s/982535369723/scratchpad/page/index.html', norm = (s) => s.replace(/\s+/g, ' ').trim();
if (mode === 'copy') {
  // what each point has to leave on the page, read off POINTS.md
  const POINT = { P1: /can't just step in|show them how things are done|once we've told it/, P2: /around the AI|harness[\s\S]*needs to know[\s\S]*check[\s\S]*decision/, P3: /ten parts/, P4: /harness engineering/i, P5: /(young product|early we are|still early)[\s\S]*(I design|like to design)/, P6: /AI draws[\s\S]*(make the design decisions|my decision|every screen)|my decision/, P7: /Ours has ten parts[^\n]*$/, P8: /brief[\s\S]*(another AI)[\s\S]*(as many times|another version|another round)/i, P9: /(forgets|without remembering|wouldn't remember)/, P10: /same note twice|same feedback twice|keep repeating/ };
  const sets = {};
  for (const [k, v] of Object.entries(copy)) { const t = lines(v).join('\n'); for (const [n, re] of Object.entries(POINT)) if (!re.test(t)) bad.push(`${k} does not carry ${n}`); sets[k] = new Set(t.toLowerCase().match(/[a-z0-9']{4,}/g)); }
  for (const [a, b] of ['AB', 'AC', 'BC']) { const i = [...sets[a]].filter((w) => sets[b].has(w)).length, u = new Set([...sets[a], ...sets[b]]).size; console.log(a + b, Math.round((100 * i) / u) + '% shared'); if (i / u > 0.7) bad.push(`${a} and ${b} say the same`); }
  const f = path.join(process.env.TMPDIR || '/tmp', 'wthi.txt'), run = (t) => { fs.writeFileSync(f, t); return spawnSync('node', [path.join(repo, 'reference/cs2/check-copy.mjs'), f, '--fragments'], { encoding: 'utf8' }); };
  const r = run(Object.values(copy).flatMap(lines).join('\n') + '\n'); if (r.status) bad.push(r.stdout); if (run('one \u2014 two\n').status === 0) bad.push('the copy checker let a dash through'); fs.rmSync(f, { force: true });
}
if (mode === 'readers') { const r = readerCheck(repo, Object.values(copy).flatMap(lines)); if (r) bad.push(r); }
if (mode === 'page') {
  const { chromium } = createRequire(import.meta.url)('playwright'), b = await chromium.launch(), main = fs.readFileSync(path.join(repo, 'reference/design-system-cs/design-canvas/project/Main.dc.html'), 'utf8');
  const un = (s) => norm(s.replace(/<[^>]+>/g, ' ').replace(/&#x27;|&#39;/g, "'").replace(/&amp;/g, '&')), up = [...main.slice(main.indexOf('>Setting it up</h2>') - 200).matchAll(/<(p|h2|h3)\b[^>]*>([^<]+)</g)].map((m) => un(m[2]));
  for (const [w, hh] of [[1440, 900], [1024, 768], [820, 1100], [390, 844]]) {
    const p = await b.newPage({ viewport: { width: w, height: hh } }); p.on('pageerror', (e) => bad.push('script error ' + e.message)); await p.goto('file://' + PAGE);
    for (const k of Object.keys(copy)) {
      await p.click(`[data-ver=${k}]`); await p.waitForTimeout(60);
      const got = await p.evaluate((k) => { const R = document.querySelector('#v' + k), t = (s) => [...R.querySelectorAll(s)].map((e) => e.textContent.replace(/\s+/g, ' ').trim()), W = R.getBoundingClientRect(); return { above: t('.above p,.above h2,.above h3'), sec: t('.sec p,.sec h2,.sec h3'), h: [...R.querySelectorAll('.h40')].map((e) => Math.round(e.offsetHeight / parseFloat(getComputedStyle(e).lineHeight))), over: document.documentElement.scrollWidth > innerWidth + 1, spill: [...R.querySelectorAll('p,h2,h3,.pic')].filter((e) => { const r = e.getBoundingClientRect(); return r.right > W.right + 1 || r.left < W.left - 1; }).length, words: [...R.querySelectorAll('text')].map((e) => e.getBoundingClientRect().height).filter(Boolean), at: Math.round(R.querySelector('.sec').getBoundingClientRect().top), bar: document.querySelector('.top').getBoundingClientRect().bottom, shown: [...document.querySelectorAll('[data-v]')].filter((e) => !e.hidden).length }; }, k);
      if (got.above.join('|') !== up.join('|')) bad.push(`${k} ${w}: the section above has changed`); if (got.sec.join('|') !== lines(copy[k]).join('|')) bad.push(`${k} ${w}: words differ from copy.json`);
      if (w >= 820 && got.h.some((n) => n !== 3)) bad.push(`${k} ${w}: headline lines ${got.h}`); if (got.over || got.spill) bad.push(`${k} ${w}: spills (${got.spill})`); if (Math.abs(got.at - got.bar) > 3) bad.push(`${k} ${w}: tab does not land on the section (${got.at} against ${got.bar})`); if (got.shown !== 1) bad.push('more than one version showing');
    }
    if (w > 900) { await p.click('[data-open=panel]'); } await p.click('#tP'); await p.locator('[data-plan=C] .pl').nth(2).click(); const y = await p.evaluate(() => document.querySelector('#c3').getBoundingClientRect().top - document.querySelector('.top').getBoundingClientRect().bottom); if (Math.abs(y) > 5) bad.push(`${w}: picture link misses by ${y}`);
    await p.click('#tN'); await p.fill('#notes', 'a note for C'); await p.reload(); const back = await p.evaluate(() => [document.querySelector('#notes').value, document.querySelector('[data-ver=C]').getAttribute('aria-pressed')]); if (back[0] !== 'a note for C' || back[1] !== 'true') bad.push(`${w}: note or version lost on reload`);
    await p.click('#sendBtn'); if (!(await p.textContent('#sendDialog pre')).includes('Version C: a note for C')) bad.push(`${w}: send back is missing the note`); await p.close();
  }
  await b.close(); const vis = fs.readFileSync(PAGE, 'utf8').replace(/<(style|script)[\s\S]*?<\/\1>/g, '').replace(/<[^>]+>/g, ' '); if (/[\u2013\u2014]/.test(vis)) bad.push('a dash on the page');
}
if (bad.length) { console.log(bad.join('\n')); process.exit(1); } console.log(mode.toUpperCase() + '_PASS');
