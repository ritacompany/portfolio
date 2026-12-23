// Checks for the harness round 3. Usage: node check.mjs copy | picture [artboard file]
import fs from 'node:fs'; import path from 'node:path'; import { createRequire } from 'node:module';
const here = path.dirname(new URL(import.meta.url).pathname), mode = process.argv[2];
const file = process.argv[3] || path.join(here, '../../design-canvas/project/harness-a.dc.html'), html = fs.readFileSync(file, 'utf8');
const d = JSON.parse(fs.readFileSync(path.join(here, '../the-harness-r3.json'), 'utf8')), bad = [];
if (mode === 'copy') {
  const slop = [/the name for it is/i, /I fitted/i, /how I design/i, /established practice/i, /That takes work around/i, /the stage we're at/i];
  for (const r of slop) if (r.test(html)) bad.push(`still there: ${r}`);
  const esc = (t) => t.replace(/&/g, '&amp;');
  for (const t of [d.headline, ...d.body, ...d.parts.flat(), ...d.loop.body, d.loop.headline, ...d.loop.changes.flat()]) if (!html.includes(esc(t))) bad.push(`not on the artboard: ${t.slice(0, 50)}`);
  console.log(bad.length ? bad.join('\n') : 'SLOP_GONE'); process.exit(bad.length ? 1 : 0);
}
const { chromium } = createRequire(import.meta.url)('playwright'), b = await chromium.launch(), src = html.replace(/<script[\s\S]*?<\/script>/g, '');
// state at a moment: parts fully arrived, how green the result is, the person, the dot, the line of words, and the style's own marks
const read = (p) => p.evaluate(() => { const q = (s) => [...document.querySelectorAll('.hxfig ' + s)], op = (e) => +getComputedStyle(e).opacity; const n = q('.ca__node');
  return { parts: n.slice(2, 12).filter((e) => op(e) > .95).map((e) => e.querySelector('.ca__t').textContent), green: op(q('.ca__heavy')[0]), person: op(q('.ca__badge')[0]), dot: op(q('.ca__links > .ca__dot')[0]), words: q('.ca__text').filter((e) => op(e) > .5).map((e) => e.querySelector('.ca__name').textContent),
    cards: q('.ca__card').length, icons: q('.ca__icon').length, bars: q('.ca__bar').length, lines: q('.ca__links g > path').length, bg: getComputedStyle(q('.ca__card')[0]).backgroundColor, font: getComputedStyle(q('.ca__t')[0]).fontFamily }; });
const still = await b.newPage({ reducedMotion: 'reduce' }); await still.setContent(src); const r = await read(still);
if (await still.evaluate(() => document.getAnimations().length)) bad.push('moves under reduced motion');
const names = d.parts.map((p) => `${p[0].slice(0, 3)} ${p[1]}`);
if (String(r.parts) !== String(names) || r.green !== 1 || r.person !== 1 || r.dot !== 0 || r.words.length !== 1) bad.push('the resting picture is not the finished one: ' + JSON.stringify(r));
if (r.cards !== 13 || r.icons !== 13 || r.bars !== 29 || r.lines !== 12 || r.bg !== 'rgb(11, 11, 13)' || !/Satoshi/.test(r.font)) bad.push('not drawn in the animator style: ' + JSON.stringify(r));
const live = await b.newPage({ reducedMotion: 'no-preference' }); await live.setContent(src);
const at = async (t) => { await live.evaluate((t) => document.getAnimations().forEach((a) => { a.pause(); a.currentTime = t; }), t); return read(live); };
for (const [t, n, green, dot] of [[600, 0, 0, 0], [9000, 5, 0, 0], [17900, 10, 0, 1], [19700, 10, 1, 0]]) { const s = await at(t); if (s.parts.length !== n || s.green > green || s.green < green * .9 || s.dot !== dot || s.words.length !== 1) bad.push(`wrong state at ${t} ms: ${JSON.stringify(s)}`); }
await b.close(); console.log(bad.length ? bad.join('\n') : 'PICTURE_OK'); process.exit(bad.length ? 1 : 0);
