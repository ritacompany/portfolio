// The preview: his real work section with one style in the Framework card, or that card six times, one per style.
// Told what to show by the page around it (js/app.js) through postMessage.
import { STYLES, mount } from './laptop-styles.js';
const section = document.querySelector('.wg'), grid = section.querySelector('.wg__grid'), real = [...grid.children];
const framework = real[0], cardOf = (li) => li.querySelector('.wg-card'), mediaOf = (li) => li.querySelector('.wg-card__media');
const say = (m) => parent.postMessage({ from: 'section', ...m }, '*');
let live = {}, view = null;

// the current laptop and the phone: eleven pictures each, from rest to hover, drawn by the site's own code
function run(media, kind) {
  media.classList.add('has-device'); const cv = document.createElement('canvas'), g = cv.getContext('2d'); cv.className = 'run'; media.prepend(cv);
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches, d = { h: 0, id: kind, ready: false }; let raf = 0, at = -1;
  const pics = Array.from({ length: 11 }, (_, i) => { const im = new Image(); im.src = `frames/${kind}-${String(i).padStart(2, '0')}.webp`; return im; });
  const draw = () => { const i = Math.round(d.h * 10), im = pics[i]; if (i === at || !im.complete || !im.naturalWidth) return; if (!d.ready) { cv.width = im.naturalWidth; cv.height = im.naturalHeight; d.ready = true; } g.clearRect(0, 0, cv.width, cv.height); g.drawImage(im, 0, 0); at = i; };
  pics[0].onload = draw; draw();
  return Object.assign(d, { hover(on) { if (still) return; const t0 = performance.now(), h0 = d.h, h1 = on ? 1 : 0; cancelAnimationFrame(raf); const go = () => { const t = Math.min(1, (performance.now() - t0) / 668); d.h = h0 + (h1 - h0) * (1 - (1 - t) ** 4); draw(); if (t < 1) raf = requestAnimationFrame(go); }; go(); }, dispose() { cancelAnimationFrame(raf); cv.remove(); } });
}
function wire(li, dev, open) {
  const card = cardOf(li); let on = false, from = null, moved = false;
  const set = (v) => { if (v === on) return; on = v; card.classList.toggle('is-hover', v); dev?.hover(v); };
  li.__set = set;
  card.onpointerenter = (e) => { if (e.pointerType !== 'touch') set(true); };
  card.onpointerleave = (e) => { if (e.pointerType !== 'touch') set(false); };
  // drag to look around it; a tap on touch turns the card as a mouse would
  card.onpointerdown = (e) => { from = [e.clientX, e.clientY]; moved = false; if (e.pointerType === 'mouse' && dev?.turn) card.setPointerCapture(e.pointerId); };
  card.onpointermove = (e) => { if (!from || !dev?.turn) return; const x = e.clientX - from[0], y = e.clientY - from[1]; if (Math.abs(x) + Math.abs(y) > 5) moved = true; if (moved) dev.turn(x * 0.4, e.pointerType === 'touch' ? 0 : y * 0.25); };
  const end = (e) => { if (!from) return; from = null; if (moved) dev?.release?.(); else if (e.type === 'pointerup') { if (e.pointerType === 'touch') set(!on); else open?.(); } };
  card.onpointerup = end; card.onpointercancel = end;
}
function clear() { for (const d of Object.values(live)) d.dispose(); live = {}; }
function show(m) {
  const key = m.style; if (key === view) { for (const id in m.params) live[id]?.set?.(m.params[id]); return; }
  clear(); view = key; document.body.classList.toggle('all', key === 'all'); grid.replaceChildren();
  if (key === 'all') {
    for (const s of STYLES) {
      const li = framework.cloneNode(true), b = document.createElement('button'); li.querySelectorAll('canvas').forEach((c) => c.remove()); cardOf(li).classList.remove('is-hover');
      b.type = 'button'; b.className = 'name'; b.innerHTML = '<i></i><span></span><b>Open</b>'; b.children[0].textContent = s.letter; b.children[1].textContent = s.name; b.onclick = () => say({ open: s.id });
      li.prepend(b); grid.append(li); live[s.id] = mount(mediaOf(li), s.id, m.params[s.id]); wire(li, live[s.id], () => say({ open: s.id }));
    }
  } else {
    real.forEach((li) => { cardOf(li).classList.remove('is-hover'); grid.append(li); });
    live[key] = key === 'current' ? run(mediaOf(framework), 'laptop') : mount(mediaOf(framework), key, m.params[key]); wire(framework, live[key]);
    wire(real[1], null); live.phone = run(mediaOf(real[2]), 'phone'); wire(real[2], live.phone);
  }
  window.__live = live; tell();
}
const tell = () => say({ height: Math.ceil(document.body.getBoundingClientRect().height), view });
new ResizeObserver(tell).observe(document.body);
addEventListener('message', (e) => { if (e.source === parent && e.data?.to === 'section') show(e.data); });
say({ ready: true });
