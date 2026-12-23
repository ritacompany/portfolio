// Checks for the harness round 4. Usage: node check.mjs copy | picture [artboard file]
import fs from 'node:fs'; import path from 'node:path'; import { createRequire } from 'node:module';
const here = path.dirname(new URL(import.meta.url).pathname), mode = process.argv[2];
const file = process.argv[3] || path.join(here, '../../design-canvas/project/harness-a.dc.html'), html = fs.readFileSync(file, 'utf8');
const d = JSON.parse(fs.readFileSync(path.join(here, '../the-harness-r4.json'), 'utf8')), bad = [];
if (mode === 'copy') {
  const slop = [/the name for it is/i, /I fitted/i, /how I design/i, /established practice/i, /That takes work around/i, /the stage we're at/i];
  for (const r of slop) if (r.test(html)) bad.push(`still there: ${r}`);
  const esc = (t) => t.replace(/&/g, '&amp;');
  for (const t of [d.headline, ...d.body, ...d.parts.flatMap(([l, n, t]) => [l.slice(4), n, t]), ...d.loop.body, d.loop.headline, ...d.loop.changes.flat()]) if (!html.includes(esc(t))) bad.push(`not on the artboard: ${t.slice(0, 50)}`);
  console.log(bad.length ? bad.join('\n') : 'SLOP_GONE'); process.exit(bad.length ? 1 : 0);
}
const { chromium } = createRequire(import.meta.url)('playwright'), b = await chromium.launch(), src = html.replace(/<script[\s\S]*?<\/script>/g, '');
// state at a moment: parts whose own words are readable, the result, the person, the dot
const read = (p) => p.evaluate(() => { const q = (s) => [...document.querySelectorAll('.hxfig ' + s)], op = (e) => +getComputedStyle(e).opacity, n = q('.ca__node').slice(2, 12);
  return { parts: n.filter((e) => op(e) > .95 && op(e.querySelector('.hxw')) > .95).map((e) => ['.hxno', '.hxl', '.hxh', '.hxp'].map((s) => e.querySelector(s).textContent).join('|')), bars: q('.ca__bar').filter((e) => op(e) > .5).length, green: op(q('.ca__heavy')[0]), person: op(q('.ca__badge')[0]), dot: op(q('.ca__links > .ca__dot')[0]),
    spill: n.filter((e) => { const c = e.getBoundingClientRect(), w = e.querySelector('.hxw').getBoundingClientRect(); return w.bottom > c.bottom - 10; }).length, steps: q('.ca__steps').length }; });
const once = d.parts.filter(([, n]) => html.split(`>${n}<`).length !== 2).map((x) => x[1]); if (once.length) bad.push('named more or less than once: ' + once);
const want = d.parts.map(([l, n, t]) => [l.slice(0, 2), l.slice(4), n, t].join('|'));
const still = await b.newPage({ reducedMotion: 'reduce' }); await still.setContent(src); const r = await read(still);
if (await still.evaluate(() => document.getAnimations().length)) bad.push('moves under reduced motion');
if (String(r.parts) !== String(want) || r.bars || r.green !== 1 || r.person !== 1 || r.dot || r.spill || r.steps) bad.push('the resting picture is wrong: ' + JSON.stringify(r));
const live = await b.newPage({ reducedMotion: 'no-preference' }); await live.setContent(src);
const at = async (t) => { await live.evaluate((t) => document.getAnimations().forEach((a) => { a.pause(); a.currentTime = t; }), t); return read(live); };
for (const [t, n, green, dot] of [[600, 0, 0, 0], [6500, 4, 0, 0], [19000, 10, 0, 1], [22000, 10, 1, 0], [28700, 10, 0, 1], [120000, 10, null, null]]) { const s = await at(t); if (s.parts.length !== n || (green !== null && Math.abs(s.green - green) > .1) || (dot !== null && s.dot !== dot)) bad.push(`wrong state at ${t} ms: ${JSON.stringify(s)}`); }
await b.close(); console.log(bad.length ? bad.join('\n') : 'PICTURE_OK'); process.exit(bad.length ? 1 : 0);
