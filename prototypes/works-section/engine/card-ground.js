// How a card fills with its highlighted colour: a fade, or a sheet whose edge rises, opens from the mouse or comes in where the mouse does. Each word changes as
// the edge passes its middle.   CardGround.set({ fill: 'rise', ms: 700, bgHot: '#39f145' })   Load it after card-wait.js and before what lights the cards
(function () {
  const wg = document.querySelector('.wg'); if (!wg) return; const o = { fill: 'fade', rate: 1 }, cards = [...wg.querySelectorAll('.wg-card')];
  const hot = (c) => c.matches('.is-hover, :focus-visible'), moving = (c) => c.getAnimations({ subtree: true }).some((a) => a.transitionProperty === 'clip-path' && a.effect.pseudoElement === '::before');
  const place = (c, x, y) => { const s = c.style;
    if (o.fill === 'open') { const w = c.clientWidth, h = c.clientHeight, far = Math.hypot(Math.max(x, 1 - x) * w, Math.max(y, 1 - y) * h) / (Math.hypot(w, h) / Math.SQRT2) * 100, at = `at ${(x * 100).toFixed(1)}% ${(y * 100).toFixed(1)}%`; s.setProperty('--cg-empty', `circle(0% ${at})`); s.setProperty('--cg-full', `circle(${(far + .5).toFixed(1)}% ${at})`); }
    else if (o.fill === 'side') { const d = [y, 1 - x, 1 - y, x], k = d.indexOf(Math.min(...d)); s.setProperty('--cg-empty', `inset(${['0 0 100% 0', '0 0 0 100%', '100% 0 0 0', '0 100% 0 0'][k]})`); s.setProperty('--cg-full', 'inset(0 0 0 0)'); }
    else { s.removeProperty('--cg-empty'); s.removeProperty('--cg-full'); } };
  // when the edge has come a share p of its way on quart out (.25, 1, .5, 1): the curve turned round
  const when = (p) => { let a = 0, b = 1; for (let i = 0; i < 20; i++) { const t = (a + b) / 2, y = 1 - (1 - t) ** 3; y < p ? a = t : b = t; } const t = (a + b) / 2; return .75 * t * (1 - t) ** 2 + 1.5 * t * t * (1 - t) + t ** 3; };
  const INK = '.wg-card__name,.wg-card__kind,.wg-card__tags,.wg-go,.wg-card__arrow';
  const pass = (c, leaving, halfway) => { const r = c.getBoundingClientRect(), ms = (o.ms ?? 668) / o.rate, e = c.style.getPropertyValue('--cg-empty'), at = e.match(/at ([\d.]+)% ([\d.]+)%/), far = at && [at[1] / 100 * r.width, at[2] / 100 * r.height], R = far && Math.hypot(Math.max(far[0], r.width - far[0]), Math.max(far[1], r.height - far[1])), gap = (e.match(/inset\((.*)\)/)?.[1] || '100% 0 0 0').split(' ').findIndex((v) => v.startsWith('100'));
    for (const q of c.querySelectorAll(INK)) { const b = q.getBoundingClientRect(), x = b.left + b.width / 2 - r.left, y = b.top + b.height / 2 - r.top, p = far ? Math.hypot(x - far[0], y - far[1]) / R : [1 - y / r.height, x / r.width, y / r.height, 1 - x / r.width][gap]; q.style.setProperty(leaving ? '--cg-out' : '--cg-in', halfway ? '0ms' : Math.max(0, (leaving ? when(1 - p) * ms : when(p) * ms + (o.wait || 0) / o.rate) - 60 / o.rate).toFixed(0) + 'ms'); } };
  const still = (c, f) => { c.classList.add('is-placing'); f(); getComputedStyle(c, '::before').clipPath; c.classList.remove('is-placing'); };
  const part = (c, e) => { const r = c.getBoundingClientRect(), k = (v) => Math.max(0, Math.min(1, v)); return [k((e.clientX - r.left) / r.width), k((e.clientY - r.top) / r.height)]; };
  for (const c of cards) {
    c.addEventListener('pointerenter', (e) => { if (e.pointerType === 'touch' || o.fill === 'fade' || hot(c)) return; const half = moving(c); if (!half) still(c, () => place(c, ...part(c, e))); pass(c, false, half); });
    c.addEventListener('pointerleave', (e) => { if (e.pointerType === 'touch' || o.fill === 'fade' || !hot(c)) return; const half = moving(c); if (!half) still(c, () => place(c, ...part(c, e))); pass(c, true, half); });
    c.addEventListener('focus', () => { if (o.fill !== 'fade' && !c.classList.contains('is-hover') && !moving(c)) { still(c, () => place(c, .5, 1)); pass(c, false); } });
  }
  const V = { bg: '--cg-bg', bgHot: '--cg-bg-hot', ink: '--cg-ink', inkHot: '--cg-ink-hot', tag: '--cg-tag', tagHot: '--cg-tag-hot', sep: '--cg-sep', box: '--cg-box', boxHot: '--cg-box-hot', rule: '--cg-rule' }, T = { ms: '--cg-ms', wait: '--cg-wait', inkMs: '--cg-ink-ms', inkWait: '--cg-ink-wait' };
  window.CardGround = { options: o, set(p) { const was = o.fill; Object.assign(o, p); for (const k in V) if (o[k]) wg.style.setProperty(V[k], o[k]); for (const k in T) if (o[k] !== undefined) wg.style.setProperty(T[k], o[k] / o.rate + 'ms');
    if (o.fill !== was) { for (const c of cards) still(c, () => { o.fill === 'fade' ? delete wg.dataset.fill : (wg.dataset.fill = o.fill); place(c, .5, 1); }); } } };
})();
