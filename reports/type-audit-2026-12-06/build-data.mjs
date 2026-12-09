// Turns the raw browser measurements into the data files verify.mjs and the page read.
import fs from 'node:fs';
const d = new URL('./data/', import.meta.url).pathname;
const read = f => JSON.parse(fs.readFileSync(d + f, 'utf8'));
const fromArr = (a, extra) => ({ font: a[0], size: a[1], weight: +a[2], lh: a[3], trackingPct: a[4], case: a[5], count: a[6], sample: a[7], ...extra });
const fromObj = (o, extra) => ({ font: o.font, size: o.size, weight: +o.weight, lh: o.lh, trackingPct: o.trackingPct, case: o.case, count: o.count, sample: o.sample, color: o.color, cls: o.cls, ...extra });
// Haven
const haven = [...read('haven-1440.raw.json').map(o => fromObj(o, { viewport: 1440, page: 'Haven', pageType: 'case study' })),
  ...read('haven-390.raw.json').map(a => fromArr(a, { viewport: 390, page: 'Haven', pageType: 'case study' }))];
fs.writeFileSync(d + 'haven.json', JSON.stringify(haven, null, 1));
// Other sites: files named <site>__<page>__<type>__<vp>.raw.json
for (const site of ['jonhowell', 'metalab']) {
  const rows = [];
  for (const f of fs.readdirSync(d).filter(f => f.startsWith(site + '__'))) {
    const [, page, type, vp] = f.replace('.raw.json', '').split('__');
    rows.push(...read(f).map(a => fromArr(a, { viewport: +vp, page, pageType: type.replace('-', ' ') })));
  }
  if (rows.length) fs.writeFileSync(d + site + '.json', JSON.stringify(rows, null, 1));
}
console.log('built');
