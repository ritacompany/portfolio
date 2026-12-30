// G4: the page Chadwick uses, driven with a real pointer and wheel. Build it first: node build.mjs
import { serve, here, chromium, wait } from './lib.mjs'; import { mkdirSync } from 'node:fs'; import { join } from 'node:path';
const s = await serve(join(here, 'page')), b = await chromium.launch(), shots = join(here, 'shots'); mkdirSync(shots, { recursive: true }); let bad = 0;
await Promise.all([[1440, 900], [1280, 720], [1920, 1080], [390, 844]].map(async ([w, h]) => {
  const ok = (n, yes, m = '') => { if (!yes) { bad++; console.log('FAIL', w, n, m); } };
  const c = await b.newContext({ viewport: { width: w, height: h } }), p = await c.newPage(); p.on('pageerror', (e) => ok('script error', /ViewTransition|Transition was/.test(e.message), e.message)); p.on('response', (r) => ok('missing file', r.status() < 400, r.url()));
  await p.goto(s.url); const page = () => p.frames()[1], ready = () => p.waitForFunction(() => document.querySelector('#kind').textContent === 'Scroll the page', null, { timeout: 15000 }), set = () => page().evaluate(() => window.__feel.wheel.options), y = () => page().evaluate(() => Math.round(scrollY)), txt = (q) => p.textContent(q);
  const over = async () => { await p.mouse.move(w / 2, h * 0.4); };
  await ready(); ok('the page is as wide as the window', await page().evaluate(() => innerWidth) === w);
  await p.click('[data-page=haven]'); await ready(); await over();
  for (let i = 0; i < 6; i++) { await p.mouse.wheel(0, 500); await wait(20); } await wait(1300); const far = await y(); ok('the wheel scrolls the page', far > 200, far); ok('it holds the limit', parseFloat(await txt('#fast')) <= 3.4, await txt('#fast')); ok('it knows a mouse', /Mouse/.test(await txt('#kind')));
  // switching in the middle of a scroll, by key, with the pointer still on the page
  await page().evaluate(() => document.body.focus()); await p.mouse.click(w / 2, h * 0.4); if (!/haven/.test(page().url())) { await p.click('[data-page=haven]'); await ready(); } await over();
  await p.mouse.wheel(0, 500); await p.keyboard.press('t'); await wait(60); ok('T goes to today mid scroll', (await set()).on === false && await p.getAttribute('[data-on="0"]', 'aria-pressed') === 'true'); for (let i = 0; i < 6; i++) { await p.mouse.wheel(0, 500); await wait(20); } await wait(1500); ok('today is faster', parseFloat(await txt('#fast')) > 3.6, await txt('#fast')); await p.keyboard.press('t'); await wait(60); ok('T comes back', (await set()).on === true);
  // both numbers to both ends
  for (const [k, lo, hi] of [['top', 1, 10], ['glide', 0.3, 1.5]]) for (const [d, end] of [['-1', lo], ['1', hi]]) { const q = `[data-step=${k}] [data-d="${d}"]`; for (let i = 0; i < 25 && !(await p.isDisabled(q)); i++) await p.click(q); await wait(60); ok(`${k} to ${end}`, (await set())[k] === end, JSON.stringify(await set())); }
  await p.click('#more'); await p.screenshot({ path: join(shots, `menu-${w}.png`) }); const m = await p.locator('#menu').boundingBox(); ok('the menu is on screen', m.x >= 0 && m.y >= 0 && m.x + m.width <= w && m.y + m.height <= h, JSON.stringify(m));
  for (const [q, k, v] of [['[data-start=calm]', 'top', 2], ['[data-start=quick]', 'top', 5], ['[data-device=pad]', 'device', 'pad'], ['[data-device=auto]', 'device', 'auto'], ['[data-start=mine]', 'top', 3]]) { await p.click(q); await wait(60); ok(q, (await set())[k] === v); }
  await p.click('[data-step=top] [data-d="1"]'); await wait(60);
  // full screen with the controls folded away, then back
  await p.click('#full'); await wait(400); ok('full screen drops the bar on top', !(await p.isVisible('.top'))); await p.click('#hide'); ok('controls fold', !(await p.isVisible('#bar')) && await p.isVisible('#show')); await over(); const a = await y(); await p.mouse.wheel(0, 200); await wait(1200); ok('it scrolls with everything folded', await y() !== a); await p.screenshot({ path: join(shots, `full-${w}.png`) });
  await p.click('#show'); ok('controls come back', await p.isVisible('#bar')); await p.click('#exit'); await wait(400); ok('exit', await p.isVisible('.top')); await p.keyboard.press('f'); await wait(400); ok('F', !(await p.isVisible('.top'))); await p.keyboard.press('Escape'); await wait(500); ok('Escape', await p.isVisible('.top'));
  // recorder
  await p.click('#recBtn'); await p.locator('#pad').scrollIntoViewIfNeeded(); await p.hover('#pad'); for (let i = 0; i < 4; i++) { await p.mouse.wheel(0, 120); await wait(60); } await wait(2700); ok('a row is recorded', /4 events/.test(await txt('#padSub')) && /Done/.test(await txt('[data-rec=mouse-slow]')), await txt('#padSub')); await wait(1900); ok('it moves on', await p.getAttribute('[data-rec=mouse-normal]', 'aria-current') === 'true'); await p.screenshot({ path: join(shots, `record-${w}.png`) });
  // odd orders: leave the recorder halfway, reload halfway, keys with a box open, a new window size
  if (w > 1000) {
    await p.hover('#pad'); await p.mouse.wheel(0, 120); await wait(80); await p.click('[data-page=haven]'); await p.click('#recBtn'); ok('leaving halfway keeps the row', /Done/.test(await txt('[data-rec=mouse-normal]')));
    await p.click('[data-rec=mouse-flick]'); await p.hover('#pad'); await p.mouse.wheel(0, 120); await wait(80); await p.reload(); await ready(); await p.click('#recBtn'); ok('a reload halfway keeps the row', /Done/.test(await txt('[data-rec=mouse-flick]')));
    await p.click('#send'); const on0 = (await set()).on; await p.keyboard.press('t'); await wait(60); ok('keys rest while a box is open', (await set()).on === on0); await p.keyboard.press('Escape'); await wait(100); ok('Escape closes the box only', !(await p.locator('#sendDialog').isVisible()) && await p.isVisible('.top'));
    await p.setViewportSize({ width: 390, height: 844 }); await wait(300); await p.setViewportSize({ width: w, height: h }); await wait(300); ok('back from a small window', await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth) && await page().evaluate(() => innerWidth) === w);
    await p.click('#recBtn'); await p.click('#hide'); await p.keyboard.press('f'); await wait(400); await p.keyboard.press('t'); await wait(80); ok('T works with everything folded', (await set()).on !== on0); await p.keyboard.press('t'); await p.keyboard.press('f'); await wait(400); ok('leaving full screen brings the controls back', await p.isVisible('#bar'));
  }
  await p.click('#send'); const said = await txt('#sendDialog pre'); ok('send back', /Top speed: 3.5/.test(said) && /4 events/.test(said), said); await p.click('#sendDialog [data-close]');
  await p.reload(); await ready(); ok('a reload keeps it', (await set()).top === 3.5 && /haven/.test(page().url())); await p.click('#recBtn'); ok('and the recording', /Done/.test(await txt('[data-rec=mouse-slow]')));
  for (const g of ['framework', 'mondai', 'home']) { await p.click(`[data-page=${g}]`); await ready(); ok(g + ' has the new scroll', (await set()).top === 3.5); }
  // a link inside the page goes to the next page and the tool follows
  await page().evaluate(() => [...document.querySelectorAll('a')].find((x) => /haven\/index/.test(x.getAttribute('href'))).click()); await p.waitForFunction(() => document.querySelector('[data-page=haven]').getAttribute('aria-pressed') === 'true', null, { timeout: 15000 }).catch(() => {}); await ready(); ok('the tool follows a link', await p.getAttribute('[data-page=haven]', 'aria-pressed') === 'true' && (await set()).top === 3.5);
  ok('no sideways scroll', await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth)); await c.close();
}));
await b.close(); s.close(); if (bad) process.exit(1); console.log('TOOL_OK');
