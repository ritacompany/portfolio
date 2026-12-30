// Runs inside each page copy. Puts the new scroll on the page's own Lenis and talks to the tool around it.
(() => {
  const tell = (m) => parent !== window && parent.postMessage({ feel: 1, ...m }, '*');
  const path = location.pathname, here = /haven\//.test(path) ? 'haven' : /framework\//.test(path) ? 'framework' : /mondai\//.test(path) ? 'mondai' : 'home';
  const find = () => ['__hm', '__haven', '__mm'].map((k) => window[k] && window[k].lenis).find(Boolean);
  let wheel = null, set = {}, batch = [];
  addEventListener('message', (e) => { if (e.source === parent && e.data && e.data.feelSet) { set = e.data.feelSet; if (wheel) wheel.set(set); } });

  // What the mouse sent, passed on in small batches. Read only: it never changes the event. deltaY is read before
  // deltaMode, as Lenis does, because Firefox changes its units when the mode is read first.
  const seen = window.WheelScroll.sorter();
  addEventListener('wheel', (e) => { const y = e.deltaY, x = e.deltaX; batch.push({ t: Math.round(e.timeStamp * 10) / 10, y, x, m: e.deltaMode, w: e.wheelDeltaY, k: seen(e) }); }, { passive: true, capture: true });

  let last = scrollY, fast = 0, quiet = 0, n = 0, moved = false; const rows = [];
  const frame = (t) => {
    const y = scrollY; rows.push([t, y]); while (rows.length > 2 && t - rows[0][0] > 130) rows.shift();
    const dt = t - rows[0][0], speed = dt > 90 ? Math.abs(y - rows[0][1]) / dt * 1000 / innerHeight : 0;
    if (y !== last) { if (!moved) fast = 0; moved = true; quiet = 0; fast = Math.max(fast, speed); } else if (moved && ++quiet > 12) moved = false;
    last = y;
    if (++n % 6 === 0 && (moved || batch.length)) { tell({ fast, events: batch }); batch = []; }
    requestAnimationFrame(frame);
  };
  requestAnimationFrame(frame);
  addEventListener('keydown', (e) => { if (!e.repeat && !e.metaKey && !e.ctrlKey && !e.altKey && !/^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName) && /^(t|f|escape)$/i.test(e.key)) tell({ key: e.key }); });
  addEventListener('pointerdown', () => tell({ press: 1 }), { passive: true, capture: true });

  let tries = 0;
  (function wait() {
    const lenis = find();
    if (lenis) { wheel = window.WheelScroll(lenis, set); window.__feel = { lenis, wheel }; tell({ ready: here, smooth: true }); return; }
    if (++tries < 60) return void setTimeout(wait, 50);
    tell({ ready: here, smooth: false });
  })();
})();
