// Cards wait for the scroll. A page that moves under a still mouse lit every card it passed. Now a card only lights up once the page has all
// but stopped, or at once when the page is still and the mouse moves onto it. A card that is lit stays lit while the mouse is on it. A finger,
// the keyboard and a click are left alone.
//   CardWait.set(true)
// It keeps the browser's own enter to itself while the page moves and sends it on after. Load it before the scripts that light the cards.
(function () {
  const SLOW = .22, SETTLE = 90; // screens a second that count as still, and how long it has to stay under that, in ms
  let on = false, at = [0, 0], under = null, held = null, moving = false, timer = 0, y = scrollY, t = performance.now(); const MINE = Symbol('wait');
  const light = () => { const c = held; held = null; if (!c || c !== under) return; const e = new PointerEvent('pointerenter', { pointerType: 'mouse', isPrimary: true, clientX: at[0], clientY: at[1] }); e[MINE] = true; c.dispatchEvent(e); };
  document.addEventListener('pointerenter', (e) => { const c = e.target; if (e[MINE] || e.pointerType === 'touch' || !c.classList?.contains('wg-card')) return; under = c; at = [e.clientX, e.clientY]; if (on && moving) { held = c; e.stopImmediatePropagation(); } }, true);
  document.addEventListener('pointerleave', (e) => { const c = e.target; if (e.pointerType === 'touch' || !c.classList?.contains('wg-card')) return; if (under === c) under = null; if (held === c) { held = null; e.stopImmediatePropagation(); } /* it never lit, so it has nothing to put out */ }, true);
  addEventListener('scroll', () => { const now = performance.now(), v = Math.abs(scrollY - y) / Math.max(8, now - t) * 1000 / innerHeight; y = scrollY; t = now; if (v < SLOW) return; moving = true; clearTimeout(timer); timer = setTimeout(() => { moving = false; light(); }, SETTLE); }, { passive: true });
  window.CardWait = { set(v) { on = !!v; if (!on) light(); }, get on() { return on; }, get under() { return under; }, get moving() { return moving; } };
})();
