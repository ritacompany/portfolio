// Round 9 on the canvas: headlines, spill and height. Usage: node check.mjs   (from the repo root)
import fs from 'node:fs'; import path from 'node:path'; import { createRequire } from 'node:module';
const here = path.dirname(new URL(import.meta.url).pathname), bad = [], rd = (f) => fs.readFileSync(path.join(here, f), 'utf8'), now = rd('harness-a.dc.html');
const b = await createRequire(import.meta.url)('playwright').chromium.launch(), p = await b.newPage({ viewport: { width: 1440, height: 900 }, reducedMotion: 'reduce' }), font = [400, 500].map((w) => `@font-face{font-family:Satoshi;font-weight:${w};src:url(data:font/woff2;base64,${rd('../../../../site/assets/fonts/satoshi-' + w + '.woff2') && fs.readFileSync(path.join(here, '../../../../site/assets/fonts/satoshi-' + w + '.woff2')).toString('base64')})}`).join('');
await p.setContent(now.replace(/<script[\s\S]*?<\/script>/g, '').replace(/<\/?(x-dc|helmet)>/g, '').replace('</style>', font + '</style>')); await p.waitForTimeout(400);
const r = await p.evaluate(() => ({ h: [...document.querySelectorAll('p[style*="font-size: 40px"]')].map((e) => e.offsetHeight / 46), w: document.documentElement.scrollWidth, high: document.documentElement.scrollHeight })); await b.close();
if (r.h.some((n) => n !== 3)) bad.push('headline lines ' + r.h); if (r.w > 1440) bad.push('spills'); if (!now.includes(`min-height: ${r.high}px`)) bad.push('the artboard is not its content height: ' + r.high);
console.log(bad.length ? bad.join('\n') : 'ROUND9_OK'); process.exit(bad.length ? 1 : 0);
