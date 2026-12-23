// Checks for the harness round 7. Usage: node check.mjs copy | picture [artboard file]
import fs from 'node:fs'; import path from 'node:path'; import { createRequire } from 'node:module';
const here = path.dirname(new URL(import.meta.url).pathname), mode = process.argv[2];
const file = process.argv[3] || path.join(here, '../../design-canvas/project/harness-a.dc.html'), html = fs.readFileSync(file, 'utf8');
const d = JSON.parse(fs.readFileSync(path.join(here, '../the-harness-r7.json'), 'utf8')), bad = [];
if (mode === 'copy') {
  const slop = [/the name for it is/i, /I fitted/i, /how I design/i, /established practice/i, /That takes work around/i, /the stage we're at/i, /empty, waiting/i, /When I repeat myself/i, /After I decide/i, /Something of ours to match/i, /didn't build the screens/i];
  for (const r of slop) if (r.test(html)) bad.push(`still there: ${r}`);
  if (!/unless I say otherwise/.test(html)) bad.push('his own words are missing: unless I say otherwise');
  const esc = (t) => t.replace(/&/g, '&amp;');
  for (const t of [d.headline, ...d.body, ...d.parts.map((x) => x[1]), ...Object.values(d.full).flatMap((s) => [s.eyebrow, s.headline, ...s.body, ...(s.after || []), ...(s.items || s.lists).flat(3)]), ...d.loop.body, d.loop.headline, ...d.loop.changes.flat()]) if (!html.includes(esc(t))) bad.push(`not on the artboard: ${t.slice(0, 50)}`);
  console.log(bad.length ? bad.join('\n') : 'SLOP_GONE'); process.exit(bad.length ? 1 : 0);
}
const { chromium } = createRequire(import.meta.url)('playwright'), b = await chromium.launch(), src = html.replace(/<script[\s\S]*?<\/script>/g, '');
const read = (p) => p.evaluate(() => { const op = (e) => +getComputedStyle(e).opacity, q = (f, s) => [...document.querySelectorAll(`.h${f} ${s}`)], o = {};
  for (const f of ['hub', '02', '07', '09']) o[f] = { up: q(f, '.ca__node').filter((e) => op(e) > .95).length, green: q(f, '.ca__heavy').map(op), dots: q(f, '.ca__links > .ca__dot').filter((e) => op(e) > .5).length, person: q(f, '.ca__badge').map(op), flag: q(f, '.ca__chip').map(op), names: q(f, '.ca__t').map((e) => e.textContent) }; return o; });
// the hub is names only, and the harness is told apart from its parts
const hub = html.slice(html.indexOf('class="ca hxfig hhub'), html.indexOf(d.full['02'].headline));
for (const [, , t] of d.parts) if (hub.includes(t)) bad.push('a description is in the hub: ' + t);
if ((html.match(/ca__steps"/g) || []).length) bad.push('a caption bar is back');
// every part drawn is a full section: headline of three lines, a body, a wide picture and the detail
for (const [k, s] of Object.entries(d.full)) if (!s.body.length || (s.items || s.lists).length < 2 || !html.includes(`hxfig h${k}`)) bad.push('not a full section: ' + k);
const still = await b.newPage({ reducedMotion: 'reduce' }); await still.setContent(src); const r = await read(still);
if (await still.evaluate(() => document.getAnimations().length)) bad.push('moves under reduced motion');
if (r.hub.up !== 11 || String(r.hub.names) !== String([d.centre, ...d.parts.map((x) => x[1])]) || r['07'].green[0] !== 1 || r['07'].flag[0] || r['02'].person[0] !== 1 || r['09'].person[0] !== 1 || Object.values(r).some((x) => x.dots)) bad.push('a resting picture is wrong: ' + JSON.stringify(r));
if (await still.evaluate(() => { const n = [...document.querySelectorAll('.hhub .ca__node')].map((e) => ({ dark: e.classList.contains('is-dark'), w: e.offsetWidth })); return !n[0].dark || n.slice(1).some((x) => x.dark || x.w >= n[0].w); })) bad.push('the centre does not stand apart');
const live = await b.newPage({ reducedMotion: 'no-preference' }); await live.setContent(src);
if (await live.evaluate(() => document.getAnimations().some((a) => a.effect.getComputedTiming().iterations !== Infinity))) bad.push('a picture stops moving');
const at = async (t) => { await live.evaluate((t) => document.getAnimations().forEach((a) => { a.pause(); a.currentTime = t; }), t); return read(live); };
for (const [t, f, ok] of [[1500, 'hub', (x) => x.up < 5], [9500, 'hub', (x) => x.up === 11], [8000, '07', (x) => x.flag[0] > .9 && !x.green[0]], [12500, '07', (x) => !x.flag[0] && x.green[0] > .9], [8000, '02', (x) => x.dots === 1 && x.person[0] > .9], [4500, '09', (x) => x.dots === 1 && !x.person[0] && !x.green[0]], [8500, '09', (x) => x.dots <= 1 && x.person[0] > .9 && x.green[0] > .9]]) { const s = (await at(t))[f]; if (!ok(s)) bad.push(`${f} is wrong at ${t} ms: ${JSON.stringify(s)}`); }
await b.close(); console.log(bad.length ? bad.join('\n') : 'PICTURE_OK'); process.exit(bad.length ? 1 : 0);
