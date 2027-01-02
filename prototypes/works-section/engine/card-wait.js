// Cards wait for the scroll. A page that moves under a still mouse lit every card it passed. Now a card only lights up once the page has all
// but stopped, or at once when the page is still and the mouse moves onto it. A card that is lit stays lit while the mouse is on it. A finger,
// the keyboard and a click are left alone.
//   CardWait.set(true)
// It keeps the browser's own enter to itself while the page moves and sends it on after. Load it before the scripts that light the cards.
(function () {
  const SLOW = .22, SETTLE = 90, HAND = 170; // screens a second that count as still, and how long it has to stay under that, in ms
  let due = 0, on = false, at = [0, 0], under = null, held = null, moving = false, timer = 0, y = scrollY, t = performance.now(); const MINE = Symbol('wait');
  const light = () => { const c = held; held = null; if (!c || c !== under) return; const e = new PointerEvent('pointerenter', { pointerType: 'mouse', isPrimary: true, clientX: at[0], clientY: at[1] }); e[MINE] = true; c.dispatchEvent(e); };
  // a slow computer can leave more than SETTLE between two pictures, so the page's own smooth scroll is asked whether it still has a way to go
  const settle = () => { const l = window.__hm?.lenis; if (l && Math.abs(l.targetScroll - l.animatedScroll) > innerHeight * .02) { timer = setTimeout(settle, SETTLE); return; } moving = false; light(); };
  document.addEventListener('pointerenter', (e) => { const c = e.target; if (e[MINE] || e.pointerType === 'touch' || !c.classList?.contains('wg-card')) return; under = c; at = [e.clientX, e.clientY]; if (on && moving) { held = c; e.stopImmediatePropagation(); } }, true);
  document.addEventListener('pointerleave', (e) => { const c = e.target; if (e.pointerType === 'touch' || !c.classList?.contains('wg-card')) return; if (under === c) under = null; if (held === c) { held = null; e.stopImmediatePropagation(); } /* it never lit, so it has nothing to put out */ }, true);
  const go = (ms) => { const until = performance.now() + ms; moving = true; if (until < due) return; due = until; clearTimeout(timer); timer = setTimeout(settle, ms); };
  // which card is under a mouse that rests while the page moves. The browser only says so a moment later, and the object has to come round at once
  let here = false; addEventListener('pointermove', (e) => { if (e.pointerType === 'touch') return; here = true; at = [e.clientX, e.clientY]; }, { passive: true, capture: true }); document.addEventListener('pointerout', (e) => { if (e.relatedTarget || e.pointerType === 'touch') return; here = false; under = null; }, true);
  addEventListener('scroll', () => { if (on && here) under = document.elementFromPoint(at[0], at[1])?.closest('.wg-card') || null; const now = performance.now(), v = Math.abs(scrollY - y) / Math.max(8, now - t) * 1000 / innerHeight; y = scrollY; t = now; if (v < SLOW) return; go(SETTLE); }, { passive: true });
  // a hand that still scrolls counts as moving however slow it is. The last crumbs a trackpad sends after the fingers are gone do not
  addEventListener('wheel', (e) => { if (Math.abs(e.deltaY) >= 4) go(HAND); }, { passive: true, capture: true });
  window.CardWait = { set(v) { on = !!v; if (!on) light(); }, get on() { return on; }, get under() { return under; }, get moving() { return moving; } };
})();
