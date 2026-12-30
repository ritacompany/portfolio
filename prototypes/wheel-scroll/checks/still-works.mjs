// G3: with the new scroll on the real pages, everything around the wheel still works as today.
import { serve, site, chromium, engine, PAGES, drive, wait } from './lib.mjs';
const s = await serve(site), b = await chromium.launch(); let bad = 0;
const ok = (name, yes, more = '') => { if (!yes) bad++; console.log(yes ? 'ok  ' : 'FAIL', name, more); };
const open = async (page, opt = {}, on = true) => { const c = await b.newContext({ viewport: { width: 1440, height: 900 }, ...opt }), p = await c.newPage(); p.on('pageerror', (e) => ok('no script error', /ViewTransition/.test(e.message), e.message)); await p.goto(s.url + PAGES[page]); await p.addScriptTag({ content: engine() }); await wait(1500); await p.evaluate((on) => { window.L = ((window.__hm || window.__haven || window.__mm) || {}).lenis; if (window.L) window.W = WheelScroll(L, { device: 'wheel', on }); }, on); return p; };
const y = (p) => p.evaluate(() => Math.round(scrollY)), flick = Array.from({ length: 10 }, (_, i) => ({ at: i * 25, dy: 400 }));
const send = (p, dy, more = {}) => p.evaluate(({ dy, more }) => { const e = new WheelEvent('wheel', { deltaY: dy, bubbles: true, cancelable: true, ...more }); document.elementFromPoint(700, 450).dispatchEvent(e); return e.defaultPrevented; }, { dy, more });
const click = (p, h) => p.evaluate((h) => document.querySelector(`a[href="${h}"], a[href="/${h}"]`).click(), h);
// the week carousel keeps its sideways moves. On its own first: the site ends a sideways gesture after 140 ms of quiet, so a busy machine cuts it in two
{
    const p = await open('framework'); await p.evaluate(() => { const el = document.querySelector('.sow__stage'); L.scrollTo(el.getBoundingClientRect().top + scrollY - 200, { immediate: true }); }); await wait(900);
    const at = await y(p), dot = () => p.evaluate(() => [...document.querySelectorAll('.sow__dot')].findIndex((d) => d.getAttribute('aria-current') === 'true')), d0 = await dot();
    let moved = 0; for (const dir of [1, -1, 1, -1, 1]) { const was = await dot(); await p.evaluate(async (dir) => { const el = document.querySelector('.sow__stage'); for (let i = 0; i < 10; i++) { el.dispatchEvent(new WheelEvent('wheel', { deltaX: 40 * dir, deltaY: 3, bubbles: true, cancelable: true })); await new Promise((r) => setTimeout(r, 16)); } }, dir); await wait(1100); if (await dot() === was + dir && await y(p) === at) moved++; }
    ok('carousel moves sideways, page stays', moved === 5, `${moved} of 5, from ${d0}`); await p.evaluate(() => document.querySelector('.sow__stage').dispatchEvent(new WheelEvent('wheel', { deltaY: 100, bubbles: true, cancelable: true }))); await wait(1000); ok('a wheel over the carousel scrolls the page', await y(p) === at + 100);
  }
