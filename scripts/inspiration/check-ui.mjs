// Clicks through the library at desktop and phone width and fails on any script error or dead control.
// Usage: node check-ui.mjs inspiration/index.html
import { createRequire } from 'node:module';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
const require = createRequire(import.meta.url);
const { chromium } = require('playwright');
const url = pathToFileURL(resolve(process.argv[2] || 'inspiration/index.html')).href;
const errs = [], fails = [];
const must = (ok, msg) => { if (!ok) fails.push(msg); };
const b = await chromium.launch();
for (const [w, h] of [[1440, 900], [390, 844]]) {
  const p = await b.newPage({ viewport: { width: w, height: h } });
  p.on('pageerror', (e) => errs.push(`${w}: ${e.message}`));
  p.on('requestfailed', (r) => { if (r.url().startsWith('file:')) errs.push(`${w}: missing file ${r.url().split('/').pop()}`); });
  await p.goto(url); await p.evaluate(() => localStorage.clear()); await p.reload(); await p.waitForTimeout(400);
  const count = async () => p.locator('.tile').count();
  const all = await count(); must(all > 100, `${w}: only ${all} element tiles`);
  // type filter
  if (w > 900) await p.click('#types [data-type=nav]'); else await p.selectOption('#mType', 'nav');
  await p.waitForTimeout(150); const navN = await count(); must(navN > 0 && navN < all, `${w}: navigation filter gave ${navN}`);
  const label = await p.locator('#main h1').innerText(); must(/navigation/i.test(label), `${w}: heading did not follow the filter`);
  if (w > 900) await p.click('#types [data-type=all]'); else await p.selectOption('#mType', 'all');
  // search
  await p.fill('#q', 'hover'); await p.waitForTimeout(150); const sN = await count(); must(sN > 0 && sN < all, `${w}: search gave ${sN}`);
  await p.fill('#q', 'zzzqqq'); await p.waitForTimeout(150); must(await p.locator('#clearAll').count() === 1, `${w}: no empty state`);
  await p.click('#clearAll'); await p.waitForTimeout(150); must(await count() === all, `${w}: clear did not restore`);
  // detail, star, note
  await p.locator('.tile').first().click(); await p.waitForTimeout(200);
  must(await p.locator('#detail .d-title').isVisible(), `${w}: detail did not open`);
  await p.click('#starBtn'); await p.fill('#itemNote', 'test note'); await p.waitForTimeout(100);
  const saved = await p.evaluate(() => JSON.parse(localStorage.getItem('inspiration-library-v1') || '{}'));
  must(Object.keys(saved.stars || {}).length === 1 && Object.values(saved.notes || {})[0] === 'test note', `${w}: star or note not saved`);
  if (w <= 900) { await p.click('#sheetClose'); await p.waitForTimeout(100); must(!(await p.locator('#panel').isVisible()), `${w}: sheet did not close`); }
  await p.click('#sendBtn'); await p.waitForTimeout(150);
  must(/test note/.test(await p.locator('#sendDialog pre').innerText()), `${w}: send back missing the note`);
  await p.click('#sendDialog [data-close]');
  // sites view with screens and hover tests
  await p.click('#views [data-view=sites]'); await p.waitForTimeout(200);
  const sites = await count(); must(sites > 100, `${w}: ${sites} site tiles`);
  const withImg = await p.locator('.tile img').count(); must(withImg > 0, `${w}: no site screenshots`);
  const t = p.locator('.tile:has(img)').first(); await t.click(); await p.waitForTimeout(300);
  const shotBtns = await p.locator('[data-shot]').count(); must(shotBtns >= 1, `${w}: no screen switcher`);
  if (shotBtns > 1) { await p.locator('[data-shot]').nth(1).click(); await p.waitForTimeout(150); must(await p.locator('[data-shot]').nth(1).getAttribute('aria-pressed') === 'true', `${w}: screen switch failed`); }
  if (w <= 900) await p.click('#sheetClose');
  // sources
  await p.click('#views [data-view=sources]'); await p.waitForTimeout(150);
  must(await p.locator('.src').count() > 50, `${w}: sources missing`);
  // collapse at desktop
  if (w > 900) { await p.click('[data-collapse=side]'); await p.waitForTimeout(100); must(!(await p.locator('.side').isVisible()), 'sidebar did not collapse'); await p.click('[data-open=side]'); }
  // broken images on the elements view
  await p.click('#views [data-view=elements]'); await p.waitForTimeout(800);
  const broken = await p.evaluate(() => [...document.querySelectorAll('img')].filter((i) => i.complete && i.naturalWidth === 0 && i.loading !== 'lazy').map((i) => i.src.split('/').pop()));
  must(!broken.length, `${w}: broken images ${broken.slice(0, 5).join(', ')}`);
  await p.close();
}
await b.close();
if (errs.length || fails.length) { console.log([...errs, ...fails].join('\n')); process.exit(1); }
console.log('UI OK');
