// Runs inside the copy of the home page that the tool shows. Live on it are the mouse (../mouse-tool/engine/site-cursor.js), the turning
// objects (../work-animations/src/home.js) and the words on the cards (engine/card-text.js). This file gives the mouse and the words
// the tool's settings and moves a pretend pointer when no real one is there, so every change can be seen while the real
// pointer is on a slider, and on a screen with no mouse at all.
(function () {
  const C = window.SiteCursor, G = window.CardText, $ = (s) => document.querySelector(s), tell = (m) => parent.postMessage({ mouse: 1, ...m }, '*'), wait = (ms) => new Promise((r) => { const n = run; setTimeout(() => (n === run ? r() : 0), ms); }), calm = matchMedia('(prefers-reduced-motion: reduce)');
  let run = 0, real = false, at = [innerWidth / 2, 120], over = null, onCard = null, pose = 'label', which = 'framework', touch = false, pressed = false, finger = false;
  C.always(true); $('html').style.scrollBehavior = 'auto';
  // ---- the pretend pointer: the same events a mouse sends
  const send = (type, el, more = {}) => el.dispatchEvent(new PointerEvent(type, { bubbles: !/enter|leave/.test(type), cancelable: true, composed: true, pointerType: 'mouse', isPrimary: true, clientX: at[0], clientY: at[1], button: type === 'pointermove' ? -1 : 0, ...more }));
  const card = (el) => { const c = el?.closest?.('.wg-card') || null; if (c === onCard) return; if (onCard) send('pointerleave', onCard); onCard = c; if (c) send('pointerenter', c); };
  const go = (x, y) => { at = [Math.max(1, Math.min(innerWidth - 2, x)), Math.max(1, Math.min(innerHeight - 2, y))]; over = document.elementFromPoint(...at) || document.body; card(over); send('pointermove', over); };
  const gone = () => { card(null); document.dispatchEvent(new PointerEvent('pointerout', { bubbles: true, relatedTarget: null, pointerType: 'mouse' })); };
  const glide = (x, y, ms = 520) => new Promise((done) => { const n = run, [x0, y0] = at, t0 = performance.now(), bend = Math.min(60, Math.hypot(x - x0, y - y0) * .12); const f = (t) => { if (n !== run) return; const p = Math.min(1, (t - t0) / ms), e = p < .5 ? 4 * p * p * p : 1 - (-2 * p + 2) ** 3 / 2; go(x0 + (x - x0) * e, y0 + (y - y0) * e - Math.sin(Math.PI * e) * bend); p < 1 ? requestAnimationFrame(f) : done(); }; requestAnimationFrame(f); });
  const press = async (ms, click) => { pressed = true; send('pointerdown', over); await wait(ms); send('pointerup', over); pressed = false; if (click) over.dispatchEvent(new MouseEvent('click', { bubbles: true, cancelable: true, button: 0, clientX: at[0], clientY: at[1] })); };
  // ---- where things are, brought into view first. The page scrolls smoothly by itself (Lenis), so jumps go through that
  const lenis = () => window.__hm?.lenis, jump = (y) => (lenis() ? lenis().scrollTo(Math.max(0, y), { immediate: true, force: true }) : scrollTo({ top: y, behavior: 'instant' }));
  const seen = (r) => r.width > 0 && r.top > 40 && r.bottom < innerHeight - 20;
  const mid = (el, fx = .5, fy = .5) => { let r = el.getBoundingClientRect(); const need = r.top + r.height * fy; if (need < 70 || need > innerHeight - 60) { jump(scrollY + need - innerHeight / 2); r = el.getBoundingClientRect(); } return [r.left + r.width * fx, r.top + r.height * fy]; };
  const shown = (el) => { const r = el.getBoundingClientRect(), s = getComputedStyle(el); return r.width > 8 && r.height > 8 && r.left >= 0 && r.right <= innerWidth + 1 && getComputedStyle(el).pointerEvents !== 'none' && s.visibility !== 'hidden' && +s.opacity > .1 && !el.closest('[hidden], dialog:not([open]), .menu'); };
  const reach = (el) => { const y = scrollY, [a, b] = mid(el), hit = document.elementFromPoint(a, b); jump(y); return hit && el.contains(hit); }; // nothing else lies over it
  const find = (s) => { const near = seen1(s); return near.find(reach) || near[0]; }, seen1 = (s) => [...document.querySelectorAll(s)].filter(shown).sort((a, b) => Math.abs(a.getBoundingClientRect().top - 300) - Math.abs(b.getBoundingClientRect().top - 300)).slice(0, 12);
  // on a wide page the Contact button only slides in at the very end
  const spot = { lap: () => { const r = $('[data-card=framework]').getBoundingClientRect(); return [r.left + Math.max(44, r.width * .1), r.top + r.height * .8]; }, label: () => mid($(`[data-card="${which}"]`), .5, .52), dot: () => { const t = $('.wg__title'), g = $('.wg__grid'); if (t.offsetHeight) return mid(t, .72, .55); let r = g.getBoundingClientRect(); if (r.top < 90 || r.top > innerHeight - 40) { jump(scrollY + r.top - Math.min(200, innerHeight * .3)); r = g.getBoundingClientRect(); } return [r.left + r.width * .72, Math.max(20, r.top - Math.min(60, r.top / 2))]; }, link: () => mid([...document.querySelectorAll('.navbar a[href]')].find((a) => a.textContent.trim() && shown(a) && reach(a)) || find('.navbar a[href], .footer a[href], main a[href]:not(.wg-card):not(.button)') || $('a')), button: () => { let b = find('a.button'); if (!b) { jump(document.documentElement.scrollHeight); dispatchEvent(new Event('scroll')); b = find('a.button'); } return mid(b || find('button') || $('a')); }, text: () => mid(find('main p, .footer p') || $('p')), follow: () => spot.dot() };
  // the cards in the middle of the window, or the top of the section when they do not fit
  const home = () => { const w = $('.wg').getBoundingClientRect(), g = $('.wg__grid').getBoundingClientRect(); jump(!$('.wg__title').offsetHeight && g.height < innerHeight ? g.top + scrollY - (innerHeight - g.height) / 2 : w.top + scrollY); };
  // once someone has scrolled, the page stays where they put it. Only using a control brings the section back into view
  let his = false; const place = () => { if (his) return; if (/^(label|dot|follow|away|lap)$/.test(pose)) { const r = $(`[data-card="${which}"]`).getBoundingClientRect(); if (!seen(r) && r.height < innerHeight) (innerWidth >= 768 || pose === 'away' || pose === 'lap' ? home() : 0); } };
  const PLAY = {
    // onto a card, long enough to read, and off again
    async words() { const c = spot.label(), r = $(`[data-card="${which}"]`).getBoundingClientRect(), away = [c[0], Math.max(8, r.top - 46)], o = G.options, inn = (o.delay + o.ms) / o.rate1; say('Coming in'); go(...away); await wait(300 + o.leaveMs / o.rate1); await glide(...c, 380); await wait(inn + 900); say('Leaving'); await glide(...away, 380); await wait(o.leaveMs / o.rate1 + 500); say('Coming in'); await glide(...c, 380); await wait(inn + 300); },
    async leave() { const c = spot.label(), r = $(`[data-card="${which}"]`).getBoundingClientRect(), away = [c[0], Math.max(8, r.top - 46)], o = G.options; for (let i = 0; i < 2; i++) { say('On the card'); await glide(...c, 300); await wait((o.delay + o.ms) / o.rate1 + 350); say('Leaving'); await glide(...away, 260); await wait(o.leaveMs / o.rate1 + 600); } await glide(...c, 300); },
    async race() { say('Racing across'); for (const id of ['framework', 'design-system', 'haven', 'design-system', 'framework', 'haven', 'framework']) { which = id; await glide(...spot.label(), 170); await wait(40); } await wait(900); },
    async touch() { asTouch(true, true); const g = $('.wg__grid').getBoundingClientRect(), to = g.top + scrollY - Math.max(0, (innerHeight - Math.min(g.height, innerHeight)) / 2), from = Math.max(0, to - innerHeight * .9); jump(from); await wait(350); say('Scrolling in with a finger'); await ride(from, g.height > innerHeight ? to + g.height - innerHeight * .8 : to, g.height > innerHeight ? 4200 : 1500); await wait(1500); },
    async flick() { gone(); home(); say('Turning softly'); await wait(1500); const y = scrollY; say('Scrolling'); await ride(y, y + innerHeight * .55, 420); await wait(1200); await ride(scrollY, y, 420); say('Easing back to soft'); await wait(2200); },
    async between() { for (const id of ['framework', 'design-system', 'haven', 'design-system', 'framework']) { which = id; say('On ' + { framework: 'Framework', 'design-system': 'Design system', haven: 'Haven' }[id]); await glide(...spot.label(), 480); await wait((G.options.delay + G.options.ms) / G.options.rate1 + 600); } },
    async follow() { say('Following'); const [x, y] = spot.dot(), r = Math.min(innerWidth * .22, 220); go(x, y); for (const [a, b, ms] of [[x - r, y + 10, 260], [x + r * .9, y - 20, 300], [x - r * .5, y + 60, 240], [x + r * .3, y, 280]]) { await glide(a, b, ms); await wait(260); } await wait(400); },
    async press() { go(...spot.dot()); await wait(200); for (let i = 0; i < 2; i++) { say('Pressed'); await press(420); say('Let go'); await wait(520); } },
    async show() { for (let i = 0; i < 2; i++) { go(...spot.dot()); say('Showing'); await wait(C.options.showMs + 600); say('Hiding'); gone(); await wait(C.options.showMs + 400); } go(...spot.dot()); },
    async tour() { home(); await wait(60); which = 'framework'; await PLAY.words(); await PLAY.between(); await PLAY.race(); await PLAY.flick(); await PLAY.follow(); await PLAY.press(); for (const [k, t] of [['link', 'Over a link'], ['button', 'Over a button'], ['text', 'Over text']]) { const p = spot[k](); say(t); await glide(...p, 600); await wait(900); } home(); say('Leaving the page'); go(...spot.dot()); await wait(500); gone(); await wait(600); },
  };
  const ride = (from, to, ms) => new Promise((done) => { const n = run, t0 = performance.now(), f = (t) => { if (n !== run) return; const p = Math.min(1, (t - t0) / ms); jump(from + (to - from) * (p < .5 ? 2 * p * p : 1 - (-2 * p + 2) ** 2 / 2)); p < 1 ? requestAnimationFrame(f) : done(); }; requestAnimationFrame(f); });
  // the cards as on a screen without a mouse: nothing hovers and the mouse is away
  const asTouch = (on, again) => { if (on === finger && !again) return; finger = on; G.touch(on ? true : null); if (on) gone(); };
  let words = ''; const say = (t) => { if (t !== words) { words = t; tell({ says: t }); } };
  let page = null; const up = {}; let ran = -1, rolled = -1e9; const halt = () => { run++; if (pressed) { pressed = false; dispatchEvent(new PointerEvent('pointerup', { pointerType: 'mouse' })); } C.release(); say(''); };
  const rest = () => { if (real) return; if (his) return gone(); place(); if (pose === 'away' || pose === 'touch') return gone(); go(...(spot[pose] || spot.label)()); };
  const play = async (what) => { if (!PLAY[what] || calm.matches) { halt(); rest(); return; } halt(); real = false; const n = run; tell({ playing: what }); place(); await PLAY[what](); if (n !== run) return; which = 'framework'; tell({ playing: '' }); say(''); rest(); };
  addEventListener('message', (e) => {
    if (e.source !== parent || !e.data?.toCursor) return; const m = e.data;
    // each part on its own, so one that did not load never takes the others with it
    const part = (name, f) => { try { f(); up[name] = true; } catch (x) { up[name] = false; console.warn(name + ' did not start', x); } };
    if (m.set) part('the mouse', () => C.set({ ...m.set, shapes: m.set.shapes || {} }));
    if (m.wait !== undefined) part('the waiting cards', () => window.CardWait.set(m.wait));
    if (m.words) part('the words on the cards', () => G.set(m.words));
    if (m.scroll) part('the weight of the mouse wheel', () => { const l = lenis(); if (l) page ||= window.__page = PageScroll(l, m.scroll); page?.set(m.scroll); });
    if (m.check) { const w = window.__work; const seen1 = [...document.querySelectorAll('.wg-card')].some((c) => { const r = c.getBoundingClientRect(); return r.bottom > 0 && r.top < innerHeight; }), turns = w?.O.turn !== 'still' && !calm.matches && seen1 && !document.hidden; up['the turning objects'] = !!w?.ready && !w.failed && !(w.broke > 3) && !(turns && w.frames === ran); ran = turns ? w?.frames : -1; tell({ up }); }
    if (m.touch !== undefined) { touch = !!m.touch; document.documentElement.style.touchAction = touch ? 'none' : ''; document.body.style.touchAction = touch ? 'none' : ''; if (touch) halt(); }
    if (m.soon && performance.now() - rolled < 1200) return; /* a demo that comes a moment after a slider never lands on someone who is scrolling again */ if (m.stay && his && m.play && !(/^(words|leave|between|race)$/.test(m.play) && seen($(`[data-card="${which}"]`).getBoundingClientRect()))) return; if (m.bring || (m.play && !m.stay) || m.home) his = false; if (m.pose) { asTouch(m.pose === 'touch'); const other = m.pose !== pose || (m.which && m.which !== which); pose = m.pose; if (m.which) which = m.which; if (!real && (other || m.again)) { halt(); tell({ playing: '' }); if (/^(label|dot|follow|away|touch|lap)$/.test(pose)) if (other && !his) home(); rest(); } }
    if (m.play) play(m.play); if (m.stop) { halt(); tell({ playing: '' }); rest(); } if (m.home) home(); if ((m.set || m.words) && !m.play && !words && !real) rest();
  });
  // ---- the real pointer takes over the moment it comes in, and hands back when it leaves
  let back = 0; const own = (e) => e.isTrusted && e.pointerType !== 'touch';
  addEventListener('pointermove', (e) => { if (!own(e)) return; clearTimeout(back); if (!real) { real = true; at = [e.clientX, e.clientY]; card(null); halt(); tell({ playing: '', real: 1 }); if (finger) asTouch(false); const c = e.target.closest?.('.wg-card'); if (c) send('pointerenter', c); } }, true);
  document.addEventListener('pointerout', (e) => { if (!own(e) || e.relatedTarget) return; clearTimeout(back); back = setTimeout(() => { real = false; card(null); /* the real mouse has just told the card it left */ tell({ real: 0 }); if (pose === 'touch') asTouch(true); rest(); }, 350); });
  // a finger moves it too, when he asks for that; otherwise a finger scrolls the page as always
  for (const t of ['touchstart', 'touchmove']) addEventListener(t, (e) => { if (!touch) return; e.preventDefault(); if (t === 'touchstart') { halt(); tell({ playing: '' }); } const f = e.touches[0]; go(f.clientX, f.clientY - 46); }, { passive: false }); // a little above the finger, so it can be seen
  // the links stay put. The cursor has seen the click first, so the held look is the real one; then the next page would be here
  document.addEventListener('click', (e) => { const a = e.target.closest?.('a'); if (a && a.getAttribute('href') === '#' && !a.closest('.wg-card')) { e.preventDefault(); e.stopPropagation(); } }, true);
  addEventListener('click', (e) => { if (e.target.closest?.('a')) { e.preventDefault(); if (e.isTrusted && e.target.closest('.wg-card')) tell({ note: 'On your site this opens the case study' }); // the scroll event makes the cursor look again at what is under it
    if (e.isTrusted) setTimeout(() => { C.release(); dispatchEvent(new Event('scroll')); }, 1200); } });
  addEventListener('keydown', (e) => { if (e.isTrusted && !e.metaKey && !e.ctrlKey && !e.altKey && !/^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName) && (e.key === 'Escape' || e.key.toLowerCase() === 'f')) tell({ key: e.key === 'Escape' ? 'Escape' : 'f' }); }); // full screen keys work with the mouse on the page too
  addEventListener('contextmenu', (e) => { if (touch) e.preventDefault(); });
  // hold the work section in view while pictures and fonts above it settle, until he scrolls
  let w = innerWidth; for (const e of ['wheel', 'touchstart', 'pointerdown', 'keydown']) addEventListener(e, (q) => { if (!q.isTrusted) return; his = true; rolled = performance.now(); if (e !== 'wheel' || real) return; if (words) { halt(); tell({ playing: '' }); } gone(); /* the pretend mouse steps aside for a real scroll */ }, { passive: true, capture: true });
  new ResizeObserver(() => { if (!his && !words && /^(label|dot|follow|away|touch|lap)$/.test(pose)) { home(); rest(); } }).observe(document.body);
  addEventListener('resize', () => { if (innerWidth !== w) { w = innerWidth; if (!his) home(); } rest(); });
  document.fonts.ready.then(() => { home(); rest(); tell({ ready: 1 }); });
  window.__page = { get at() { return at; }, get pose() { return pose; }, get which() { return which; }, get says() { return words; }, go, glide, spot };
})();