await Promise.all([
  (async () => { // links, also in the middle of a flick, land where they land today
    const p = await open('home'), t = await open('home', {}, false);
    for (const h of ['#about', '#contact', '#work']) { const at = []; for (const q of [t, p]) { await q.evaluate(() => L.scrollTo(0, { immediate: true })); await wait(150); await click(q, h); await wait(2200); at.push(await y(q)); } ok('link ' + h, Math.abs(at[0] - at[1]) <= 1 && at[1] > 0, at.join(' and ')); }
    await p.evaluate(() => L.scrollTo(0, { immediate: true })); await drive(p, flick.slice(0, 4), 60); await click(p, '#about'); await wait(2200); const land = await y(p); await p.evaluate(() => L.scrollTo(0, { immediate: true })); await wait(100); await click(p, '#about'); await wait(2200); ok('a link clicked mid flick', Math.abs(land - await y(p)) <= 1);
    await p.evaluate(() => L.scrollTo('bottom', { immediate: true })); await wait(300); ok('about panel ends closed', await p.evaluate(() => document.querySelector('[data-closes]').getBoundingClientRect().width) < 1);
    const max = await p.evaluate(() => document.documentElement.scrollHeight - innerHeight); await drive(p, flick, 3000); ok('stops at the end of the page', Math.abs(await y(p) - max) <= 1);
    await send(p, -100); await wait(1000); ok('one notch up from the end moves at once', Math.abs(await y(p) - (max - 100)) <= 1, `${await y(p)} of ${max}`);
    await p.evaluate(() => scrollTo(0, 500)); await wait(600); await send(p, 100); await wait(1000); ok('a wheel after the scrollbar carries on from there', Math.abs(await y(p) - 600) <= 1);
    await p.evaluate(() => document.body.classList.add('is-locked')); await wait(80); const a = await y(p); await drive(p, flick, 700); ok('menu open: the page is locked', await y(p) === a); await p.evaluate(() => document.body.classList.remove('is-locked')); await wait(80); await send(p, 100); await wait(1000); ok('menu closed: it scrolls again', await y(p) - a === 100);
    ok('pinch and zoom are left to the browser', await send(p, 100, { ctrlKey: true }) === false);
    ok('every flick event is held', (await p.evaluate(async () => { const r = []; for (let i = 0; i < 20; i++) { const e = new WheelEvent('wheel', { deltaY: -900, bubbles: true, cancelable: true }); document.body.dispatchEvent(e); r.push(e.defaultPrevented); } return r; })).every(Boolean));
  })(),
  (async () => { // pins on Haven hold at the same place
    const at = []; for (const on of [false, true]) { const p = await open('haven', {}, on); at.push(await p.evaluate(async () => {
      const out = [], stop = (ms) => new Promise((r) => setTimeout(r, ms)), chat = document.getElementById('chat-rotate'), bridge = document.getElementById('bridge'), top = (el) => el.getBoundingClientRect().top + scrollY;
      L.scrollTo(top(chat) - 900, { immediate: true }); for (let i = 0; i < 40 && !chat.dataset.go; i++) await stop(200);
      const go = +chat.dataset.go, meet = +chat.dataset.meet; for (const f of [0, 0.3, 0.7, 1]) { L.scrollTo(Math.round(go + (meet - go) * f), { immediate: true }); await stop(300); out.push('turn ' + chat.dataset.turn); }
      L.scrollTo(top(bridge.parentElement), { immediate: true }); await stop(300); const b0 = top(bridge); for (const d of [0, 300, 700]) { L.scrollTo(Math.round(b0 + d), { immediate: true }); await stop(300); out.push('pin ' + Math.round(bridge.getBoundingClientRect().top)); } return out.join(', '); })); } ok('Haven pins and phone', at[0] === at[1] && /turn 0\.[1-9]/.test(at[1]) && (at[1].match(/pin 0/g) || []).length > 1, at.join(' | '));
  })(),
  (async () => { // touch and less motion
    const at = []; for (const on of [false, true]) { const p = await open('home', { viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true }, on), c = await p.context().newCDPSession(p); await c.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x: 195, y: 700 }] }); for (let i = 1; i <= 20; i++) { await c.send('Input.dispatchTouchEvent', { type: 'touchMove', touchPoints: [{ x: 195, y: 700 - i * 25 }] }); await wait(16); } await wait(120); await c.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] }); await wait(500); at.push(await y(p)); } ok('a finger scrolls the same', at[1] > 300 && Math.abs(at[0] - at[1]) <= 12, at.join(' and '));
    for (const k of Object.keys(PAGES)) { const p = await open(k, { reducedMotion: 'reduce' }); ok(`less motion on ${k}: no smooth scroll`, await p.evaluate(() => !window.L)); }
  })(),
]);
await b.close(); s.close(); if (bad) process.exit(1); console.log('STILL_WORKS');
