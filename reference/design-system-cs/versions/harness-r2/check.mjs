// Checks for the harness round 2. Usage: node check.mjs copy | picture [artboard file]
import fs from 'node:fs'; import path from 'node:path'; import { createRequire } from 'node:module';
const here = path.dirname(new URL(import.meta.url).pathname), mode = process.argv[2];
const file = process.argv[3] || path.join(here, '../../design-canvas/project/harness-a.dc.html'), html = fs.readFileSync(file, 'utf8');
const d = JSON.parse(fs.readFileSync(path.join(here, '../the-harness-r2.json'), 'utf8')), bad = [];
if (mode === 'copy') {
  const slop = [/the name for it is/i, /I fitted/i, /how I design/i, /established practice/i, /That takes work around/i, /the stage we're at/i];
  for (const r of slop) if (r.test(html)) bad.push(`still there: ${r}`);
  const esc = (t) => t.replace(/&/g, '&amp;');
  for (const t of [d.headline, ...d.body, ...d.parts.flat(), ...d.loop.body, d.loop.headline, ...d.loop.changes.flat()]) if (!html.includes(esc(t))) bad.push(`not on the artboard: ${t.slice(0, 50)}`);
  console.log(bad.length ? bad.join('\n') : 'SLOP_GONE'); process.exit(bad.length ? 1 : 0);
}
const { chromium } = createRequire(import.meta.url)('playwright'), b = await chromium.launch(), src = html.replace(/<script[\s\S]*?<\/script>/g, '');
const names = d.parts.map((p) => p[1]);
const shown = (p) => p.evaluate((names) => names.filter((n) => [...document.querySelectorAll('.hfig div')].some((e) => e.textContent === n && +getComputedStyle(e).opacity > 0.95)).length, names);
const still = await b.newPage({ reducedMotion: 'reduce' }); await still.setContent(src);
if (await still.evaluate(() => document.getAnimations().length)) bad.push('moves under reduced motion');
if (await shown(still) !== 10) bad.push('not all ten named at rest');
const live = await b.newPage({ reducedMotion: 'no-preference' }); await live.setContent(src);
const at = async (t) => { await live.evaluate((t) => document.getAnimations().forEach((a) => { a.pause(); a.currentTime = t; }), t); return shown(live); };
const n = [await at(500), await at(6500), await at(22500)];
if (n[0] !== 0 || !(n[1] > 0 && n[1] < 10) || n[2] !== 10) bad.push(`parts named at 0.5, 6.5 and 22.5 s: ${n}`);
await b.close(); console.log(bad.length ? bad.join('\n') : 'PICTURE_OK'); process.exit(bad.length ? 1 : 0);
