// Writes down what the hand really sends and what the objects do, for the page around this one. It only listens and changes nothing.
(function () {
  const me = document.currentScript.dataset.v, send = (m) => parent.postMessage({ rec: 1, page: me, ...m }, '*'), r = (n, k = 1000) => Math.round(n * k) / k; let rows = [], until = 0, last = 0, going = false;
  const l = () => window.__hm?.lenis, y = () => (l() ? l().animatedScroll : scrollY);
  const step = () => { const W = window.__work, t = performance.now(); if (W?.cards) rows.push(['f', Math.round(t), Math.round(y()), ...W.cards.map((c) => r(c.turn.t)), W.cards.findIndex((c) => c.met), W.cards.findIndex((c) => c.el.classList.contains('is-hover'))]); if (t < until) requestAnimationFrame(step); else going = false; };
  const wake = () => { until = performance.now() + 1800; if (!going) { going = true; requestAnimationFrame(step); } };
  addEventListener('wheel', (e) => { rows.push(['w', Math.round(e.timeStamp), r(e.deltaY, 100), e.wheelDeltaY || 0, e.deltaMode]); wake(); }, { passive: true, capture: true });
  addEventListener('touchmove', wake, { passive: true, capture: true });
  setInterval(() => { if (rows.length) { send({ rows, high: innerHeight, wide: innerWidth }); rows = []; } }, 1000);
  // the page around it: where to be, and what is being looked at
  // the page around it says where to be. That holds while the page above the cards still grows, until someone scrolls. Only then does it tell where it is
  let want = null, moved = false; const box = () => document.querySelector('.wg__grid').getBoundingClientRect();
  const place = () => { if (want === null || moved) return; const g = box(), to = Math.max(0, g.top + scrollY + g.height / 2 - innerHeight / 2 + want * innerHeight); l() ? (l().resize(), l().scrollTo(to, { immediate: true, force: true })) : scrollTo(0, to); };
  for (const e of ['wheel', 'touchmove']) addEventListener(e, (q) => { if (q.isTrusted) moved = true; }, { passive: true, capture: true }); addEventListener('keydown', (e) => { if (e.isTrusted && /^(Arrow|Page|Home|End| )/.test(e.key)) moved = true; }, true);
  addEventListener('message', (e) => { if (e.source !== parent || !e.data?.versions) return; want = e.data.at ?? 0; place(); }); new ResizeObserver(() => place()).observe(document.body);
  setInterval(() => { if (!moved) return; const g = box(), at = (innerHeight / 2 - g.top - g.height / 2) / innerHeight; if (at !== last) { last = at; send({ at }); } }, 250);
  addEventListener('keydown', (e) => { if (!e.metaKey && !e.ctrlKey && !e.altKey && /^([1-9f])$/i.test(e.key)) send({ key: e.key }); });
  const ready = () => (window.__work?.ready ? send({ ready: 1 }) : setTimeout(ready, 100)); ready();
})();
