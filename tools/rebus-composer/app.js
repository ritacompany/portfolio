// Rebus composer: the screen. Boards are plain data (boards.js), engine.js draws them, model.js changes them,
// this file is selection, handles, panels, pictures, saving and hand back.
(function () {
  const q = (s, r = document) => r.querySelector(s), qa = (s, r = document) => [...r.querySelectorAll(s)];
  const M = window.RM, E = window.RE, { clone, clamp, isText, isPic, isCut } = M;
  const ORIG = new Map([...window.REBUS_BOARDS, ...window.REBUS_NOW].map((b) => [b.id, b])), ART = window.REBUS_ART;
  const NOW = window.REBUS_NOW.map((b) => b.id), FIRST = NOW[0]; // the boards he picked on 23 Dec; everything else is an earlier round
  const st = Tool.store('rebus-composer', { board: FIRST, dev: 'D', takeT: 'A', takeP: 'A', snap: true, grid: false, keep: true, where: 'both' });
  const S = () => st.get();
  if (S().round !== NOW.join()) st.set({ round: NOW.join(), board: FIRST, dev: 'D', oldOpen: false });
  const n0 = (v) => Math.round(v), n1 = (v) => +(+v).toFixed(1);

  // ---------- icons, one stroke weight
  const P = {
    undo: 'M9 7 4 12l5 5M4 12h10a6 6 0 0 1 0 12h-2', redo: 'm15 7 5 5-5 5M20 12H10a6 6 0 0 0 0 12h2', down: 'm6 9 6 6 6-6', plus: 'M12 5v14M5 12h14', full: 'M8 3H3v5M16 3h5v5M8 21H3v-5M16 21h5v-5',
    panelL: 'M4 4h16v16H4zM9 4v16', panelR: 'M4 4h16v16H4zM15 4v16', eye: 'M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12zM12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6', eyeoff: 'm3 3 18 18M10 5c6-1 12 7 12 7a19 19 0 0 1-3 4M6 7a18 18 0 0 0-4 5s4 7 10 7a9 9 0 0 0 4-1',
    x: 'M6 6l12 12M18 6 6 18', lock: 'M6 11h12v9H6zM8 11V8a4 4 0 0 1 8 0v3', unlock: 'M6 11h12v9H6zM8 11V8a4 4 0 0 1 7-2', text: 'M5 7V5h14v2M12 5v14M9 19h6', pic: 'M4 5h16v14H4zM4 16l5-5 5 5 2-2 4 4M15 9h.01', line: 'M4 12h16', talk: 'M4 5h16v11h-9l-4 4v-4H4z', shape: 'M12 4a8 8 0 1 0 0 16 8 8 0 0 0 0-16', group: 'M4 8V4h4M16 4h4v4M20 16v4h-4M8 20H4v-4M9 9h6v6H9z',
    al: 'M4 4v16M8 8h11M8 16h7', ac: 'M12 4v16M6 8h12M8 16h8', ar: 'M20 4v16M5 8h11M9 16h7', at: 'M4 4h16M8 8v11M16 8v7', am: 'M4 12h16M8 6v12M16 8v8', ab: 'M4 20h16M8 5v11M16 9v7', dh: 'M4 4v16M20 4v16M10 8h4v8h-4z', dv: 'M4 4h16M4 20h16M8 10h8v4H8z',
    tl: 'M4 6h16M4 12h10M4 18h13', tc: 'M4 6h16M7 12h10M5.5 18h13', tr: 'M4 6h16M10 12h10M7 18h13', drawn: 'M4 6h12M8 12h12M5 18h9', stag: 'M4 6h9M10 12h10M6 18h9', copy: 'M9 9h11v11H9zM5 15H4V4h11v1', trash: 'M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13', flip: 'M12 3v18M8 7l-5 5 5 5zM16 7l5 5-5 5z', up: 'M12 19V5M6 11l6-6 6 6', dn: 'M12 5v14M6 13l6 6 6-6', back: 'M9 7 4 12l5 5M4 12h16', lineIn: 'M3 12h6M15 12h6M9 8h6v8H9z', more: 'M5 12h.01M12 12h.01M19 12h.01', fit: 'M4 4v16M20 4v16M7 12h10M10 9l-3 3 3 3M14 9l3 3-3 3',
  };
  const ic = (n) => `<svg class="i" viewBox="0 ${n === 'undo' || n === 'redo' ? 3 : 0} 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${P[n]}"/></svg>`;
  qa('[data-ic]').forEach((e) => { e.innerHTML = ic(e.dataset.ic); });
  const el = (tag, cls, html) => { const e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; if (tag === 'button') e.type = 'button'; return e; };
  const esc = E.esc;
  function toast(msg, act, fn) {
    const t = q('#toast'); t.innerHTML = `<span>${esc(msg)}</span>`; if (act) { const b = el('button', 'ghost', esc(act)); b.onclick = () => { fn(); t.hidden = true; }; t.append(b); }
    t.hidden = false; clearTimeout(toast.t); const go = () => { toast.t = setTimeout(() => { t.hidden = true; }, 5000); }; t.onpointerenter = () => clearTimeout(toast.t); t.onpointerleave = go; go();
  }

  // ---------- documents: one per board, with a version for each screen size and take
  const docs = new Map(), LS = 'rebus:doc:';
  const ls = { get(k) { try { return JSON.parse(localStorage.getItem(k)); } catch (e) { return null; } }, set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); return true; } catch (e) { return false; } }, del(k) { try { localStorage.removeItem(k); } catch (e) {} }, keys() { try { return Object.keys(localStorage); } catch (e) { return []; } } };
  ORIG.forEach((b) => docs.set(b.id, { id: b.id, no: b.no, name: b.name, base: b.id, fmt: 3, t: 0, v: {} }));
  const adopt = (d) => { if (d && d.id && (d.v || d.del)) { if (d.del) { if (ORIG.has(d.id)) docs.set(d.id, { ...docs.get(d.id), t: d.t, v: {} }); else docs.delete(d.id); gone.set(d.id, d.t); } else docs.set(d.id, mended(d)); } };
  const mended = (d) => { if (d.fmt === 3) return d; if (d.fmt === 2 || (d.v.D && d.v.D.down)) Object.values(d.v).forEach((b) => { if (!b.down) return; const m = b.down === 'top' ? b.mt : b.mb, o = ORIG.get(d.base); if (M.cellsOf(b)) { if (o && M.cellsOf(o)) M.setBottom(b, M.botMargin(o)); if (b.down === 'both') b.down = 'mid'; } b.tm = m; delete b.mt; delete b.mb; M.holdText(b); }); if (!d.fmt) { const o = ORIG.get(d.base); if (o && d.v.D) M.mend(d.v.D, o); } d.fmt = 3; return d; }; // ruled boards saved before 23 Dec could have gaps between their cells
  const gone = new Map();
  ls.keys().filter((k) => k.startsWith(LS)).forEach((k) => adopt(ls.get(k)));
  if (!docs.has(S().board)) st.set({ board: FIRST });
  const doc = (id = S().board) => docs.get(id);
  const ver = (dev = S().dev) => (dev === 'D' ? 'D' : dev + S()['take' + dev]);
  const cache = new Map(); // versions never edited are made on demand, not stored
  function board(id, v) {
    const d = docs.get(id); if (d.v[v]) return d.v[v];
    const k = id + '/' + v; if (cache.has(k)) return cache.get(k);
    const b = v === 'D' ? strip(ORIG.get(d.base) || ORIG.get(FIRST)) : M.derive(board(id, 'D'), v[0], v[1]);
    cache.set(k, b); return b;
  }
  const strip = (o) => ({ W: o.W, H: o.H, bg: o.bg, rows: clone(o.rows), free: clone(o.free), ...(o.down ? { down: o.down, tm: o.tm } : {}) });
  const B = () => board(S().board, ver());
  function put(id, v, b) { const d = docs.get(id); d.v[v] = b; d.t = Date.now(); if (v === 'D') [...cache.keys()].filter((k) => k.startsWith(id + '/')).forEach((k) => cache.delete(k)); dirty(id); }

  // ---------- history: every change is one step; a slider or a drag stays one step from start to end
  const past = [], future = [];
  let seqKey = null, seqT = 0;
  function edit(fn, key, { inc = false, id = S().board, v = ver(), all = false } = {}) {
    if (all) return editAll(fn, key);
    const now = Date.now(), last = past[past.length - 1], K = id + '/' + v;
    const same = key && last && last.key === key && last.list.length === 1 && last.list[0].K === K && seqKey === key && now - seqT < 1500;
    let b;
    if (same && !inc) b = JSON.parse(last.list[0].before); else b = clone(board(id, v));
    if (!same) { past.push({ key, sel: [...sel], list: [{ K, had: !!docs.get(id).v[v], before: JSON.stringify(b) }] }); if (past.length > 120) past.shift(); }
    M.markCells(b); fn(b); M.holdText(b); seqKey = key || null; seqT = now; future.length = 0; put(id, v, b); draw(); return b;
  }
  function editAll(fn, key) { // words belong to every version, so a change in the chips reaches the edited tablet and phone takes too
    const id = S().board, vs = ['D', ...Object.keys(docs.get(id).v).filter((v) => v !== 'D')], last = past[past.length - 1], Ks = vs.map((v) => id + '/' + v).join(), same = key && last && last.key === key && last.list.map((l) => l.K).join() === Ks && seqKey === key;
    if (!same) past.push({ key, sel: [...sel], list: vs.map((v) => ({ K: id + '/' + v, had: !!docs.get(id).v[v], before: JSON.stringify(board(id, v)) })) });
    const list = past[past.length - 1].list; vs.map((v, n) => { const b = JSON.parse(list[n].before); M.markCells(b); fn(b); M.holdText(b); return [v, b]; }).forEach(([v, b]) => put(id, v, b)); seqKey = key || null; future.length = 0; draw();
  }
  const settle = () => { seqKey = null; };
  function flip(from, to) {
    endText(); const h = from.pop(); if (!h) return; const list = h.list.map((c) => { const [id, v] = c.K.split('/'); return { K: c.K, had: !!(docs.get(id) || {}).v?.[v], before: JSON.stringify(docs.get(id) ? board(id, v) : null) }; });
    h.list.forEach((c) => { const [id, v] = c.K.split('/'), d = docs.get(id); if (!d) return; if (c.had) d.v[v] = JSON.parse(c.before); else delete d.v[v]; d.t = Date.now(); if (v === 'D') [...cache.keys()].filter((k) => k.startsWith(id + '/')).forEach((k) => cache.delete(k)); dirty(id); });
    to.push({ list, sel: [...sel] }); const [id, v] = h.list[0].K.split('/');
    if (h.list.length === 1 && docs.has(id) && (id !== S().board || v !== ver())) open(id, v); sel = new Set(h.sel.filter((x) => M.find(B(), x))); settle(); draw();
  }
  const undo = () => flip(past, future), redo = () => flip(future, past);

  // ---------- saving: this browser at once, his account a moment later when the page is on claude.ai
  const saved = q('[data-saved]'), wait = new Set(); let t1, t2, db = null, assets = null, dbReady = false;
  const say = (s) => { if (/full/.test(s) && saved.textContent !== s) toast(s); saved.textContent = s; };
  function dirty(id) { wait.add(id); clearTimeout(t1); t1 = setTimeout(flushLocal, 250); }
  const later = new Set();
  function flushLocal() {
    let ok = true; wait.forEach((id) => { const d = docs.get(id); ok = (d ? ls.set(LS + id, d) : true) && ok; later.add(id); }); wait.clear();
    if (db && dbReady) { say('Saving'); clearTimeout(t2); t2 = setTimeout(flushDb, 1200); } else say(ok ? 'Saved in this browser' : 'This browser is full: press Send to keep your work');
  }
  const at0 = new Map([...docs.values()].map((d) => [d.id, d.t])); // what this browser had when the page opened
  let busy = false;
  async function flushDb() {
    if (busy || !db || !dbReady) return; busy = true; const ids = [...later]; later.clear(); let ok = true;
    for (const id of ids) { try { const d = docs.get(id); await db.doc('boards/' + id).set(d ? { id, t: d.t, json: JSON.stringify(d) } : { id, t: gone.get(id) || Date.now(), del: true }); } catch (e) { ok = false; later.add(id); } }
    busy = false; say(ok ? 'All changes saved' : 'Saved in this browser only'); if (later.size) { clearTimeout(t2); t2 = setTimeout(flushDb, ok ? 600 : 15000); }
  }
  // a board changed somewhere else while this page is open, by Claude after a comment or on another device: it appears here, and one press puts the old one back
  function incoming(snap) {
    if (drag || editing || document.querySelector('#stage [contenteditable]')) { clearTimeout(t3); t3 = setTimeout(() => incoming(snap), 500); return; }
    snap.docs.forEach((s) => {
      const r = s.data(), pend = s.metadata && (s.metadata.hasPendingWrites || s.metadata.fromCache); if (!r || !r.id || pend) return; const mine = docs.get(r.id), t = Math.max(mine ? mine.t || 0 : 0, gone.get(r.id) || 0); if (!(r.t > t)) return;
      if (wait.has(r.id) || later.has(r.id) || r.del && r.id === S().board) return; let d; try { d = r.del ? r : JSON.parse(r.json); } catch (e) { return; }
      const was = mine && clone(mine); adopt(d); fresh(r.id); ls.set(LS + r.id, d); if (r.id === S().board) { past.length = future.length = 0; settle(); sel = new Set([...sel].filter((i) => M.find(B(), i))); } lists(); drawNow(); panel(true);
      if (!r.del) toast(`Board ${d.no} was updated`, was ? 'Undo' : '', () => { docs.set(r.id, { ...was, t: Date.now() }); fresh(r.id); dirty(r.id); lists(); drawNow(); panel(true); });
    });
  }
  let t3; const fresh = (id) => [...cache.keys()].filter((k) => k.startsWith(id + '/')).forEach((k) => cache.delete(k));
  addEventListener('pagehide', () => { if (wait.size) flushLocal(); }); document.addEventListener('visibilitychange', () => { if (document.hidden && wait.size) flushLocal(); });
  async function connect() {
    if (!window.claude || !window.claude.use) return;
    window.claude.use('assets').then((a) => { assets = a; if (a) syncPics(); }).catch(() => {});
    try {
      db = await window.claude.use('db'); if (!db) return;
      const snap = await db.collection('boards').get(); if (snap.metadata && snap.metadata.fromCache) throw new Error('cached');
      let hit = false; const seen = new Set();
      snap.docs.forEach((s) => { const r = s.data(); if (!r || !r.id) return; seen.add(r.id); const mine = docs.get(r.id); if (mine && !r.del && mine.t !== (at0.get(r.id) || 0) && r.t > (at0.get(r.id) || 0) && r.t !== mine.t) { try { const o = JSON.parse(r.json), id = 'x' + M.uid(''); docs.set(id, { ...o, id, no: o.no + ' copy', made: Date.now(), t: Date.now(), base: o.base, v: { D: board(o.id, 'D'), ...o.v } }); dirty(id); later.add(r.id); toast('This board was also changed on another device. That version is kept as a copy.'); } catch (e) {} return; } const t = Math.max(mine ? mine.t : 0, gone.get(r.id) || 0); if (r.t > t) { try { const d = r.del ? r : JSON.parse(r.json); adopt(d); [...cache.keys()].filter((k) => k.startsWith(r.id + '/')).forEach((k) => cache.delete(k)); ls.set(LS + r.id, d); if (r.id === S().board) hit = true; } catch (e) {} } else if (t > r.t) later.add(r.id); });
      docs.forEach((d) => { if (d.t && !seen.has(d.id)) later.add(d.id); });
      const im = await db.collection('images').get(); im.docs.forEach((s) => { const r = s.data(); if (r && r.id && !pics.has(r.id)) pics.set(r.id, { ...r }); }); savePics();
      dbReady = true; if (!docs.has(S().board)) st.set({ board: FIRST }); if (hit) { past.length = future.length = 0; sel.clear(); } lists(); draw(); syncPics(); if (later.size) flushDb(); else say('All changes saved');
      const c = db.collection('boards'); if (c.onSnapshot) c.onSnapshot(incoming, () => {});
    } catch (e) { say('Saved in this browser only'); }
  }

  // ---------- pictures he uploads: kept in this browser, and in his account when it is there
  const pics = new Map((ls.get('rebus:images') || []).map((p) => [p.id, p])), urls = new Map();
  const savePics = () => ls.set('rebus:images', [...pics.values()].map(({ id, name, w, h, asset, t, a }) => ({ id, name, w, h, asset, t, a })));
  const idb = new Promise((ok) => { try { const r = indexedDB.open('rebus-composer', 1); r.onupgradeneeded = () => r.result.createObjectStore('img'); r.onsuccess = () => ok(r.result); r.onerror = () => ok(null); } catch (e) { ok(null); } });
  const idbDo = async (mode, f) => { const d = await idb; if (!d) return null; return new Promise((ok) => { try { const r = f(d.transaction('img', mode).objectStore('img')); r.onsuccess = () => ok(r.result); r.onerror = () => ok(null); } catch (e) { ok(null); } }); };
  const blobs = new Map();
  const picOf = (id) => ART[id] || pics.get(id);
  function url(id) {
    if (ART[id]) return ART[id].src;
    if (urls.has(id)) return urls.get(id); const p = pics.get(id); if (!p) return ''; urls.set(id, '');
    idbDo('readonly', (s) => s.get(id)).then((bl) => { if (bl) { blobs.set(id, bl); urls.set(id, URL.createObjectURL(bl)); } else if (p.asset) urls.set(id, '/_blob/' + p.asset); else { urls.delete(id); return; } redrawPics(); });
    return '';
  }
  const edges = new Map(); // the outline of each image, read once
  url.edge = (id) => {
    if (edges.has(id)) return edges.get(id); const u = url(id); if (!u) return null; edges.set(id, null);
    const i = new Image(); i.onload = () => { try { edges.set(id, window.RX.trace(i, i.naturalWidth || 1000, i.naturalHeight || 1000)); redrawPics(); } catch (e) {} }; i.src = u; return null;
  };
  const readArt = () => Promise.all(Object.keys(ART).map(async (k) => { const i = new Image(); i.src = ART[k].src; try { await i.decode(); edges.set(k, window.RX.trace(i, i.naturalWidth, i.naturalHeight)); } catch (e) {} }));
  const redrawPics = () => { qa('.frame').forEach((f) => { f._m = null; }); draw(); thumbs(); };
  function seeThrough(im, w, h) { // where the picture itself sits when the file has a see through background; null when it is solid
    const k = Math.min(1, 500 / Math.max(w, h)), c = document.createElement('canvas'), W = c.width = Math.max(1, n0(w * k)), H = c.height = Math.max(1, n0(h * k)), x = c.getContext('2d', { willReadFrequently: true }); x.drawImage(im, 0, 0, W, H);
    const D = x.getImageData(0, 0, W, H).data; let x0 = W, y0 = H, x1 = -1, y1 = -1, n = 0; for (let y = 0; y < H; y++) for (let q0 = 0; q0 < W; q0++) { const v = D[(y * W + q0) * 4 + 3]; if (v < 200) n++; if (v > 12) { x0 = Math.min(x0, q0); x1 = Math.max(x1, q0); y0 = Math.min(y0, y); y1 = Math.max(y1, y); } }
    if (n < W * H * 0.01 || x1 < 0) return null; const X = Math.max(0, Math.floor((x0 - 1) / k)), Y = Math.max(0, Math.floor((y0 - 1) / k)); return { x: X, y: Y, w: Math.min(w, Math.ceil((x1 + 2) / k)) - X, h: Math.min(h, Math.ceil((y1 + 2) / k)) - Y };
  }
  async function addFile(file) {
    if (!file || !/^image\//.test(file.type)) return null; let bl = file, w = 0, h = 0, a = false;
    try {
      const im = await loadImg(file); w = im.naturalWidth || 1000; h = im.naturalHeight || 1000; const flat = file.type === 'image/svg+xml' || file.type === 'image/gif', cut = seeThrough(im, w, h); a = !!cut;
      const box = cut && !flat ? cut : { x: 0, y: 0, w, h }, k = Math.min(1, 2400 / Math.max(box.w, box.h)); // empty space round a PNG would make it hard to place, so it goes
      if (!flat && (k < 1 || file.size > 3e6 || box.w < w - 2 || box.h < h - 2)) { const c = document.createElement('canvas'); c.width = n0(box.w * k); c.height = n0(box.h * k); c.getContext('2d').drawImage(im, box.x, box.y, box.w, box.h, 0, 0, c.width, c.height); const o = await new Promise((r) => c.toBlob(r, 'image/webp', 0.92)); if (o) { bl = o; w = c.width; h = c.height; } }
    } catch (e) { toast(`${file.name || 'That file'} could not be read as an image. Try a JPG, PNG, WebP or SVG.`); return null; }
    const id = M.uid('img'); pics.set(id, { id, name: file.name || 'Pasted image', w, h, a, t: Date.now() }); blobs.set(id, bl); urls.set(id, URL.createObjectURL(bl)); savePics(); idbDo('readwrite', (s) => s.put(bl, id)); syncPics(); return id;
  }
  const loadImg = (f) => new Promise((ok, no) => { const u = URL.createObjectURL(f), i = new Image(); i.onload = () => { ok(i); setTimeout(() => URL.revokeObjectURL(u), 2000); }; i.onerror = no; i.src = u; });
  let sending = false;
  async function syncPics() {
    if (!assets || sending) return; sending = true;
    for (const p of pics.values()) { if (p.asset || p.bad) continue; try { const bl = blobs.get(p.id) || await idbDo('readonly', (s) => s.get(p.id)); if (!bl) continue; const a = await assets.upload(bl); p.asset = a.id; savePics(); } catch (e) { p.bad = true; } }
    if (db && dbReady) for (const p of pics.values()) if (p.asset && !p.sent) { try { await db.doc('images/' + p.id).set({ id: p.id, name: p.name, w: p.w, h: p.h, asset: p.asset, t: p.t, a: !!p.a }); p.sent = true; } catch (e) {} }
    sending = false;
  }
  async function fill(files, targets) { // targets first, then empty pictures in reading order, then as new loose pictures
    const ids = []; for (const f of files) { const id = await addFile(f); if (id) ids.push(id); } if (!ids.length) return;
    const b = B(), P = M.pictures(b).map((p) => p.it), t = targets && targets.length ? targets : [], rest = P.filter((p) => !p.img && !t.includes(p.id)).map((p) => p.id), order = [...t, ...(ids.length > t.length ? rest : [])]; let put = 0, extra = 0;
    edit((b) => { ids.forEach((id, n) => { const f = order[n] && M.find(b, order[n]); if (f) { setImg(f.it, id); put++; } else { const p = pics.get(id), w = b.W * 0.22, c = centreOf(b); b.free.push({ k: 'p', id: M.uid('e'), z: top(b), cx: c.x + extra * 24, cy: c.y + extra * 24, w, h: w * p.h / p.w, rot: 0, bg: '#38383d', u: M.uid('u'), img: id, ...(p.a ? { fit: 'contain', clear: true, ...lineOf(b) } : {}) }); extra++; } }); });
    panel(true); toast(extra ? `${put} filled, ${extra} added as loose pictures` : put === 1 ? 'Image placed' : `${put} images placed`, 'Undo', undo);
  }
  const setImg = (it, id) => { // a see through image becomes a cutout, and a cutout stays one: same centre, same area, same border
    const was = isCut(it), p = picOf(id); it.img = id; it.zoom = 1; it.px = 50; it.py = 50; if (p && (was || (p.a || ART[id]) && !it.let)) toCut(it, p, was);
  };
  const lineOf = (b) => { const c = M.pictures(b).map((p) => p.it).find(isCut); return c ? { ew: c.ew, ec: c.ec, es: c.es, sh: c.sh } : {}; }; // a new cutout gets the border the others have
  const toCut = (it, p, same) => { it.fit = 'contain'; it.clear = true; if (!p) return; const k = same ? Math.sqrt(it.w * it.h / (p.w * p.h)) : it.h / p.h; it.w = p.w * k; it.h = p.h * k; };
  const top = (b) => Math.max(0, ...M.all(b).map((i) => i.z || 0)) + 1;

  // ---------- selection
  let sel = new Set(), hover = null, editing = null, guides = [], marq = null, dragging = false;
  const unitOf = (b, id) => { const f = M.find(b, id); if (!f) return []; const g = f.it.gid; return M.all(b).filter((i) => (g ? i.gid === g : i.u === f.it.u && !i.gid)).map((i) => i.id); };
  function select(ids, { add = false, tab = true } = {}) {
    if (editing) endText(); if (!add) sel = new Set(ids); else { const has = ids.every((i) => sel.has(i)); ids.forEach((i) => (has ? sel.delete(i) : sel.add(i))); }
    settle(); if (tab && sel.size) { const ks = picked(); const cur = curTab(); if (ks.every(isPic) && cur !== 'Pics' && cur !== 'Colour' && cur !== 'Layout') goTab('Pics'); else if (ks.length && !ks.some(isPic) && ks.some(isText) && cur === 'Pics') goTab('Type'); else if (ks.length && ks.every(isPic) && cur === 'Type') goTab('Pics'); else if (!lastSel) goTab(ks.some(isText) ? 'Type' : ks.every(isPic) ? 'Pics' : cur); }
    lastSel = sel.size; panel(); overlay(); layers(); tray();
  }
  let lastSel = 0;
  const picked = (b = B()) => M.all(b).filter((i) => sel.has(i.id));
  const curTab = () => q('#mainTabs [aria-selected=true]').id.slice(3), goTab = (t) => { const b = q('#tab' + t); if (b.getAttribute('aria-selected') !== 'true') b.click(); };

  // ---------- stage
  const stage = q('#stage'), world = q('#world'), ov = q('#ov'), view = { x: 0, y: 0, z: 1 }; let frames = [];
  function layoutFrames() {
    const dev = S().dev, id = S().board, vs = dev === 'D' ? ['D'] : ['A', 'B', 'C'].map((t) => dev + t), key = id + vs.join();
    if (world.dataset.k !== key) { world.dataset.k = key; world.innerHTML = ''; frames = vs.map((v) => { const f = el('div', 'frame'); f.dataset.v = v; f.append(el('div', 'cols')); world.append(f); return f; }); }
    let x = 0; frames.forEach((f) => { const b = board(id, f.dataset.v); f._x = x; x += b.W + (dev === 'T' ? 90 : 70); f.classList.toggle('on', f.dataset.v === ver()); });
  }
  const frameNow = () => frames.find((f) => f.dataset.v === ver()) || frames[0];
  function patch(f, b, on) {
    f.style.cssText = `left:${f._x}px;width:${b.W}px;height:${b.H}px;background:${b.bg}`;
    const L = E.layout(b), m = f._m || (f._m = new Map(), qa('[data-i]', f).forEach((n) => n.remove()), f._m), seen = new Set();
    L.forEach((n, k) => {
      const id = n.it.id; seen.add(id); let e = m.get(id); if (!e) { e = el('div'); e.dataset.i = id; f.append(e); m.set(id, e); }
      const css = `position:absolute;box-sizing:border-box;z-index:${k + 1};${E.place(n)}${E.boxCss(n)}${E.clip(n)}`; if (e._c !== css) { e.style.cssText = css; e._c = css; }
      const h = E.inner(n, url); if (e._h !== h) {
        if (on && editing && editing.id === id && e._h != null) { const a = q('[contenteditable]', e), t = el('div', '', h), s = t.firstChild; if (a && s) { a.parentNode.style.cssText = s.style.cssText; a.style.cssText = s.firstChild.style.cssText; if (a.textContent !== n.it.s && !editing.typing) a.textContent = n.it.s; } } else e.innerHTML = h;
        e._h = h;
      }
    });
    m.forEach((e, id) => { if (!seen.has(id)) { e.remove(); m.delete(id); } });
    const c = q('.cols', f); if (c._w !== b.W) { c._w = b.W; const g = M.cols(b.W); c.innerHTML = g.at.map((x) => `<i style="left:${x}px;width:${g.w}px"></i>`).join(''); }
  }
  let raf = 0;
  function draw() { if (raf) return; raf = requestAnimationFrame(() => { raf = 0; drawNow(); }); }
  function drawNow() {
    const id = S().board; layoutFrames(); frames.forEach((f) => { const v = f.dataset.v; patch(f, board(id, v), v === ver()); });
    sel.forEach((i) => { if (!M.find(B(), i)) sel.delete(i); });
    q('#undo').disabled = !past.length; q('#redo').disabled = !future.length; overlay(); panel(); if (!dragging) { layers(); tray(); clearTimeout(draw.t); draw.t = setTimeout(thumbNow, 350); }
  }
  function applyView() { world.style.transform = `translate(${view.x}px,${view.y}px) scale(${view.z})`; q('#zoomPct').textContent = n0(view.z * 100) + '%'; overlay(); }
  const total = () => { const f = frames[frames.length - 1], b = board(S().board, f.dataset.v); return { w: f._x + b.W, h: Math.max(...frames.map((x) => board(S().board, x.dataset.v).H)) }; };
  function fit(how = 'width') {
    layoutFrames(); const r = stage.getBoundingClientRect(), pad = r.width < 700 ? 16 : 40, topPad = 40, t = total(); let z = (r.width - pad * 2) / t.w; if (how === 'all') z = Math.min(z, (r.height - topPad - pad) / t.h); if (how === 'one') z = 1; z = clamp(z, 0.03, how === 'width' ? 1.5 : 4);
    view.z = z; view.x = Math.max(pad, (r.width - t.w * z) / 2); if (how === 'one') view.x = Math.min(pad, (r.width - t.w) / 2); view.y = how === 'all' ? Math.max(topPad, (r.height - t.h * z) / 2) : topPad; fitted = how; applyView();
  }
  let fitted = 'width';
  function zoomAt(k, cx, cy) { const r = stage.getBoundingClientRect(); cx = cx ?? r.width / 2; cy = cy ?? r.height / 2; const z = clamp(view.z * k, 0.03, 8), f = z / view.z; view.x = cx - (cx - view.x) * f; view.y = cy - (cy - view.y) * f; view.z = z; fitted = null; applyView(); }
  function pan(dx, dy) { const r = stage.getBoundingClientRect(), t = total(), m = 80; view.x = clamp(view.x + dx, m - t.w * view.z, r.width - m); view.y = clamp(view.y + dy, m - t.h * view.z, r.height - m); fitted = fitted === 'width' && !dx ? 'width' : null; applyView(); }
  const toB = (e, f = frameNow()) => { const r = stage.getBoundingClientRect(); return { x: (e.clientX - r.left - view.x) / view.z - f._x, y: (e.clientY - r.top - view.y) / view.z }; };
  const toS = (x, y) => [view.x + (x + frameNow()._x) * view.z, view.y + y * view.z];
  const centreOf = (b) => { const r = stage.getBoundingClientRect(), f = frameNow(); return { x: clamp((r.width / 2 - view.x) / view.z - f._x, b.W * 0.15, b.W * 0.85), y: clamp((r.height / 2 - view.y) / view.z, 40, b.H - 40) }; };
  new ResizeObserver(() => { if (fitted) { const y = view.y, f = fitted; fit(f); if (f === 'width' && y < 40) { view.y = y; applyView(); } } else overlay(); }).observe(stage);

  function hit(p, deep) {
    const L = E.layout(B()), tol = 5 / view.z;
    for (let k = L.length - 1; k >= 0; k--) { const n = L[k]; if (!deep && (n.it.dec || n.it.lock)) continue; const t = -n.rot * Math.PI / 180, dx = p.x - n.cx, dy = p.y - n.cy, x = dx * Math.cos(t) - dy * Math.sin(t), y = dx * Math.sin(t) + dy * Math.cos(t); if (Math.abs(x) <= n.w / 2 + tol && Math.abs(y) <= n.h / 2 + tol) return n.it.id; } return null;
  }

  // ---------- handles and outlines, drawn over the board at screen size
  function boxEl(bx, cls) { const [x, y] = toS(bx.cx, bx.cy), w = bx.w * view.z, h = bx.h * view.z, e = el('div', 'box ' + (cls || '')); e.style.cssText = `left:${x - w / 2}px;top:${y - h / 2}px;width:${w}px;height:${h}px;transform:rotate(${bx.r}deg)`; e._w = w; e._h = h; return e; }
  function overlay() {
    if (!frames.length) return; pins(); ov.textContent = ''; const b = B();
    if (S().dev !== 'D') frames.forEach((f) => { const l = el('button', 'flabel' + (f.dataset.v === ver() ? ' on' : ''), `${f.dataset.v[1]}: ${esc(M.TAKES[S().dev][f.dataset.v[1]])}`); l.style.left = view.x + f._x * view.z - 8 + 'px'; l.style.top = view.y - 6 + 'px'; l.onpointerdown = (e) => { e.stopPropagation(); take(f.dataset.v[1]); }; ov.append(l); });
    guides.forEach((g) => { const e = el('div', 'guide'), [x, y] = toS(g.x ?? 0, g.y ?? 0); e.style.cssText = g.x != null ? `left:${x}px;top:0;bottom:0;width:1px` : `top:${y}px;left:0;right:0;height:1px`; ov.append(e); });
    if (marq) { const e = el('div', 'marq'); e.style.cssText = `left:${Math.min(marq.x0, marq.x1)}px;top:${Math.min(marq.y0, marq.y1)}px;width:${Math.abs(marq.x1 - marq.x0)}px;height:${Math.abs(marq.y1 - marq.y0)}px`; ov.append(e); }
    if (hover && !dragging && !sel.has(hover)) { const h = M.box(b, unitOf(b, hover)); if (h) ov.append(boxEl(h, 'hov')); }
    const fl = q('#float'), bx = sel.size && M.box(b, sel); if (!bx) { fl.hidden = true; return; }
    if (sel.size > 1 && sel.size < 40 && bx.r === 0) { const us = new Map(); picked(b).forEach((i) => us.set(i.u, [...(us.get(i.u) || []), i.id])); if (us.size > 1) us.forEach((ids) => { const x = M.box(b, ids); if (x) ov.append(boxEl(x, 'each')); }); }
    const e = boxEl(bx, ''); ov.append(e);
    if (!editing) {
      const small = e._w < 34, low = e._h < 34;
      [['nw', 0, 0], ['ne', 1, 0], ['se', 1, 1], ['sw', 0, 1], ...(low ? [] : [['e', 1, 0.5], ['w', 0, 0.5]]), ...(small ? [] : [['n', 0.5, 0], ['s', 0.5, 1]])].forEach(([h, x, y]) => { const d = el('div', 'hd'); d.dataset.h = h; d.style.left = x * 100 + '%'; d.style.top = y * 100 + '%'; const a = ((bx.r + { n: 90, s: 90, e: 0, w: 0, nw: 45, se: 45, ne: 135, sw: 135 }[h]) % 180 + 180) % 180; d.style.cursor = a < 22 || a > 158 ? 'ew-resize' : a < 68 ? 'nwse-resize' : a < 112 ? 'ns-resize' : 'nesw-resize'; e.append(d); });
      const r = el('div', 'hd'); r.dataset.h = 'rot'; r.style.cssText = 'left:50%;top:-26px;cursor:grab'; r.title = 'Rotate'; e.append(r);
      if (dragging) e.append(el('div', 'dim', dragging === 'rot' ? n1(picked(b).length ? bx.r || (picked(b)[0].rot || 0) : 0) + '°' : `${n0(bx.w)} × ${n0(bx.h)}`));
    }
    // the few actions that belong beside the piece
    if (dragging || editing) { fl.hidden = true; return; }
    const back = M.canPutBack(b, sel), key = String(back);
    if (fl.dataset.k !== key) {
      fl.dataset.k = key; fl.textContent = ''; const add = (t, icon, fn, wide) => { const x = el('button', wide ? 'tb' : 'ib', ic(icon) + (wide ? esc(t) : '')); x.title = t; x.setAttribute('aria-label', t); x.onclick = fn; fl.append(x); };
      if (back) add('Put back in its line', 'back', act.back, true);
    }
    if (!back) { fl.hidden = true; return; } fl.hidden = false; const c = [bx.at(-1, -1), bx.at(1, -1), bx.at(1, 1), bx.at(-1, 1)].map((p) => toS(...p)), x0 = Math.min(...c.map((p) => p[0])), x1 = Math.max(...c.map((p) => p[0])), y1 = Math.max(...c.map((p) => p[1])), y0 = Math.min(...c.map((p) => p[1])), R = stage.getBoundingClientRect(), w = fl.offsetWidth;
    let y = y1 + 16; if (y + 44 > R.height) y = y0 - 84; fl.style.left = clamp((x0 + x1) / 2 - w / 2, 8, Math.max(8, R.width - w - 8)) + 'px'; fl.style.top = clamp(y, 8, R.height - 46) + 'px';
  }

  // ---------- pointer: select, move, scale, stretch, rotate, marquee, pan, pinch
  const pts = new Map(); let space = false, pinch = null;
  stage.addEventListener('pointerdown', (e) => {
    if (e.target.closest('#float') || e.target.closest('[contenteditable]')) return; closeMenu(); pts.set(e.pointerId, e); if (pts.size === 2) { const [a, c] = [...pts.values()]; pinch = { d: Math.hypot(a.clientX - c.clientX, a.clientY - c.clientY), x: (a.clientX + c.clientX) / 2, y: (a.clientY + c.clientY) / 2 }; drag = null; marq = null; return; }
    if (e.button === 2) return; e.preventDefault(); stage.focus({ preventScroll: true }); if (editing) endText();
    const h = e.target.closest('.hd'), f = frames.find((x) => { const p = toB(e, x), b = board(S().board, x.dataset.v); return p.x >= 0 && p.x <= b.W && p.y >= 0 && p.y <= b.H; });
    try { stage.setPointerCapture(e.pointerId); } catch (er) {}
    if (space || e.button === 1) { drag = { k: 'pan', x: e.clientX, y: e.clientY }; return; }
    if (h) { startHandle(h.dataset.h, e); return; }
    if (f && f.dataset.v !== ver()) { take(f.dataset.v[1]); return; }
    const p = toB(e), id = hit(p, e.ctrlKey || e.metaKey);
    if (!id) { if (e.pointerType === 'touch') { drag = { k: 'pan', x: e.clientX, y: e.clientY, tap: true }; return; } const r = stage.getBoundingClientRect(); marq = { x0: e.clientX - r.left, y0: e.clientY - r.top, x1: e.clientX - r.left, y1: e.clientY - r.top, base: e.shiftKey ? new Set(sel) : new Set() }; drag = { k: 'marq' }; if (!e.shiftKey && sel.size) { sel = new Set(); lastSel = 0; panel(); layers(); } overlay(); return; }
    const deep = e.ctrlKey || e.metaKey, ids = deep ? [id] : unitOf(B(), id), was = ids.every((i) => sel.has(i)); let clickSel = null;
    if (e.shiftKey) select(ids, { add: true }); else if (!was) select(ids); else if (sel.size > ids.length) clickSel = ids;
    if (!M.find(B(), id) || !sel.size) return; if (picked().some((i) => i.lock)) return;
    drag = { k: 'move', p, sx: e.clientX, sy: e.clientY, on: false, alt: e.altKey, clickSel, box: null };
  });
  let drag = null, edgeT = 0;
  function startHandle(h, e) {
    settle(); const b = B(), bx = M.box(b, sel), c = [bx.cx, bx.cy];
    if (h === 'rot') { const p = toB(e); drag = { k: 'rot', c, a0: Math.atan2(p.y - c[1], p.x - c[0]), r0: bx.r || 0, key: 'rot' + Date.now() }; dragging = 'rot'; return; }
    const hx = /e/.test(h) ? 1 : /w/.test(h) ? -1 : 0, hy = /s/.test(h) ? 1 : /n/.test(h) ? -1 : 0, p = toB(e), at = bx.at(hx, hy);
    drag = { k: 'size', hx, hy, bx, off: [p.x - at[0], p.y - at[1]], key: 'size' + Date.now(), others: snapSet(b) }; dragging = 'size';
  }
  function snapSet(b) { // columns, the middle, and the edges of everything not moving
    const g = M.cols(b.W), xs = [b.W / 2, b.W - g.m, ...g.at], ys = []; E.layout(b).forEach((n) => { if (sel.has(n.it.id) || n.it.dec || n.rot % 90) return; const f = M.flat(n); xs.push(f.x, f.r); ys.push(f.y, f.b); }); return { xs, ys };
  }
  const near = (v, list, tol) => { let best = null; list.forEach((x) => { const d = x - v; if (Math.abs(d) <= tol && (!best || Math.abs(d) < Math.abs(best.d))) best = { d, at: x }; }); return best; };
  stage.addEventListener('pointermove', (e) => {
    if (pts.has(e.pointerId)) pts.set(e.pointerId, e);
    if (pinch && pts.size === 2) { const [a, c] = [...pts.values()], d = Math.hypot(a.clientX - c.clientX, a.clientY - c.clientY), x = (a.clientX + c.clientX) / 2, y = (a.clientY + c.clientY) / 2, r = stage.getBoundingClientRect(); zoomAt(d / pinch.d, x - r.left, y - r.top); pan(x - pinch.x, y - pinch.y); pinch = { d, x, y }; return; }
    if (!drag) { if (e.pointerType === 'mouse' && !e.buttons) { const h = e.target.closest && e.target.closest('.hd,#float') ? null : hit(toB(e), e.ctrlKey || e.metaKey); if (h !== hover) { hover = h; overlay(); } } return; }
    if (drag.k === 'pan') { pan(e.clientX - drag.x, e.clientY - drag.y); drag.x = e.clientX; drag.y = e.clientY; drag.moved = true; return; }
    if (drag.k === 'marq') {
      const r = stage.getBoundingClientRect(); marq.x1 = e.clientX - r.left; marq.y1 = e.clientY - r.top; const b = B(), f = frameNow(), X = [marq.x0, marq.x1].sort((a, c) => a - c).map((v) => (v - view.x) / view.z - f._x), Y = [marq.y0, marq.y1].sort((a, c) => a - c).map((v) => (v - view.y) / view.z), s = new Set(marq.base);
      E.layout(b).forEach((n) => { if (n.it.dec || n.it.lock) return; const g = M.flat(n); if (g.x < X[1] && g.r > X[0] && g.y < Y[1] && g.b > Y[0]) unitOf(b, n.it.id).forEach((i) => s.add(i)); }); sel = s; overlay(); return;
    }
    const p = toB(e), tol = 7 / view.z, free = !S().snap || e.ctrlKey || e.metaKey;
    if (drag.k === 'move') {
      if (!drag.on) { if (Math.hypot(e.clientX - drag.sx, e.clientY - drag.sy) < 4) return; drag.on = true; settle(); dragging = 'move'; drag.key = 'move' + Date.now(); if (drag.alt) { act.dup(true); settle(); drag.key2 = true; } drag.box = M.box(B(), sel); drag.sn = snapSet(B()); hover = null; }
      let dx = p.x - drag.p.x, dy = p.y - drag.p.y; if (e.shiftKey) { if (Math.abs(dx) > Math.abs(dy)) dy = 0; else dx = 0; } guides = [];
      if (!free && drag.box.r === 0) { const bx = drag.box, g12 = new Set(M.cols(B().W).at), L = bx.cx - bx.w / 2, T = bx.cy - bx.h / 2; const sx = [L, L + bx.w, L + bx.w / 2].map((v) => near(v + dx, drag.sn.xs, tol)).filter(Boolean).sort((a, c) => (Math.abs(a.d) - (g12.has(a.at) ? tol / 2 : 0)) - (Math.abs(c.d) - (g12.has(c.at) ? tol / 2 : 0)))[0], sy = [T + bx.h, T].map((v) => near(v + dy, drag.sn.ys, tol)).filter(Boolean).sort((a, c) => Math.abs(a.d) - Math.abs(c.d))[0]; if (sx && dx) { dx += sx.d; guides.push({ x: sx.at }); } if (sy && dy) { dy += sy.d; guides.push({ y: sy.at }); } }
      seqT = Date.now(); edit((b) => { M.loosen(b, sel); M.move(b, sel, dx, dy); if (!picked(b).every(isPic)) { delete b.place; delete b.down; } }, drag.key); return;
    }
    if (drag.k === 'rot') { let d = (Math.atan2(p.y - drag.c[1], p.x - drag.c[0]) - drag.a0) * 180 / Math.PI, t = drag.r0 + d; if (e.shiftKey) t = Math.round(t / 15) * 15; else { const z = Math.round(t / 90) * 90; if (Math.abs(t - z) < 2.5) t = z; } seqT = Date.now(); edit((b) => M.rotate(b, sel, t - drag.r0, ...drag.c), drag.key); return; }
    if (drag.k === 'size') {
      const { bx, hx, hy } = drag; let x = p.x - drag.off[0], y = p.y - drag.off[1]; guides = [];
      if (!free && bx.r === 0) { const sx = hx && near(x, drag.others.xs, tol), sy = hy && !hx && near(y, drag.others.ys, tol); if (sx) { x += sx.d; guides.push({ x: sx.at }); if (hy) { const a0 = bx.at(-hx, -hy), h0 = bx.at(hx, hy); y = a0[1] + (h0[1] - a0[1]) * (x - a0[0]) / (h0[0] - a0[0]); } } if (sy) { y += sy.d; guides.push({ y: sy.at }); } }
      const an = e.altKey ? [bx.cx, bx.cy] : bx.at(-hx, -hy), h0 = bx.at(hx, hy), c = Math.cos(bx.r * Math.PI / 180), s = Math.sin(bx.r * Math.PI / 180), loc = (q0) => { const a = q0[0] - an[0], d = q0[1] - an[1]; return [a * c + d * s, -a * s + d * c]; }, v0 = loc(h0), v = loc([x, y]);
      let fx = hx ? v[0] / v0[0] : 1, fy = hy ? v[1] / v0[1] : 1, uniform = false; if (hx && hy) { const only = picked().every((i) => !isText(i)); if (!(only && e.shiftKey)) { fx = fy = (v[0] * v0[0] + v[1] * v0[1]) / (v0[0] ** 2 + v0[1] ** 2); uniform = true; } } fx = Math.max(0.03, fx); fy = Math.max(0.03, fy);
      seqT = Date.now(); edit((b) => M.transform(b, sel, { fx, fy, ax: an[0], ay: an[1], r: bx.r, uniform }), drag.key);
    }
  });
  const endDrag = (e) => {
    pts.delete(e.pointerId); if (pts.size < 2) pinch = null; const d = drag; drag = null; guides = []; dragging = false;
    if (marq) { marq = null; const s = [...sel]; sel = new Set(); if (s.length) select(s); else { lastSel = 0; panel(true); layers(); overlay(); } } if (d && d.k === 'pan' && d.tap && !d.moved) select([]); if (d && d.k === 'move' && !d.on && d.clickSel) select(d.clickSel); settle(); if (d && d.k !== 'pan') draw();
  };
  stage.addEventListener('pointerup', endDrag); stage.addEventListener('pointercancel', endDrag); stage.addEventListener('pointerleave', () => { if (!drag && hover) { hover = null; overlay(); } });
  stage.addEventListener('wheel', (e) => { e.preventDefault(); if (editing) return; const r = stage.getBoundingClientRect(), k = e.deltaMode ? 18 : 1; if (e.ctrlKey || e.metaKey) zoomAt(Math.exp(-e.deltaY * k * 0.004), e.clientX - r.left, e.clientY - r.top); else pan(-(e.shiftKey ? e.deltaY : e.deltaX) * k, -(e.shiftKey ? 0 : e.deltaY) * k); }, { passive: false });
  stage.addEventListener('dblclick', (e) => {
    if (e.target.closest('#float,.hd,.flabel')) return; const id = hit(toB(e), e.ctrlKey || e.metaKey); if (!id) return; const b = B(), f = M.find(b, id), unit = M.all(b).filter((i) => i.u === f.it.u).map((i) => i.id);
    if (f.it.gid && sel.size > unit.length) { select(unit); return; } if (isText(f.it)) { startText(id, e); return; } if (isPic(f.it)) { if (unit.length > 1 && sel.size > 1) { select([id]); goTab('Pics'); return; } select([id]); pickFile([id]); }
  });

  // ---------- typing on the board
  function startText(id, e) {
    endText(); const f = M.find(B(), id); if (!f || !isText(f.it)) return; sel = new Set([id]); hover = null; const n = frameNow()._m.get(id), s = n && q('span>span', n); if (!s) return; settle(); goTab('Type');
    editing = { id, upper: f.it.s === f.it.s.toUpperCase() && /\p{L}/u.test(f.it.s), key: 'text' + Date.now() }; s.setAttribute('contenteditable', 'plaintext-only'); if (s.contentEditable !== 'plaintext-only') s.contentEditable = 'true'; s.spellcheck = false; s.focus({ preventScroll: true });
    const g = getSelection(); if (e && document.caretRangeFromPoint) { const r = document.caretRangeFromPoint(e.clientX, e.clientY); if (r && s.contains(r.startContainer)) { g.removeAllRanges(); g.addRange(r); } } else g.selectAllChildren(s);
    s.oninput = () => { let t = s.textContent.replace(/[\n\u00a0]/g, ' '); if (editing.upper && t !== t.toUpperCase()) t = t.toUpperCase(); if (t !== s.textContent) { const o = Math.min(caret(s), t.length); s.textContent = t; setCaret(s, o); } editing.typing = true; seqT = Date.now(); edit((b) => { const x = M.find(b, id); if (x) x.it.s = t; }, editing.key); drawNow(); if (editing) editing.typing = false; };
    s.onkeydown = (k) => {
      k.stopPropagation(); if (k.key === 'Escape') { k.preventDefault(); endText(); return; } const f = M.find(B(), id); if (!f) return;
      if ((k.ctrlKey || k.metaKey) && k.key.toLowerCase() === 'z') { k.preventDefault(); k.shiftKey ? redo() : undo(); return; }
      if (k.key === 'Enter') { k.preventDefault(); if (!f.row) { endText(); return; } const at = M.cells(f.row, f.it.u).findIndex((c) => c.src === f.it) + caret(s); endText(true); let nr; edit((b) => { const x = M.find(b, id); nr = M.splitLine(b, x.row, x.it.u, at); }); drawNow(); if (nr) { const t = nr.items.find(isText); if (t) { startText(t.id); setCaret(q('[contenteditable]'), 0); } } return; }
      if (k.key === 'Backspace' && f.row && caret(s) === 0 && getSelection().isCollapsed && f.row.items[0].id === id) { k.preventDefault(); endText(true); edit((b) => M.joinLine(b, M.find(b, id).row)); }
    };
    s.onblur = () => { if (editing && editing.id === id) endText(); }; overlay(); panel(true);
  }
  const caret = (s) => { const g = getSelection(); if (!g.rangeCount) return 0; const r = g.getRangeAt(0).cloneRange(); r.setStart(s, 0); r.setEnd(g.getRangeAt(0).startContainer, g.getRangeAt(0).startOffset); return r.toString().length; };
  const setCaret = (s, n) => { if (!s) return; const g = getSelection(), t = s.firstChild; if (!t) return; g.collapse(t, Math.min(n, t.length)); };
  function endText(quiet) {
    if (!editing) return; const { id } = editing; editing = null; const f = frameNow(), n = f && f._m && f._m.get(id); if (n) { n._h = null; const s = q('[contenteditable]', n); if (s) { s.onblur = null; s.blur(); } f._m.delete(id); n.remove(); }
    const x = M.find(B(), id); if (x && isText(x.it) && !x.it.s.trim()) { edit((b) => remove(b, new Set([id]))); sel.delete(id); } settle(); if (!quiet) { if (x) sel = new Set(unitOf(B(), id)); draw(); panel(true); }
  }

  // ---------- actions
  function remove(b, ids) {
    b.rows.slice().forEach((r) => {
      const whole = M.wholeRow(r, ids), n = r.items.length;
      r.items.slice().forEach((i) => { if (!ids.has(i.id) || !r.items.includes(i)) return; if (isPic(i) && i.let && !whole && r.items.some((x) => x.u === i.u && !ids.has(x.id))) { if (M.picToLetter(r, i.u, i.id)) return; } r.items.splice(r.items.indexOf(i), 1); });
      if (r.items.length || !n) return; const y = r.y, p = M.pitch(b); b.rows.splice(b.rows.indexOf(r), 1); if (!r.loose && whole && p && !r.rot && !b.rows.some((x) => !x.loose && Math.abs(x.y - y) < p * 0.4) && b.rows.some((x) => x.y > y)) M.shiftBelow(b, y + 1, -p);
    });
    b.free = b.free.filter((i) => !ids.has(i.id));
  }
  const order = (up, all) => edit((b) => { const s = M.all(b).sort((p, c) => (p.z || 0) - (c.z || 0)), mine = s.filter((i) => sel.has(i.id)); let rest = s.filter((i) => !sel.has(i.id)); let at; if (all) at = up ? rest.length : 0; else { const n = s.indexOf(up ? mine[mine.length - 1] : mine[0]), k = s.filter((i, x) => x < n && !sel.has(i.id)).length; at = clamp(k + (up ? 1 : -1), 0, rest.length); } rest.splice(at, 0, ...mine); rest.forEach((i, n) => { i.z = n + 1; }); });
  const act = {
    back: () => { edit((b) => M.putBack(b, sel)); }, into: () => { edit((b) => M.intoLine(b, sel)); panel(true); },
    del: () => { if (!sel.size) return; edit((b) => remove(b, sel)); sel = new Set(); lastSel = 0; panel(true); },
    dup: (still) => {
      const made = []; edit((b) => {
        const us = new Map(), gs = new Map(), cp = (i) => { const c = clone(i); c.id = M.uid('e'); if (!us.has(i.u)) us.set(i.u, M.uid('u')); c.u = us.get(i.u); if (i.gid) { if (!gs.has(i.gid)) gs.set(i.gid, M.uid('g')); c.gid = gs.get(i.gid); } made.push(c.id); return c; }, d = still === true ? 0 : 24;
        b.rows.slice().forEach((r) => { const its = r.items.filter((i) => sel.has(i.id)); if (!its.length) return; const at = M.placed(b, its[0].id), cap0 = M.capOf(r), nr = { ...clone({ ...r, items: [] }), id: M.uid('r'), items: its.map(cp) }; if (!M.wholeRow(r, sel)) { nr.al = 'l'; nr.loose = r.loose || { row: r.id, i: r.items.indexOf(its[its.length - 1]) + 1, lift: 0 }; } else if (!r.loose) nr.loose = { row: r.id, i: r.items.length, lift: 0 }; delete nr.home; b.rows.push(nr); const l = (cap0 - M.capOf(nr)) / 2; if (l) nr.items.forEach((i) => { if (!isText(i)) i.oy = (i.oy || 0) + l; }); const now = M.placed(b, nr.items[0].id); nr.x += at.cx - now.cx + d; nr.y += at.cy - now.cy + d; });
        b.free.slice().forEach((i) => { if (sel.has(i.id)) { const c = cp(i); c.cx += d; c.cy += d; b.free.push(c); } });
      }); sel = new Set(made); drawNow(); panel(true);
    },
    group: () => { const g = M.uid('g'); edit((b) => picked(b).forEach((i) => { i.gid = g; })); panel(true); }, ungroup: () => { edit((b) => picked(b).forEach((i) => { delete i.gid; })); panel(true); },
    lock: () => { const on = !picked().every((i) => i.lock); edit((b) => picked(b).forEach((i) => { if (on) i.lock = 1; else delete i.lock; })); panel(true); },
    hide: () => { edit((b) => picked(b).forEach((i) => { i.off = 1; })); sel = new Set(); panel(true); },
    like: () => { const b = B(), p = picked(b)[0]; if (!p) return; select(M.all(b).filter((i) => i.k === p.k && !i.dec && !i.lock && !i.off && !!i.lab === !!p.lab && (isText(p) ? i.f === p.f && Math.abs(i.fs * i.sy - p.fs * p.sy) < 2 : !!i.let === !!p.let)).map((i) => i.id)); },
    line: () => { const b = B(), rs = b.rows.filter((r) => r.items.some((i) => sel.has(i.id))); select(rs.flatMap((r) => r.items.map((i) => i.id))); },
    all: () => select(M.all(B()).filter((i) => !i.dec && !i.lock && !i.off).map((i) => i.id)),
    frame: (how) => edit((b) => { // the selection, as one block, to an edge of the frame at the margin set beside it
      M.loosen(b, sel); delete b.place; delete b.down; const v = bounds(b, [...sel]), m = edgeM(b), d = { l: [m - v.x, 0], c: [b.W / 2 - (v.x + v.r) / 2, 0], r: [b.W - m - v.r, 0], t: [0, m - v.y], m: [0, b.H / 2 - (v.y + v.b) / 2], b: [0, b.H - m - v.b] }[how]; M.move(b, sel, ...d);
    }),
    align: (how) => edit((b) => {
      const us = unitsIn(b), F = M.cols(b.W).m, bx = us.map((u) => ({ u, ...bounds(b, u) })), one = us.length === 1; M.loosen(b, how[0] === 'd' || !one ? sel : sel); delete b.place; delete b.down;
      const T = one ? { x: F, r: b.W - F, y: F, b: b.H - F } : { x: Math.min(...bx.map((v) => v.x)), r: Math.max(...bx.map((v) => v.r)), y: Math.min(...bx.map((v) => v.y)), b: Math.max(...bx.map((v) => v.b)) };
      if (how === 'dh' || how === 'dv') { const a = how === 'dh' ? ['x', 'r'] : ['y', 'b'], s = [...bx].sort((p, c) => p[a[0]] - c[a[0]]), room = s[s.length - 1][a[1]] - s[0][a[0]] - s.reduce((t, v) => t + v[a[1]] - v[a[0]], 0); let at = s[0][a[0]]; s.forEach((v) => { const d = at - v[a[0]]; mv(b, v.u, how === 'dh' ? d : 0, how === 'dv' ? d : 0); at += v[a[1]] - v[a[0]] + room / (s.length - 1); }); return; }
      bx.forEach((v) => { const d = { al: [T.x - v.x, 0], ac: [(T.x + T.r) / 2 - (v.x + v.r) / 2, 0], ar: [T.r - v.r, 0], at: [0, T.y - v.y], am: [0, (T.y + T.b) / 2 - (v.y + v.b) / 2], ab: [0, T.b - v.b] }[how]; mv(b, v.u, ...d); });
    }),
    split: () => { const f = first(); if (!f || !f.row) return; const cs = M.cells(f.row, f.it.u), sp = cs.map((c, i) => (c.ch === ' ' || c.ch === '-' ? i : -1)).filter((i) => i > 0).sort((p, c) => Math.abs(p - cs.length / 2) - Math.abs(c - cs.length / 2))[0] ?? Math.floor(cs.length / 2); edit((b) => { const x = M.find(b, f.it.id); M.splitLine(b, x.row, x.it.u, sp + (cs[sp] && cs[sp].ch === '-' ? 1 : 0)); }); sel = new Set(unitOf(B(), f.it.id)); panel(true); },
    join: () => { const f = first(); if (f && f.row) { edit((b) => M.joinLine(b, M.find(b, f.it.id).row)); panel(true); } },
    fillLine: () => edit((b) => { const g = M.cols(b.W).m; new Set(b.rows.filter((r) => r.items.some((i) => sel.has(i.id)))).forEach((r) => { const w = M.rowW(r), k = (b.W - 2 * g) / w, c0 = M.capOf(r); r.items.forEach((i, n) => { if (isText(i)) i.fs *= k; else { i.w *= k; i.h *= k; } if (n) i.gap = (i.gap || 0) * k; i.oy = (i.oy || 0) * k; }); r.al = 'l'; r.x = g; const d = M.capOf(r) - c0, y = r.y; M.shiftBelow(b, y - 1, d); }); }),
    redraw: () => { const id = S().board, v = ver(); const d = docs.get(id); if (!d.v[v]) { toast('This version already follows the desktop'); return; } edit((b) => { const n = M.derive(board(id, 'D'), v[0], v[1]); Object.keys(b).forEach((k) => delete b[k]); Object.assign(b, n); }); sel = new Set(); fit('width'); panel(true); toast('Redrawn from the desktop', 'Undo', undo); },
    addText: () => {
      let id; const up = (M.tags(B())[0] || { rows: [] }).rows.flatMap((r) => r.items).find(isText); edit((b) => { id = M.addPiece(b, !up || up.s === up.s.toUpperCase() ? 'NEW WORDS' : 'New words'); }); drawNow(); select([id]); reveal(); startText(id);
    },
    addPic: () => { let id; edit((b) => { const p = picked(b).find(isText), f = p && M.find(b, p.id); if (f && f.row) { const x = M.addPic(b, f.it.u, 'between'); id = x && x.id; } else { const c = centreOf(b), s = n0(b.W * 0.18); id = M.uid('e'); b.free.push({ k: 'p', id, z: top(b), cx: c.x, cy: c.y, w: s, h: s, rot: 0, bg: '#38383d', shape: 'square', u: M.uid('u') }); } }); drawNow(); if (id) { select([id]); goTab('Pics'); } },
    addShape: (line) => { let id; edit((b) => { const c = centreOf(b); id = M.uid('e'); b.free.push({ k: 'b', id, z: top(b), cx: line ? b.W / 2 : c.x, cy: c.y, w: line ? b.W - 2 * M.cols(b.W).m : 160, h: line ? 2 : 160, rot: 0, bg: '#f2f1f8', shape: line ? undefined : 'circle', u: M.uid('u') }); }); drawNow(); select([id]); goTab('Layout'); },
  };
  const first = (b = B()) => { const p = picked(b).find(isText) || picked(b)[0]; return p && M.find(b, p.id); };
  const unitsIn = (b) => { const m = new Map(); picked(b).forEach((i) => { const f = M.find(b, i.id), k = i.gid || (f.row ? f.row.id + '/' + i.u : i.id); m.set(k, [...(m.get(k) || []), i.id]); }); return [...m.values()]; };
  const edgeM = (b) => b.em ?? M.cols(b.W).m;
  const heldTo = (b) => { // which edges of the frame the selection sits on now, at the margin
    if (!sel.size || !picked(b).every((i) => { const f = M.find(b, i.id); return !f.row || M.wholeRow(f.row, sel); })) return [];
    const v = bounds(b, [...sel]), m = edgeM(b), on = (x, y) => Math.abs(x - y) < 1, h = [on(v.x, m) && 'l', on(b.W - v.r, m) && 'r'].filter(Boolean), y = [on(v.y, m) && 't', on(b.H - v.b, m) && 'b'].filter(Boolean);
    return [...(h.length ? h : on(v.x + v.r, b.W) ? ['c'] : []), ...(y.length ? y : on(v.y + v.b, b.H) ? ['m'] : [])];
  };
  const bounds = (b, ids) => { const s = new Set(ids), L = E.layout(b).filter((n) => s.has(n.it.id)).map(M.flat); return { x: Math.min(...L.map((f) => f.x)), y: Math.min(...L.map((f) => f.y)), r: Math.max(...L.map((f) => f.r)), b: Math.max(...L.map((f) => f.b)) }; };
  function mv(b, ids, dx, dy) { M.loosen(b, ids); M.move(b, ids, dx, dy); }
  function reveal() { const bx = M.box(B(), sel); if (!bx) return; const [x, y] = toS(bx.cx, bx.cy), r = stage.getBoundingClientRect(); if (y < 60 || y > r.height - 60) view.y += r.height / 2 - y; if (x < 40 || x > r.width - 40) view.x += r.width / 2 - x; applyView(); }

  // ---------- keys
  addEventListener('keydown', (e) => {
    const t = e.target, typing = t.matches && t.matches('input:not([type=range]):not([type=checkbox]),textarea,select,[contenteditable]'), k = e.key.toLowerCase(), mod = e.ctrlKey || e.metaKey;
    if (!q('#full').hidden) { if (e.key === 'Escape') exitFull(); return; } if (e.key === 'Escape' && cm.on && !typing) { if (cm.api) cm.api.exitMode(); return; } if (e.key === 'Escape' && !q('.menu')) { if (typing) { t.blur(); return; } if (sel.size) select([]); return; } if (e.key === 'Escape') { closeMenu(true); return; }
    if (mod && k === 'z' && !(typing && t.type !== 'number')) { e.preventDefault(); e.shiftKey ? redo() : undo(); return; } if (typing || q('dialog[open]')) return;
    if (mod && k === 'y') { e.preventDefault(); redo(); return; } if (mod && k === 'g') { e.preventDefault(); if (sel.size) e.shiftKey ? act.ungroup() : act.group(); return; } if (mod && k === 'd') { e.preventDefault(); if (sel.size) act.dup(); return; } if (mod && k === 'a') { e.preventDefault(); act.all(); return; } if (mod && (k === '=' || k === '+')) { e.preventDefault(); zoomAt(1.2); return; } if (mod && k === '-') { e.preventDefault(); zoomAt(1 / 1.2); return; } if (mod && k === '0') { e.preventDefault(); fit('one'); return; } if (mod) return;
    const onCtl = t.closest && t.closest('button,input,[role=tab],summary,.grip'); if (e.key === ' ' && !onCtl) { e.preventDefault(); space = true; stage.classList.add('pan'); return; }
    if ('1234'.includes(k) && !e.shiftKey) { goTab(['Layout', 'Type', 'Pics', 'Colour'][k - 1]); return; } if (k === 'f') { enterFull(); return; } if (k === 't') { toggleTray(); return; } if (k === 'c') { if (cm.api && sel.size && !cm.on) comment(); else comments(); return; }
    if ((e.key === 'Delete' || e.key === 'Backspace') && sel.size) { e.preventDefault(); act.del(); return; } if (k === '[' || k === ']') { if (sel.size) order(k === ']'); return; } if (e.key === 'Enter' && !onCtl && sel.size) { const f = first(); if (f && isText(f.it)) { e.preventDefault(); startText(f.it.id); } return; }
    if (/^Arrow/.test(e.key) && !onCtl) { e.preventDefault(); const s = e.shiftKey ? 10 : 1, d = { ArrowLeft: [-s, 0], ArrowRight: [s, 0], ArrowUp: [0, -s], ArrowDown: [0, s] }[e.key]; if (sel.size) edit((b) => M.nudge(b, sel, ...d), 'nudge', { inc: true }); else pan(-d[0] * 40, -d[1] * 40); }
  });
  addEventListener('keyup', (e) => { if (e.key === ' ') { space = false; stage.classList.remove('pan'); } });
  addEventListener('paste', (e) => { const f = [...(e.clipboardData ? e.clipboardData.files : [])].filter((x) => /^image\//.test(x.type)); if (f.length) { e.preventDefault(); fill(f, picked().filter(isPic).map((i) => i.id)); } });
  let dropT = null; const files = (e) => e.dataTransfer && [...e.dataTransfer.types].includes('Files'), clearDrop = () => { if (dropT) dropT.classList.remove('drop'); dropT = null; };
  addEventListener('dragover', (e) => { if (!files(e) && !shelfDrag) return; e.preventDefault(); clearDrop(); const s = e.target.closest && e.target.closest('.slot[data-id],.well .pad'); if (s) { dropT = s; s.classList.add('drop'); } else if (stage.contains(e.target)) { const h = hit(toB(e), false), f = h && M.find(B(), h); hover = f && isPic(f.it) ? h : null; overlay(); } });
  addEventListener('drop', (e) => { if (!files(e) && !shelfDrag) return; e.preventDefault(); const s = e.target.closest && e.target.closest('.slot[data-id]'), w = e.target.closest && e.target.closest('.well .pad'); let t = s ? [s.dataset.id] : w ? picked().filter(isPic).map((i) => i.id) : null; if (!t && stage.contains(e.target)) { const h = hit(toB(e), false), f = h && M.find(B(), h); if (f && isPic(f.it)) t = [h]; } clearDrop(); hover = null; if (shelfDrag) { const id = shelfDrag; shelfDrag = null; if (t) { edit((b) => t.forEach((x) => setImg(M.find(b, x).it, id))); panel(true); } return; } fill([...e.dataTransfer.files], t || []); });
  let shelfDrag = null, fileFor = []; addEventListener('dragend', () => { shelfDrag = null; clearDrop(); });
  function pickFile(ids) { fileFor = ids; q('#file').value = ''; q('#file').click(); }
  q('#file').onchange = (e) => fill([...e.target.files], fileFor); q('#files').onchange = (e) => fill([...e.target.files], []);

  // ---------- control parts
  let live = []; // controls on screen, refreshed in place while something moves
  const LOG = { on: (v, lo, hi) => 1000 * Math.log(v / lo) / Math.log(hi / lo), off: (p, lo, hi) => lo * (hi / lo) ** (p / 1000) };
  function slider(o) { // {l, id, lo, hi, step, u, get, set, log}
    const r = el('label', 'sl'); r.dataset.c = o.id; r.innerHTML = `<span class="nl" title="${esc(o.t || o.l)}">${esc(o.l)}</span><input type="range" aria-label="${esc(o.l)}"><span class="val"><input type="number" step="${o.step || 1}" aria-label="${esc(o.l)} value">${o.u ? `<span>${esc(o.u)}</span>` : ''}</span>`;
    const [a, n] = qa('input', r), dp = (o.step || 1) < 1 ? 1 : 0; if (o.log) { a.min = 0; a.max = 1000; a.step = 1; } else { a.min = o.lo; a.max = o.hi; a.step = o.step || 1; }
    const show = (v, skip) => { if (v == null || !isFinite(v)) return; const s = o.log ? clamp(LOG.on(Math.max(v, 0.001), o.lo, o.hi), 0, 1000) : v; if (skip !== a) a.value = s; r.style.setProperty('--p', clamp((a.value - a.min) / (a.max - a.min) * 100, 0, 100) + '%'); if (skip !== n) n.value = +(+v).toFixed(dp); };
    const go = (v, src) => { if (!isFinite(v)) return; seqT = seqKey === 'c:' + o.id && held ? Date.now() : seqT; o.set(v, 'c:' + o.id); show(v, src); };
    let held = false; a.onpointerdown = () => { settle(); held = true; }; a.onchange = () => { held = false; settle(); draw(); }; a.oninput = () => go(o.log ? LOG.off(+a.value, o.lo, o.hi) : +a.value, a);
    n.oninput = () => { if (n.value !== '') go(clamp(+n.value, o.min ?? -99999, o.max ?? 99999), n); }; n.onfocus = () => { settle(); n.select(); }; n.onkeydown = (e) => { if (e.key === 'Enter') n.blur(); }; n.onblur = () => { settle(); show(o.get()); };
    const lab = q('.nl', r); lab.onpointerdown = (e) => { e.preventDefault(); settle(); held = true; lab.setPointerCapture(e.pointerId); const x0 = e.clientX, p0 = +a.value, sp = (a.max - a.min) / 260; lab.onpointermove = (m) => { a.value = p0 + (m.clientX - x0) * sp * (m.shiftKey ? 3 : 1); a.oninput(); }; lab.onpointerup = lab.onpointercancel = () => { lab.onpointermove = null; held = false; settle(); draw(); }; }; r.onclick = (e) => { if (e.target === lab) e.preventDefault(); };
    live.push(() => { const v = o.get(); if (document.activeElement !== n) show(v, held ? a : null); r.style.setProperty('--p', clamp((a.value - a.min) / (a.max - a.min) * 100, 0, 100) + '%'); }); show(o.get()); return r;
  }
  function num(o) { const r = el('label', 'nf', `<span class="nl" title="${esc(o.t || o.l)}">${esc(o.l)}</span><input type="number" step="1" aria-label="${esc(o.t || o.l)}">`); r.dataset.c = o.id; const n = q('input', r), lab = q('.nl', r); const go = (v) => { if (isFinite(v)) o.set(v, 'c:' + o.id); }; n.oninput = () => { if (n.value !== '') go(+n.value); }; n.onfocus = () => { settle(); n.select(); }; n.onblur = () => { settle(); f(); }; n.onkeydown = (e) => { if (e.key === 'Enter') n.blur(); }; lab.onpointerdown = (e) => { e.preventDefault(); settle(); lab.setPointerCapture(e.pointerId); const x0 = e.clientX, v0 = +n.value; lab.onpointermove = (m) => { const v = v0 + n0((m.clientX - x0) / 2) * (m.shiftKey ? 10 : 1); n.value = v; seqT = Date.now(); go(v); }; lab.onpointerup = lab.onpointercancel = () => { lab.onpointermove = null; settle(); draw(); }; }; r.onclick = (e) => { if (e.target === lab) e.preventDefault(); }; const f = () => { if (document.activeElement !== n) { const v = o.get(); n.value = v == null ? '' : n1(v); } }; live.push(f); f(); return r; }
  function seg(o) { // {l, id, opts:[[v, label, icon]], get, set}
    const r = el('div', o.l ? 'ln' : ''); r.dataset.c = o.id; r.innerHTML = (o.l ? `<span class="nl">${esc(o.l)}</span>` : '') + '<div class="seg" style="display:flex" role="group"></div>'; const g = q('.seg', r); g.setAttribute('aria-label', o.l || o.t || ''); const bs = o.opts.map(([v, l, i, off]) => { const b = el('button', '', i ? ic(i) : esc(l)); if (i) b.setAttribute('aria-label', l); b.title = o.tips && o.tips[v] ? o.tips[v] : l; b.dataset.v = v; b.disabled = !!off; b.onclick = () => { settle(); o.set(v); refresh(); }; g.append(b); return b; });
    const f = () => { const v = o.get(); bs.forEach((b, n) => b.setAttribute('aria-pressed', String(o.opts[n][0] === v))); }; live.push(f); f(); return r;
  }
  function sw(o) { const r = el('label', 'sw', `<span>${esc(o.l)}</span><input type="checkbox">`); r.dataset.c = o.id; const i = q('input', r); i.onchange = () => { o.set(i.checked); refresh(); }; const f = () => { i.checked = !!o.get(); }; live.push(f); f(); return r; }
  function btns(list, cls) { const r = el('div', 'btns ' + (cls || '')); list.filter(Boolean).forEach(([l, fn, icon, only]) => { const b = el('button', only ? 'ib' : 'ghost', (icon ? ic(icon) : '') + (only ? '' : esc(l))); b.title = l; b.setAttribute('aria-label', l); b.dataset.a = l; b.onclick = () => { settle(); fn(); }; r.append(b); }); return r; }
  const sec = (h, ...kids) => { const s = el('section', 'sec'); if (h) s.append(el('h3', '', typeof h === 'string' ? `<span>${esc(h)}</span>` : `<span>${esc(h[0])}</span><span class="hint">${esc(h[1])}</span>`)); s.append(...kids.filter(Boolean)); return s; };
  const refresh = () => live.forEach((f) => f());
  const same = (list, f) => { if (!list.length) return null; const v = f(list[0]); return list.every((i) => f(i) === v) ? v : null; };

  // ---------- the panel: four groups, always in the same place, acting on the selection or the whole board
  let sig = '', lastRow = ''; const whichRow = (b, P) => { if (!dragging && !/updown/.test(seqKey || '')) { const i = curTab() === 'Pics' && P.find(isPic), n = i && M.placed(b, i.id), c = n && rowAt(b, n.cy); lastRow = c ? n0(c.top) + 'h' + n0(c.h) : ''; } return lastRow; };
  function panel(force) {
    const b = B(), P = picked(b), s = [S().board, ver(), curTab(), [...sel].sort().join(), M.canPutBack(b, sel), P.map((i) => [i.gid, i.lock, i.img, i.let, isCut(i), i.ew > 0].join()).join(), whichRow(b, P), M.pictures(b).some((p) => p.it.ew > 0), M.pictures(b).length, b.down, editing && editing.id, b.free.some((i) => i.lab), P.map((i) => i.f + i.s).join().length, S().labels].join('|');
    if (!force && s === sig) { refresh(); return; } if (!force && panels.busy) { refresh(); return; } sig = s; live = []; scope(b, P); const t = curTab(), pane = q('#pane' + t), y = pane.scrollTop; pane.textContent = ''; pane.append(...panels[t](b, P).flat().filter(Boolean)); refresh(); pane.scrollTop = y;
  }
  function scope(b, P) {
    const s = q('#scope'), T = S().dev === 'D' ? 'Desktop' : (S().dev === 'T' ? 'Tablet ' : 'Phone ') + S()['take' + S().dev]; s.textContent = '';
    if (!P.length) { const w = el('div', 'who'), f = () => { w.innerHTML = `<b>Whole board</b><span>${T}, ${B().W} by ${B().H}. Click any piece to work on it alone.</span>`; }; f(); live.push(f); s.append(w); return; }
    const us = unitsIn(b), tx = P.filter(isText), nm = us.length === 1 ? nameOf(b, us[0]) : `${us.length} pieces`, n = P.filter(isPic).length; s.append(el('div', 'who', `<b>${esc(nm)}</b><span>${us.length === 1 ? (P[0].gid ? 'Group' : tx.length ? (n ? 'Words with pictures inside' : 'Words') : isPic(P[0]) ? 'Picture' : 'Shape') : `${tx.length ? 'Words' : ''}${tx.length && n ? ' and ' : ''}${n ? 'pictures' : ''}` || 'Shapes'}</span>`));
    const x = el('button', 'ghost', 'Whole board'); x.title = 'Back to the whole board (Esc)'; x.style.height = '30px'; x.onclick = () => select([]); s.append(x);
  }
  const nameOf = (b, ids) => { const its = ids.map((i) => M.find(b, i)).filter(Boolean), seen = new Set(), t = its.map((f) => { if (!isText(f.it) && !f.it.let) return ''; if (!f.row) return f.it.s || ''; const k = f.row.id + f.it.u; if (seen.has(k)) return ''; seen.add(k); return ids.length === 1 && isText(f.it) ? f.it.s : ids.length === 1 ? f.it.let : M.word(f.row, f.it.u); }).filter(Boolean).join(new Set(its.map((f) => f.it.u)).size > 1 ? ', ' : ' ').trim(); if (t) return t; const p = its[0] && its[0].it; if (!p) return ''; if (isPic(p)) { const n = M.pictures(b).findIndex((x) => x.it.id === p.id) + 1; return n ? `Picture ${n}` : 'Picture'; } return p.k === 's' ? 'Drawing' : p.h < 8 || p.w < 8 ? 'Line' : 'Shape'; };
  const E1 = (fn) => (v, key) => edit((b) => fn(b, v), key);
  function colourRow(o) { // a colour picker, its hex value and a few quick ones
    const r = el('div', 'crow line'); r.dataset.c = o.id; r.innerHTML = `<input type="color" aria-label="${esc(o.l)}"><input type="text" aria-label="${esc(o.l)} as a hex value" spellcheck="false" maxlength="7">`; const [c, h] = qa('input', r), go = (v) => { c.value = h.value = v; o.set(v, 'c:' + o.id); };
    c.onpointerdown = () => settle(); c.oninput = () => { seqT = Date.now(); go(c.value); }; c.onchange = () => settle(); h.onkeydown = (e) => { if (e.key === 'Enter') h.blur(); };
    h.onchange = () => { let v = h.value.trim().toLowerCase(); if (!v.startsWith('#')) v = '#' + v; if (/^#[0-9a-f]{3}$/.test(v)) v = '#' + [...v.slice(1)].map((x) => x + x).join(''); settle(); if (/^#[0-9a-f]{6}$/.test(v)) go(v); else { h.value = o.get(); toast('Type a colour as six characters, like #f47f97'); } };
    [['#fcfbf7', 'Paper'], ['#040405', 'Black'], ['#dfec90', 'Juice'], ['#f47f97', 'Pink'], ['#9090f7', 'Bloom'], ['#01f76c', 'Bright green']].forEach(([v, n]) => { const b = el('button', 'dot'); b.style.background = v; b.title = n; b.setAttribute('aria-label', n); b.onclick = () => { settle(); go(v); settle(); }; r.append(b); });
    const f = () => { const v = o.get(); if (document.activeElement !== h) h.value = v; c.value = v; }; live.push(f); f(); return r;
  }
  const rowAt = (b, y) => { const C = M.cellsOf(b); return C ? C.find((c) => y >= c.top && y < c.top + c.h) || (y < C[0].top ? C[0] : C[C.length - 1]) : null; };
  function spot(b, pl, ...more) { // where a picture lies: across the frame, and up or down from the middle of its row
    const at = () => { const i = picked().find(isPic); return i ? M.placed(B(), i.id) : null; }, mid = (b, n) => { const c = rowAt(b, n.cy); return c ? c.top + c.h / 2 : b.H / 2; }, c0 = at() && rowAt(b, at().cy), half = n0(c0 ? c0.h : b.H / 2), y0 = at() ? mid(b, at()) : 0;
    const go = (ax) => (v, key) => edit((b) => { const i = picked(b).find(isPic), n = i && M.placed(b, i.id); if (!n) return; const d = ax === 'x' ? v / 100 * b.W - n.cx : y0 - v - n.cy; M.loosen(b, sel); M.move(b, sel, ax === 'x' ? d : 0, ax === 'y' ? d : 0); }, key);
    return sec([c0 ? 'Place in its row' : 'Place in the frame', pl.length > 1 ? 'They move together' : 'Or drag it on the board'],
      slider({ l: 'Across', id: 'across', t: 'From the left edge to the right edge', lo: 0, hi: 100, min: -100, max: 200, step: 0.5, u: '%', get: () => { const n = at(); return n ? n.cx / B().W * 100 : 0; }, set: go('x') }),
      slider({ l: 'Up and down', id: 'updown', t: 'From the middle of the row', lo: -half, hi: half, min: -9999, max: 9999, u: 'px', get: () => { const n = at(); return n ? y0 - n.cy : 0; }, set: go('y') }),
      slider({ l: 'Angle', id: 'angle', lo: -180, hi: 180, min: -180, max: 180, step: 0.5, u: '°', get: () => { const n = at(); return n ? ((n.rot + 540) % 360) - 180 : 0; }, set: E1((b, v) => { const i = picked(b).find(isPic), n = i && M.placed(b, i.id); if (n) { const x = M.box(b, sel); M.rotate(b, sel, v - n.rot, x.cx, x.cy); } }) }), ...more);
  }
  const SHAPE = Object.keys(E.SHAPES);
  function shapeChips(list, set) { const c = el('div', 'chips'); c.dataset.c = 'shape'; SHAPE.forEach((s) => { const d = E.SHAPES[s], b = el('button', '', `<i style="${d.br ? 'border-radius:' + d.br.replace(/999px/g, '9px') : ''};${d.cp ? 'clip-path:' + d.cp : ''}"></i>`); if (s === 'half') q('i', b).style.height = '8px'; if (s === 'pill') q('i', b).style.width = '9px'; b.title = s[0].toUpperCase() + s.slice(1); b.setAttribute('aria-label', b.title); b.onclick = () => { settle(); set(s); refresh(); }; live.push(() => { b.setAttribute('aria-pressed', String(same(list(B()), (i) => i.shape || '') === s)); }); c.append(b); }); return c; }
  const applyShape = (it, s) => { it.shape = s; delete it.br; delete it.cp; if (s === 'half') it.h = it.w / 2; };
  const thumbBg = (id) => { const u = url(id); return u ? `background-image:url("${u}")` : ''; };

  const panels = {
    Layout(b, P) {
      if (!P.length) {
        const h = M.harmony(b), har = el('div', 'har'); const f = () => { const x = M.harmony(B()), d = n0((x.x - 0.5) * 200), r = clamp(B().H / B().W, 0.5, 0.9); har.innerHTML = `<div class="bal" style="height:${n0(56 * r)}px"><i style="left:${n1(x.x * 100)}%;top:${n1(x.y * 100)}%"></i></div><div>White space <b>${x.white}%</b><br>${Math.abs(d) < 3 ? 'Evenly weighted' : `<b>${Math.abs(d)}%</b> heavier on the ${d < 0 ? 'left' : 'right'}`}</div>`; }; live.push(f); f(); har.dataset.c = 'harmony';
        return [
          sec('Lines',
            seg({ l: 'Across', id: 'place', opts: [['drawn', 'As drawn', 'drawn'], ['left', 'Left', 'tl'], ['centre', 'Centred', 'tc'], ['right', 'Right', 'tr'], ['stagger', 'Staggered', 'stag']], get: () => B().place || (B().rows.some((r) => r.x0 != null) ? '' : 'drawn'), set: (v) => edit((b) => M.placeLines(b, v, b.seed || 1)) }),
            seg({ l: 'Up and down', id: 'down', opts: [['top', 'Top', 'at'], ['mid', 'Middle', 'am'], ['bottom', 'Bottom', 'ab'], !M.cellsOf(b) && ['both', 'Top and bottom', 'dv']].filter(Boolean), get: () => B().down || '', set: (v) => { edit((b) => M.placeText(b, v)); panel(true); } }),
            b.down && b.down !== 'mid' && slider({ l: 'Text margin', t: M.cellsOf(b) ? 'Space between the text and the edge of its row' : 'Space between the text and the edge of the frame', id: 'textm', lo: 0, hi: n0(M.cellsOf(b) ? Math.max(40, M.pitch(b) * 0.7) : b.H * 0.4), min: -400, u: 'px', get: () => B().tm || 0, set: E1((b, v) => { b.tm = v; }) }),
            btns([['Shuffle the stagger', () => edit((b) => M.placeLines(b, 'stagger', (b.seed || 0) + 1))], ['Line up to columns', () => edit((b) => M.toColumns(b))], ['Even out spacing', () => edit((b) => M.evenLines(b))]]),
            slider({ l: 'Line spacing', id: 'pitch', lo: 10, hi: Math.max(400, n0(M.pitch(b) * 1.6)), min: 2, u: 'px', get: () => M.pitch(B()), set: E1((b, v) => M.setPitch(b, Math.max(2, v))) }),
            slider({ l: 'Gap in line', t: 'Space between the words and pictures on a line', id: 'gap', lo: -40, hi: 200, u: 'px', get: () => M.gap(B()), set: E1(M.setGap) }),
            slider({ l: 'Side margin', id: 'margin', lo: 0, hi: n0(b.W * 0.4), min: 0, max: b.W * 0.45, u: 'px', get: () => M.margin(B()), set: E1(M.setMargin) })),
          sec('Frame', slider({ l: 'Everything', t: 'Scale everything on the board', id: 'all', lo: 40, hi: 200, min: 5, max: 600, u: '%', get: () => 100 * (B().k || 1), set: E1((b, v) => { const f = v / 100 / (b.k || 1), W = b.W, H = b.H; M.scaleAll(b, f, W); const d = W / 2 * (1 - f); b.rows.forEach((r) => { r.x += d; }); b.free.forEach((i) => { i.cx += d; }); b.H = n0(H * f); b.k = v / 100; }) }),
            slider({ l: 'Height', id: 'height', lo: 200, hi: 4000, min: 100, max: 12000, u: 'px', get: () => B().H, set: E1(M.setHeight) }), slider({ l: 'Space above', t: 'Space above everything on the board', id: 'top', lo: 0, hi: 600, min: M.cellsOf(b) ? 0 : -400, u: 'px', get: () => M.topMargin(B()), set: E1(M.setTop) }),
            slider({ l: 'Space below', t: 'Space below everything on the board', id: 'bottom', lo: 0, hi: 600, min: M.cellsOf(b) ? 0 : -400, u: 'px', get: () => M.botMargin(B()), set: E1(M.setBottom) }), btns([['Fit height to the content', () => edit((b) => M.fitHeight(b))]])),
          playable() && sec(['Interaction', 'Plays in full screen'], (() => { const g = el('div', 'plays'); g.dataset.c = 'play'; g.style.setProperty('--n', RP.list(doc().base).length + 1); [['', 'Still', 'Nothing moves', 'Still'], ...RP.list(doc().base).map((x) => [x.k, x.name, x.say, x.short])].forEach(([k, n, say, short]) => { const x = el('button', 'play', `<b><i class="long">${esc(n)}</i><i class="short">${esc(short)}</i></b><span>${esc(say)}</span>`); x.dataset.v = k; x.title = n + '. ' + say; x.setAttribute('aria-label', n); x.onclick = () => { setPlay(k); if (k) enterFull(); }; live.push(() => x.setAttribute('aria-pressed', String(playing() === k))); g.append(x); }); return g; })()),
          sec('Harmony', har, sw({ l: 'Line up letter edges with the margin', id: 'optical', get: () => B().optical, set: (v) => edit((b) => { b.optical = v; }) })),
          S().dev !== 'D' && sec(['This version', docs.get(S().board).v[ver()] ? 'Edited on its own' : 'Follows the desktop'], btns([['Redraw from the desktop', act.redraw]])),
        ];
      }
      const many = unitsIn(b).length > 1, flow = P.some((i) => { const f = M.find(b, i.id); return f.row && !M.wholeRow(f.row, sel); }), row = first(b) && first(b).row;
      const bx = () => M.box(B(), sel) || { w: 0, h: 0, cx: 0, cy: 0, r: 0 }, L = () => bounds(B(), [...sel]);
      const mvTo = (ax) => (v, key) => edit((b) => { const c = bounds(b, [...sel]), d = v - (ax === 'x' ? c.x : c.y); if (flow) M.nudge(b, sel, ax === 'x' ? d : 0, ax === 'y' ? d : 0); else M.move(b, sel, ax === 'x' ? d : 0, ax === 'y' ? d : 0); }, key);
      const szTo = (ax) => (v, key) => edit((b) => { const x = M.box(b, sel), a = x.at(-1, -1), k = Math.max(1, v) / (ax === 'w' ? x.w : x.h); M.transform(b, sel, { fx: ax === 'w' ? k : 1, fy: ax === 'h' ? k : 1, ax: a[0], ay: a[1], r: x.r }); }, key);
      const g4 = el('div', 'two'); g4.append(num({ l: 'X', t: 'From the left', id: 'x', get: () => L().x, set: mvTo('x') }), num({ l: 'Y', t: 'From the top', id: 'y', get: () => L().y, set: mvTo('y') }), num({ l: 'W', t: 'Width', id: 'w', get: () => bx().w, set: szTo('w') }), num({ l: 'H', t: 'Height', id: 'h', get: () => bx().h, set: szTo('h') }));
      const frameBtns = () => { const r = btns([['Left of the frame', 'l', 'al'], ['Centre of the frame', 'c', 'ac'], ['Right of the frame', 'r', 'ar'], ['Top of the frame', 't', 'at'], ['Middle of the frame', 'm', 'am'], ['Bottom of the frame', 'b', 'ab']].map(([l, k, i]) => [l, () => act.frame(k), i, 1])); r.dataset.c = 'frame'; const f = () => { const on = heldTo(B()); [...r.children].forEach((x, n) => x.setAttribute('aria-pressed', String(on.includes('lcrtmb'[n])))); }; live.push(f); f(); return r; };
      const edgeSl = () => { const r = slider({ l: 'Margin', id: 'edge', t: 'Distance kept from the edge of the frame', lo: 0, hi: 400, min: -2000, u: 'px', get: () => edgeM(B()), set: E1((b, v) => { const on = heldTo(b), d = v - edgeM(b), x = on.includes('l') === on.includes('r') ? 0 : on.includes('l') ? d : -d, y = on.includes('t') === on.includes('b') ? 0 : on.includes('t') ? d : -d; b.em = v; if (x || y) { M.move(b, sel, x, y); delete b.place; delete b.down; } }) }); return r; };
      const one = first(b).it, inRow = () => { const f = M.find(B(), [...sel][0]); return f && f.row; };
      return [
        sec('Position and size', g4,
          slider({ l: 'Scale', id: 'scale', lo: 4, hi: 1600, min: 1, u: 'px', log: true, t: 'Scale by height', get: () => bx().h, set: E1((b, v) => { const x = M.box(b, sel), a = x.at(-1, 1), k = Math.max(1, v) / x.h; M.transform(b, sel, { fx: k, fy: k, ax: a[0], ay: a[1], r: x.r, uniform: true }); }) }),
          slider({ l: 'Rotate', id: 'rot', lo: -180, hi: 180, step: 1, u: '°', get: () => { const f = first(); return f ? (((f.it.rot || 0) + (f.row && M.wholeRow(f.row, sel) ? f.row.rot || 0 : 0) + 540) % 360) - 180 : 0; }, set: E1((b, v) => { const f = first(b), now = (f.it.rot || 0) + (f.row && M.wholeRow(f.row, sel) ? f.row.rot || 0 : 0), x = M.box(b, sel); M.rotate(b, sel, v - now, x.cx, x.cy); }) })),
        sec('Line up in the frame', frameBtns(), edgeSl()),
        many && sec('Line up with each other', btns([['Align left', () => act.align('al'), 'al', 1], ['Align centre', () => act.align('ac'), 'ac', 1], ['Align right', () => act.align('ar'), 'ar', 1], ['Align top', () => act.align('at'), 'at', 1], ['Align middle', () => act.align('am'), 'am', 1], ['Align bottom', () => act.align('ab'), 'ab', 1], unitsIn(b).length > 2 && ['Space evenly across', () => act.align('dh'), 'dh', 1], unitsIn(b).length > 2 && ['Space evenly down', () => act.align('dv'), 'dv', 1]])),
        row && sec('In its line',
          flow && slider({ l: 'Space before', id: 'before', lo: -60, hi: 400, u: 'px', get: () => { const r = inRow(); if (!r) return 0; const n = r.items.findIndex((i) => sel.has(i.id)); return n > 0 ? r.items[n].gap || 0 : 0; }, set: E1((b, v) => { b.rows.forEach((r) => { const n = r.items.findIndex((i) => sel.has(i.id)); if (n > 0) r.items[n].gap = v; }); }) }),
          flow && slider({ l: 'Space after', id: 'after', lo: -60, hi: 400, u: 'px', get: () => { const r = inRow(); if (!r) return 0; let n = -1; r.items.forEach((i, k) => { if (sel.has(i.id)) n = k; }); return r.items[n + 1] ? r.items[n + 1].gap || 0 : 0; }, set: E1((b, v) => { b.rows.forEach((r) => { let n = -1; r.items.forEach((i, k) => { if (sel.has(i.id)) n = k; }); if (n >= 0 && r.items[n + 1]) r.items[n + 1].gap = v; }); }) }),
          slider({ l: 'Raise', t: 'Up or down from the line', id: 'raise', lo: -200, hi: 200, u: 'px', get: () => { const f = first(); return f ? f.it.oy || 0 : 0; }, set: E1((b, v) => { const d = v - (first(b).it.oy || 0); picked(b).forEach((i) => { i.oy = (i.oy || 0) + d; }); }) }),
          btns([flow && ['Select the whole line', act.line], M.canPutBack(b, sel) && ['Put back in its line', act.back]].filter(Boolean))),
        sec('Arrange', btns([['Forward', () => order(true)], ['Back', () => order(false)], ['To front', () => order(true, true)], ['To back', () => order(false, true)]]),
          btns([P.some((i) => i.gid) ? ['Ungroup', act.ungroup] : many && ['Group', act.group], P.some((i) => i.cx != null && (isPic(i) || isText(i))) && ['Put in the nearest line', act.into], ['Select all like this', act.like]].filter(Boolean)), btns([['Duplicate', act.dup], [P.every((i) => i.lock) ? 'Unlock' : 'Lock', act.lock], ['Hide', act.hide], ['Delete', act.del]])),
      ];
    },
    Type(b, P) {
      const hasLab = b.free.some((i) => isText(i) && i.lab), small = !P.length && hasLab && S().labels, list = (b) => (sel.size ? picked(b).filter(isText) : M.textBy(b, null, small)), T = list(b);
      if (!T.length) return [sec(null, el('p', 'hint', P.length ? 'There are no words in this selection. Click a word on the board, or go back to the whole board.' : 'This board has no words yet. Add some from the Add menu.'))];
      const med = (p) => () => { const l = list(B()); return l.length ? M.med(l.map((i) => i[p])) : null; }, keep = () => !sel.size && !small && S().keep, f = first(b), row = sel.size && f.row;
      const sc = (p, k = 1) => E1((b, v) => { const l = list(b), m = M.med(l.map((i) => i[p])); M.scaleText(b, l, p, Math.max(p === 'fs' ? 2 : 0.02, v / k) / m, keep()); });
      const FONTS = { Satoshi: [400, 500, 700], Aspekta: [400, 500, 600], 'Space Grotesk': [400, 500, 700], Anton: [400], 'Archivo Black': [400], 'Instrument Serif': [400], 'Playfair Display': [400, 500, 700], UnifrakturMaguntia: [400] };
      const fsel = el('select', 'sel'); fsel.dataset.c = 'font'; fsel.setAttribute('aria-label', 'Font'); const names = [...new Set([...Object.keys(FONTS), ...T.map((i) => i.f)])]; fsel.innerHTML = '<option value="" hidden>Mixed</option>' + names.map((n) => `<option value="${esc(n)}">${n === 'ui-monospace' ? 'Monospace' : n === 'UnifrakturMaguntia' ? 'Unifraktur (blackletter)' : esc(n)}</option>`).join('');
      live.push(() => { fsel.value = same(list(B()), (i) => i.f) || ''; }); fsel.onchange = async () => { const n = fsel.value, w = FONTS[n] || [400, 500, 700]; await Promise.all(w.map((x) => document.fonts.load(`${x} 40px "${n}"`))).catch(() => {}); edit((b) => list(b).forEach((i) => { i.f = n; i.wt = w.includes(i.wt) ? i.wt : [...w].sort((p, c) => Math.abs(p - i.wt) - Math.abs(c - i.wt))[0]; })); panel(true); };
      const ws = FONTS[same(T, (i) => i.f)] || [400, 500, 700], hi = ws[ws.length - 1], fl = el('div', 'ln'); fl.append(el('span', 'nl', 'Font'), fsel);
      const words = [];
      if (P.length && new Set(T.map((i) => i.u)).size === 1) {
        const rows = b.rows.filter((r) => r.items.some((i) => sel.has(i.id))), ta = el('textarea'); ta.rows = Math.max(1, rows.length); ta.setAttribute('aria-label', 'Words'); ta.dataset.c = 'words'; const read = () => { const b = B(); if (!f.row) { const x = M.find(b, f.it.id); return x ? x.it.s : ''; } return b.rows.filter((r) => r.items.some((i) => sel.has(i.id))).map((r) => M.word(r, f.it.u)).join('\n'); };
        live.push(() => { if (document.activeElement !== ta) ta.value = read(); }); ta.onfocus = () => { settle(); panels.busy = true; }; ta.onblur = () => { settle(); panels.busy = false; panel(true); }; const up = f.it.s === f.it.s.toUpperCase();
        ta.oninput = () => { let v = ta.value; if (up && v !== v.toUpperCase()) { const c = ta.selectionStart; v = v.toUpperCase(); ta.value = v; ta.selectionStart = ta.selectionEnd = c; } const ls = v.split('\n'); seqT = Date.now();
          edit((b) => { if (!f.row) { M.find(b, f.it.id).it.s = v.replace(/\n/g, ' '); return; } let rs = b.rows.filter((r) => r.items.some((i) => i.u === f.it.u)); while (rs.length < ls.length) { const l = rs.length - 1, n = ls[l].length; M.setWord(rs[l], f.it.u, ls[l] + ' ' + (ls.slice(l + 1).join(' ') || ' ')); const nr = M.splitLine(b, rs[l], f.it.u, n + 1); if (!nr) break; rs = [...rs, nr]; } while (rs.length > ls.length && rs.length > 1) { const l = rs.pop(); if (!M.joinLine(b, l)) break; } rs.forEach((r, n) => { if (ls[n] != null) M.setWord(r, f.it.u, ls[n]); }); }, 'words'); sel = new Set(unitOf(B(), (M.all(B()).find((i) => i.u === f.it.u) || {}).id)); };
        words.push(ta);
        if (f.row) {
          const lets = el('div', 'lets'); lets.dataset.c = 'letters'; rows.forEach((r) => M.cells(r, f.it.u).forEach((c, n) => { if (!c.ch.trim()) { lets.append(el('span')); return; } const x = el('button', '', esc(c.ch)); x.setAttribute('aria-pressed', String(!!c.pic)); x.title = c.pic ? `Turn ${c.ch} back into a letter` : `Make ${c.ch} a picture`; x.onclick = () => { settle(); let pid; edit((b) => { const R = b.rows.find((z) => z.id === r.id); if (c.pic) M.picToLetter(R, f.it.u, c.pic.id); else { const like = M.pictures(b).find((p) => p.it.let), p = M.letterToPic(b, R, f.it.u, n, like ? { bg: like.it.bg } : null); pid = p && p.id; } }); sel = new Set(unitOf(B(), (M.all(B()).find((i) => i.u === f.it.u) || {}).id)); drawNow(); panel(true); }; lets.append(x); })); words.push(el('span', 'hint', 'Click a letter to swap it for a picture, click again to bring it back.'), lets);
        }
      }
      return [
        !P.length && hasLab && sec(null, seg({ id: 'which', t: 'Which text', opts: [[false, 'Big words'], [true, 'Small labels']], get: () => !!S().labels, set: (v) => { st.set({ labels: v }); panel(true); } })),
        words.length && sec('Words', ...words),
        sec(P.length ? 'Letters' : small ? 'All small labels' : 'All words',
          fl, seg({ l: 'Weight', id: 'weight', opts: ws.map((w) => [w, { 400: 'Regular', 500: 'Medium', 600: 'Semibold', 700: 'Bold' }[w]]), get: () => same(list(B()), (i) => i.wt), set: (v) => edit((b) => list(b).forEach((i) => { i.wt = v; })) }),
          slider({ l: 'Size', id: 'size', lo: 8, hi: 600, min: 2, max: 2000, u: 'px', log: true, get: med('fs'), set: sc('fs') }),
          slider({ l: 'Width', id: 'stretchx', lo: 20, hi: 300, min: 5, max: 2000, u: '%', log: true, t: 'Stretch or squeeze the letters sideways', get: () => { const v = med('sx')(); return v == null ? v : v * 100; }, set: sc('sx', 100) }),
          slider({ l: 'Height', id: 'stretchy', lo: 20, hi: 300, min: 5, max: 2000, u: '%', log: true, t: 'Stretch the letters up from the line', get: () => { const v = med('sy')(); return v == null ? v : v * 100; }, set: sc('sy', 100) }),
          slider({ l: 'Letter spacing', id: 'track', lo: -12, hi: 60, step: 0.5, min: -40, max: 400, u: '%', get: () => { const v = med('tr')(); return v == null ? v : v * 100; }, set: E1((b, v) => { const l = list(b), d = v / 100 - M.med(l.map((i) => i.tr)); l.forEach((i) => { i.tr += d; }); }) }),
          slider({ l: 'Slant', id: 'slant', lo: -45, hi: 45, min: -80, max: 80, u: '°', get: med('sl'), set: E1((b, v) => list(b).forEach((i) => { i.sl = v; })) }),
          seg({ l: 'Case', id: 'case', opts: [['upper', 'AA'], ['title', 'Aa'], ['lower', 'aa']], tips: { upper: 'All capitals', title: 'Capital at each word', lower: 'All lowercase' }, get: () => { const s = list(B()).map((i) => i.s).join(''); return s === s.toUpperCase() ? 'upper' : s === s.toLowerCase() ? 'lower' : 'title'; }, set: (v) => { edit((b) => M.setCase(b, list(b), v)); panel(true); } }),
          !P.length && !small && sw({ l: 'Pictures and spacing follow the type', id: 'keep', get: () => S().keep, set: (v) => st.set({ keep: v }) })),
        row && sec('This line', seg({ l: 'Text align', id: 'align', opts: [['l', 'Left', 'tl'], ['c', 'Centred', 'tc'], ['r', 'Right', 'tr']], get: () => { const r = first(); return r && r.row && r.row.al; }, set: (v) => edit((b) => { const g = M.cols(b.W).m; b.rows.forEach((r) => { if (!r.items.some((i) => sel.has(i.id))) return; r.al = v; r.x = v === 'l' ? g : v === 'r' ? b.W - g : b.W / 2; }); delete b.place; }) }),
          btns([['Fill the width', act.fillLine], ['Split over two lines', act.split], M.pitchRows(b).indexOf(row) > 0 && ['Join the line above', act.join]].filter(Boolean))),
      ];
    },
    Pics(b, P) {
      const pl = P.filter(isPic), all = M.pictures(b);
      if (P.length && !pl.length) return [sec('Pictures', el('p', 'hint', 'There is no picture in this selection.'), btns([['Add a picture after these words', act.addPic, 'plus']]))];
      const bulk = (b) => { if (sel.size) return picked(b).filter(isPic); const a = M.pictures(b).map((p) => p.it), o = a.filter((i) => !i.let), k = a.filter(isCut); return k.length ? k : o.length ? o : a; };
      const size = (p) => slider({ l: bulk(b).length && bulk(b).every(isCut) ? 'Size' : p === 'w' ? 'Width' : 'Height', id: 'pic' + p, lo: 6, hi: 1440, min: 2, max: 6000, u: 'px', log: true, get: () => { const l = bulk(B()); return l.length ? M.med(l.map((i) => i[p])) : 0; }, set: E1((b, v) => { const l = bulk(b), k = v / M.med(l.map((i) => i[p])); l.forEach((i) => { i[p] = Math.max(2, i[p] * k); if (S().ratio || isCut(i)) i[p === 'w' ? 'h' : 'w'] = Math.max(2, i[p === 'w' ? 'h' : 'w'] * k); }); }) });
      const cuts = bulk(b).some(isCut), edgeOf = (k, d) => () => { const i = bulk(B())[0]; return i ? i[k] ?? d : d; }, line = (i) => { if (i.ec == null) i.ec = '#fcfbf7'; };
      const thick = slider({ l: cuts ? 'Thickness' : 'Border', t: 'Thickness of the border', id: 'edgew', lo: 0, hi: 40, min: 0, max: 400, step: 0.5, u: 'px', get: edgeOf('ew', 0), set: E1((b, v) => bulk(b).forEach((i) => { i.ew = v; line(i); })) });
      const tint = () => colourRow({ id: 'edgec', l: 'Border colour', get: edgeOf('ec', '#fcfbf7'), set: E1((b, v) => bulk(b).forEach((i) => { i.ec = v; if (!i.ew) i.ew = 6; })) });
      const shapeSec = sec(bulk(b).length && bulk(b).every(isCut) ? 'Size' : 'Size and shape', size('w'), !bulk(b).every(isCut) && size('h'), !bulk(b).every(isCut) && sw({ l: 'Keep proportions', id: 'ratio', get: () => S().ratio, set: (v) => st.set({ ratio: v }) }), !bulk(b).every(isCut) && btns([['As tall as the capitals', () => edit((b) => M.picHeight(b, bulk(b), 'cap'))], ['Two lines tall', () => edit((b) => M.picHeight(b, bulk(b), 'two'))]]), !bulk(b).every(isCut) && shapeChips(bulk, (s) => edit((b) => bulk(b).forEach((i) => applyShape(i, s)))),
        !bulk(b).every(isCut) && slider({ l: 'Corners', id: 'corners', lo: 0, hi: 200, min: 0, max: 999, u: 'px', get: () => { const i = bulk(B())[0]; return i ? parseFloat(i.br) || 0 : 0; }, set: E1((b, v) => bulk(b).forEach((i) => { delete i.shape; delete i.cp; i.br = v + 'px'; })) }), !cuts && bulk(b).length > 0 && thick, !cuts && edgeOf('ew', 0)() > 0 && tint());
      const border = cuts && sec(['Border', sel.size ? (pl.length > 1 ? `${pl.length} pictures` : 'This picture') : 'Every picture'],
        thick, tint(),
        cuts && seg({ l: 'Edge', id: 'edges', opts: [['smooth', 'Smooth'], ['cut', 'Scissors'], ['torn', 'Torn']], tips: { smooth: 'Follows the image closely', cut: 'Straight cuts, like a magazine clipping', torn: 'A ragged paper edge' }, get: edgeOf('es', 'smooth'), set: (v) => edit((b) => bulk(b).forEach((i) => { i.es = v; if (!i.ew) i.ew = 6; line(i); })) }),
        cuts && slider({ l: 'Shadow', id: 'shadow', lo: 0, hi: 100, min: 0, max: 100, u: '%', get: edgeOf('sh', 0), set: E1((b, v) => bulk(b).filter(isCut).forEach((i) => { i.sh = v; })) }),
        sel.size > 0 && all.length > pl.length && btns([['Use this border on every picture', () => { const s = picked().find(isPic); edit((b) => M.pictures(b).forEach(({ it }) => ['ew', 'ec', 'es', 'sh'].forEach((k) => { if (s[k] == null) delete it[k]; else it[k] = s[k]; }))); toast('Every picture has this border now', 'Undo', undo); }]]));
      if (!P.length) {
        const slots = el('div', 'slots' + (all.length > 8 ? ' many' : '')); slots.dataset.c = 'slots'; slots.dataset.scrollOk = ''; all.forEach((p, n) => { const s = el('button', 'slot' + (p.it.img ? '' : ' empty'), p.it.img ? '' : String(n + 1)); s.dataset.id = p.it.id; if (isCut(p.it)) s.classList.add('whole'); if (p.it.img) s.style.cssText = thumbBg(p.it.img); s.title = `Picture ${n + 1}${p.it.img ? '' : ', empty'}. Click to open it, or drop an image here.`; s.setAttribute('aria-label', `Picture ${n + 1}`); s.onclick = () => { select([p.it.id]); goTab('Pics'); reveal(); }; slots.append(s); });
        const nt = M.tags(b).length, cap = Math.max(12, nt * 3, all.length + 6), where = () => S().where;
        const freq = () => { const b = B(), t = M.tags(b), h = t.map((x) => M.pictures(b).filter((p) => p.u === x.u).length), on = h.filter(Boolean).length; return on ? clamp(n0(t.length / on), 1, 6) : 6; };
        const many = sec('How many', slider({ l: 'Pictures', t: 'How many on the whole board', id: 'count', lo: 0, hi: cap, min: 0, max: 80, get: () => M.pictures(B()).length, set: E1((b, v) => M.setCount(b, n0(v), where())) }),
            slider({ l: 'One every', t: 'How often a tag gets a picture', id: 'every', lo: 1, hi: 6, min: 1, max: 12, u: 'tags', get: () => B().every || freq(), set: E1((b, v) => M.setEvery(b, n0(v), b.each || 1, where())) }),
            seg({ l: 'Each time', id: 'each', opts: [[1, '1'], [2, '2'], [3, '3']], get: () => B().each || 1, set: (v) => edit((b) => M.setEvery(b, b.every || freq(), v, where())) }),
            seg({ l: 'Where', id: 'where', opts: [['between', 'After'], ['letters', 'Inside'], ['both', 'Both']], tips: { between: 'After the words', letters: 'Inside the words, in place of a letter', both: 'After the words and inside them' }, get: where, set: (v) => { st.set({ where: v }); edit((b) => M.setEvery(b, b.every || freq(), b.each || 1, v)); } })), images = sec(['Images', all.length ? `${all.filter((p) => p.it.img).length} of ${all.length} filled` : ''], all.length ? slots : el('p', 'hint', 'No pictures on this board yet. Raise the count above to add some.'), btns([['Upload images', () => { q('#files').value = ''; q('#files').click(); }, 'plus']]), shelf(b, null));
        return cuts ? [border, images, shapeSec, many] : [many, images, all.length > 0 && shapeSec];
      }
      const i0 = pl[0], ids = pl.map((i) => i.id), well = el('div', 'well'), pad = el('div', 'pad' + (i0.img ? ' has' : '') + (isCut(i0) ? ' whole' : ''), i0.img ? '' : 'Drop an image here'); well.dataset.c = 'well'; if (i0.img) { pad.style.cssText = thumbBg(i0.img) + `;--x:${i0.px ?? 50}%;--y:${i0.py ?? 50}%`; if (!isCut(i0)) pad.title = 'Drag to choose what stays in view'; if (!isCut(i0)) pad.onpointerdown = (e) => { e.preventDefault(); settle(); pad.setPointerCapture(e.pointerId); const go = (m) => { const r = pad.getBoundingClientRect(), x = clamp((m.clientX - r.left) / r.width * 100, 0, 100), y = clamp((m.clientY - r.top) / r.height * 100, 0, 100); pad.style.setProperty('--x', x + '%'); pad.style.setProperty('--y', y + '%'); seqT = Date.now(); edit((b) => ids.forEach((id) => { const f = M.find(b, id); if (f) { f.it.px = x; f.it.py = y; } }), 'focus'); }; go(e); pad.onpointermove = go; pad.onpointerup = () => { pad.onpointermove = null; settle(); }; }; } else pad.onclick = () => pickFile(ids);
      const on = (fn) => E1((b, v) => picked(b).filter(isPic).forEach((i) => fn(i, v))), g = (p, d) => () => { const i = picked().find(isPic); return i ? i[p] ?? d : d; };
      well.append(pad, btns([[i0.img ? 'Replace image' : 'Upload image', () => pickFile(ids)], i0.img && !isCut(i0) && ['Match its shape', () => edit((b) => picked(b).filter(isPic).forEach((i) => { const p = picOf(i.img); if (p) i.w = i.h * p.w / p.h; }))], i0.img && isCut(i0) && ['Flip it over', () => edit((b) => picked(b).filter(isPic).forEach((i) => { i.flip = !i.flip; }))], i0.img && ['Remove image', () => { edit((b) => picked(b).filter(isPic).forEach((i) => { delete i.img; })); panel(true); }]]));
      return [sec(['Image', pl.length > 1 ? `${pl.length} pictures` : i0.img && picOf(i0.img) ? picOf(i0.img).name.slice(0, 26) : ''], well,
        i0.img && !isCut(i0) && slider({ l: 'Zoom', id: 'zoom', lo: 100, hi: 500, min: 10, max: 2000, u: '%', get: () => g('zoom', 1)() * 100, set: on((i, v) => { i.zoom = v / 100; }) }),
        i0.img && seg({ l: 'Fit', id: 'fit', opts: [['cut', 'Cutout'], ['cover', 'Fill'], ['contain', 'Whole']], tips: { cut: 'The image on its own, with the border following its outline', cover: 'Fills the picture box', contain: 'The whole image inside the picture box' }, get: () => { const i = picked().find(isPic); return !i ? '' : isCut(i) ? 'cut' : i.fit || 'cover'; }, set: (v) => { edit((b) => picked(b).filter((i) => isPic(i) && i.img).forEach((i) => { if (v === 'cut') { if (!isCut(i)) toCut(i, picOf(i.img)); i.zoom = 1; } else { i.fit = v; i.clear = false; } })); panel(true); } }),
        i0.img && !isCut(i0) && sw({ l: 'Flip', id: 'flip', get: g('flip', false), set: (v) => on((i) => { i.flip = v; })(v) }), i0.img && !isCut(i0) && i0.fit !== 'contain' && sw({ l: 'No colour behind it', id: 'clear', get: g('clear', false), set: (v) => on((i) => { i.clear = v; })(v) }), shelf(b, ids)), border, cuts && bulk(b).every(isCut) ? spot(b, pl, size('w')) : [cuts && spot(b, pl), shapeSec],
        i0.let && sec(null, btns([[`Turn back into the letter ${i0.let}`, () => { const f = M.find(b, i0.id), u = i0.u; edit((b) => { const x = M.find(b, i0.id); M.picToLetter(x.row, u, i0.id); }); sel = new Set(M.all(B()).filter((i) => i.u === u).map((i) => i.id)); panel(true); }]]))];
    },
    Colour(b, P) {
      const ids = () => (sel.size ? sel : null), every = () => !sel.size && S().everyBoard, C = M.colours(b, ids()), box = el('div'); box.dataset.c = 'colours'; if (!C.length) return [sec(null, el('p', 'hint', 'Nothing here has a colour of its own.'))]; if (!C.some((c) => c.key === act.col)) act.col = (C[1] && !sel.size ? C[1] : C[0]).key;
      const change = (key0, to) => { to = to.toLowerCase(); const from = key0.slice(-7), role = key0.slice(0, -8); if (from === to) return; act.col = role + ' ' + to; if (!every()) { edit((b) => M.recolour(b, from, to, ids(), role)); return; } const list = []; docs.forEach((d) => { ['D', ...Object.keys(d.v).filter((v) => v !== 'D')].forEach((v) => { const n = clone(board(d.id, v)), was = JSON.stringify(n); if (M.recolour(n, from, to, null, role)) { list.push({ K: d.id + '/' + v, had: !!d.v[v], before: was }); put(d.id, v, n); } }); }); past.push({ list, sel: [] }); future.length = 0; draw(); thumbs(); toast(`Changed on ${new Set(list.map((l) => l.K.split('/')[0])).size} boards`, 'Undo', undo); };
      const start = new Map(); const rows = () => { const C = M.colours(B(), ids()); box.textContent = ''; const group = {}; C.forEach((c) => { const g = group[c.role] ||= (() => { const e = el('div', 'cpart', `<span>${c.role}</span><div></div>`); if (C.filter((x) => x.role === c.role).length > 1) e.classList.add('many'); box.append(e); return e.lastChild; })(); const r = el('div', 'crow' + (c.key === act.col ? ' on' : ''), `<input type="color" value="${c.hex}" aria-label="${c.role}"><input type="text" value="${c.hex}" aria-label="${c.role} as a hex value" spellcheck="false" maxlength="7">`), [sw0, hx] = qa('input', r); r.dataset.hex = c.hex; r.dataset.part = c.role;
        r.onclick = (e) => { act.col = c.key; qa('.crow', box).forEach((x) => x.classList.toggle('on', x === r)); }; sw0.onpointerdown = () => settle(); sw0.oninput = () => { hx.value = sw0.value; if (every()) return; seqT = Date.now(); panels.busy = true; edit((b) => M.recolour(b, c.hex, sw0.value, ids(), c.role), 'colour' + c.key); act.col = c.role + ' ' + sw0.value; }; sw0.onchange = () => { panels.busy = false; if (every()) change(c.key, sw0.value); settle(); panel(true); }; hx.onchange = () => { let v = hx.value.trim(); if (!v.startsWith('#')) v = '#' + v; if (/^#[0-9a-f]{3}$/i.test(v)) v = '#' + [...v.slice(1)].map((x) => x + x).join(''); if (/^#[0-9a-f]{6}$/i.test(v)) { change(c.key, v); panel(true); } else { hx.value = c.hex; toast('Type a colour as six characters, like #f47f97'); } }; hx.onkeydown = (e) => { if (e.key === 'Enter') hx.blur(); }; r.title = c.role + ', used ' + c.n + (c.n > 1 ? ' times' : ' time'); g.append(r); }); }; rows(); let last = C.map((c) => c.key + c.n).join(); live.push(() => { if (panels.busy) return; const n = M.colours(B(), ids()).map((c) => c.key + c.n).join(); if (n !== last) { last = n; rows(); } });
      const pal = el('div', 'pal'); pal.dataset.c = 'palette'; [['#ffffff', 'White'], ['#f2f1f8', 'Neutral 050'], ['#c9c9d4', 'Neutral 400'], ['#7b7b86', 'Neutral 550'], ['#38383d', 'Neutral 600'], ['#1d1d21', 'Neutral 700'], ['#040405', 'Neutral 900'], ['#01f76c', 'Babylon 100'], ['#077938', 'Babylon 400'], ['#9090f7', 'Bloom 100'], ['#301687', 'Bloom 200'], ['#f47f97', 'Xoxo 100'], ['#d2142a', 'Xoxo 200'], ['#dfec90', 'Juice 100'], ['#849906', 'Juice 200'], ['#d236fd', 'Barney 100'], ['#5c1071', 'Barney 200'], ['#2a2a2f', 'Card grey']].forEach(([h, n]) => { const x = el('button'); x.style.background = h; x.title = `${n} ${h}`; x.setAttribute('aria-label', n); x.onclick = () => { settle(); change(act.col, h); panel(true); }; pal.append(x); });
      const bgs = !sel.size && b.bg.match(/^#/) && null;
      return [sec([P.length ? 'Colours here' : 'Colours in this frame', 'Each part has its own'], box), sec('Site colours', el('span', 'hint', 'Pick one to replace the highlighted colour.'), pal), !P.length && sec(null, sw({ l: 'Change it on every board', id: 'every-board', get: () => S().everyBoard, set: (v) => st.set({ everyBoard: v }) })),
        P.length > 0 && sec(null, slider({ l: 'Opacity', id: 'opacity', lo: 0, hi: 100, min: 0, max: 100, u: '%', get: () => { const i = picked()[0]; return i ? (i.op ?? 1) * 100 : 100; }, set: E1((b, v) => picked(b).forEach((i) => { i.op = v / 100; })) }))];
    },
  };
  function shelf(b, ids) {
    const use = (id) => { if (ids) { edit((b) => ids.forEach((i) => { const f = M.find(b, i); if (f) setImg(f.it, id); })); panel(true); } else { const e = M.pictures(B()).find((q0) => !q0.it.img); if (e) { edit((b) => setImg(M.find(b, e.it.id).it, id)); panel(true); } else toast('Every picture is filled. Drag this on to one to replace it.'); } };
    const own = [...pics.values()].sort((p, c) => (c.t || 0) - (p.t || 0)), cut = ids || M.pictures(b).some((p) => isCut(p.it)) ? Object.entries(ART).map(([id, a]) => ({ id, name: a.name, a: true })) : []; if (!own.length && !cut.length) return null;
    const row = (list, key) => { const s = el('div', 'part'); s.dataset.c = key; list.forEach((p) => { const x = el('button', 'slot'); x.style.cssText = thumbBg(p.id); x.dataset.img = p.id; if (p.a) x.classList.add('whole'); x.title = p.name; x.setAttribute('aria-label', p.name); x.draggable = true; x.ondragstart = (e) => { shelfDrag = p.id; e.dataTransfer.setData('text/plain', p.name); }; x.onclick = () => use(p.id); s.append(x); }); return s; };
    const w = el('div', ids ? 'shelf' : 'shelf all'), strip = el('div', 'slots strip'); strip.dataset.scrollOk = ''; strip.tabIndex = -1; strip.style.marginTop = '6px'; strip.onscroll = () => { shelfAt = strip.scrollLeft; }; if (own.length) strip.append(row(own, 'shelf')); if (cut.length) strip.append(row(cut, 'art'));
    w.append(el('span', 'hint', `${own.length && cut.length ? 'Uploads and cutouts' : own.length ? 'Your uploads' : 'Cutouts'}: ${ids ? 'click one to use it here' : 'drag one on to a picture'}`), strip); requestAnimationFrame(() => { strip.scrollLeft = shelfAt; }); return w;
  }
  let shelfAt = 0;

  // ---------- left: boards and layers
  function lists() {
    const h = q('#paneBoards'), y = h.scrollTop; h.textContent = ''; const item = (d) => { const r = el('button', 'bd', `<span class="th"><div></div></span><span class="tx"><b>${esc(d.no)}</b>${esc(d.name)}</span>`); r.dataset.b = d.id; r.setAttribute('aria-current', String(d.id === S().board)); r.onclick = () => { open(d.id); document.body.classList.remove('showside'); }; return r; };
    const D = [...docs.values()], copies = D.filter((d) => !ORIG.has(d.id)).sort((p, c) => (c.made || 0) - (p.made || 0)), rec = NOW.map((n) => docs.get(n)).filter(Boolean), old = D.filter((d) => ORIG.has(d.id) && !NOW.includes(d.id)).reverse();
    if (copies.length) h.append(el('h3', '', 'Your copies'), ...copies.map(item)); h.append(el('h3', '', 'Current boards'), ...rec.map(item)); const o = el('details', '', `<summary>Earlier rounds (${old.length})${ic('down')}</summary>`); o.append(...old.map(item)); o.open = !!S().oldOpen || old.some((d) => d.id === S().board); o.ontoggle = () => { st.set({ oldOpen: o.open }); }; h.append(o); h.scrollTop = y; thumbs();
  }
  let io = null;
  function thumbs() { if (io) io.disconnect(); io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { io.unobserve(e.target); thumb(e.target); } }), { root: null, rootMargin: '200px' }); qa('.bd').forEach((r) => io.observe(r)); }
  function thumb(r) { const d = docs.get(r.dataset.b); if (!d) return; const b = board(d.id, 'D'), i = q('.th>div', r), k = 72 / b.W; q('.th', r).style.background = b.bg; i.style.cssText = `width:${b.W}px;height:${b.H}px;transform:scale(${k})`; i.innerHTML = E.html(b, url); }
  const thumbNow = () => { const r = q(`.bd[data-b="${CSS.escape(S().board)}"]`); if (r && S().dev === 'D') thumb(r); };
  let laySig = '';
  function layers() {
    const h = q('#paneLayers'); if (h.hidden) return; const b = B(), sg = JSON.stringify([b.rows.map((r) => [r.id, r.y, r.loose ? 1 : 0, r.items.map((i) => [i.id, i.s, i.off, i.lock, i.let, i.gid, !!i.img])]), b.free.map((i) => [i.id, i.s, i.off, i.lock])]) + ver() + S().board; const mark = () => qa('.lay', h).forEach((r) => { r.setAttribute('aria-current', String(r._ids.length > 0 && r._ids.every((i) => sel.has(i)))); });
    if (sg === laySig) { mark(); return; } laySig = sg; const y = h.scrollTop; h.textContent = '';
    const row = (ids, label, icon, cls) => { const f = ids.map((i) => M.find(b, i).it), off = f.every((i) => i.off), lk = f.every((i) => i.lock), r = el('div', 'lay ' + (cls || '') + (off ? ' off' : '')), m = el('button', 'row', (icon ? ic(icon) : '') + `<span>${esc(label)}</span>`); r._ids = ids; m.onclick = (e) => { select(ids, { add: e.shiftKey }); if (!off) reveal(); }; m.ondblclick = () => { const t = f.find(isText); if (t && !off) startText(t.id); }; r.append(m); const tg = (on, a, c, k, l1, l2) => { const x = el('button', 'ib' + (on ? ' on' : ''), ic(on ? a : c)); x.title = on ? l1 : l2; x.setAttribute('aria-label', x.title); x.onclick = () => { edit((b) => ids.forEach((i) => { const z = M.find(b, i).it; if (on) delete z[k]; else z[k] = 1; })); }; r.append(x); }; tg(lk, 'lock', 'unlock', 'lock', 'Unlock', 'Lock'); tg(off, 'eyeoff', 'eye', 'off', 'Show', 'Hide'); return r; };
    const line = (r, n) => { const us = []; r.items.forEach((i) => { const l = us[us.length - 1]; if (l && l.u === i.u) l.ids.push(i.id); else us.push({ u: i.u, ids: [i.id] }); }); if (r.loose && us.length === 1) { h.append(row(us[0].ids, nameOf(b, us[0].ids), isText(r.items[0]) ? 'text' : 'pic')); return; } if (n) h.append(row(r.items.map((i) => i.id), n, null, 'head')); us.forEach((u) => h.append(row(u.ids, nameOf(b, u.ids), u.ids.some((i) => isText(M.find(b, i).it)) ? 'text' : 'pic', 'in'))); };
    [...b.rows].filter((r) => !r.loose).sort((p, c) => p.y - c.y).forEach((r, n) => line(r, `Line ${n + 1}`)); const lr = b.rows.filter((r) => r.loose), fr = b.free.filter((i) => !i.dec), dc = b.free.filter((i) => i.dec); if (lr.length || fr.length) h.append(el('h3', '', 'Loose pieces')); lr.forEach((r) => line(r)); fr.forEach((i) => h.append(row([i.id], nameOf(b, [i.id]), isText(i) ? 'text' : isPic(i) ? 'pic' : 'shape')));
    if (dc.length) { const d = el('details', '', `<summary>Background lines and shapes (${dc.length})${ic('down')}</summary>`); d.open = !!S().decOpen; d.ontoggle = () => st.set({ decOpen: d.open }); d.append(...dc.map((i) => row([i.id], nameOf(b, [i.id]), i.h < 8 || i.w < 8 ? 'line' : 'shape'))); h.append(d); } h.scrollTop = y; mark();
  }

  // ---------- the tag strip: one chip per piece of text, opened and closed from the top bar
  let traySig = '';
  function tray(force) {
    const h = q('#tray'), b = B(), all = M.pieces(b), big = all.filter((p) => !p.small), few = all.filter((p) => p.small), fold = few.length > 3 && big.length > 0, P = fold ? [...big, ...(S().small ? few : [])] : all, D = board(S().board, 'D'); q('#tagsN').textContent = fold ? big.length : all.length; const open = !!S().tray; q('#tagsBtn').setAttribute('aria-expanded', String(open)); h.hidden = !open; if (!open) return;
    const mark = () => qa('.chip[data-u]', h).forEach((c) => { c.classList.toggle('on', picked(b).some((i) => i.u === c.dataset.u)); }), cut = D.cut || [], sg = S().board + ver() + JSON.stringify([fold && few.length, P.map((p) => p.u), cut.map((c) => c.u)]);
    if (!force && sg === traySig) { qa('.chip[data-u] input', h).forEach((i, n) => { if (document.activeElement !== i && P[n] && i.value !== P[n].s) { i.value = P[n].s; i.size = Math.max(3, P[n].s.length); } }); mark(); return; } traySig = sg;
    const y = h.scrollTop; h.textContent = ''; const upper = P.length && P.filter((p) => !p.small).every((p) => p.s === p.s.toUpperCase());
    const chip = (p) => {
      const c = el('span', 'chip' + (p.small ? ' small' : ''), `<input aria-label="Tag text" spellcheck="false"><button type="button" aria-label="Take out ${esc(p.s)}" title="Take out">${ic('x')}</button>`), i = q('input', c), up = p.s === p.s.toUpperCase() && /\p{L}/u.test(p.s); c.dataset.u = p.u; i.value = p.s; i.size = Math.max(3, p.s.length);
      i.onfocus = () => { settle(); const f = M.all(B()).find((x) => x.u === p.u && !x.off); if (f) { select(unitOf(B(), f.id), { tab: false }); reveal(); } }; i.onblur = () => { settle(); if (!i.value.trim()) cut1(p.u); };
      i.oninput = () => { let v = i.value; if (up && v !== v.toUpperCase()) { const at = i.selectionStart; v = v.toUpperCase(); i.value = v; i.setSelectionRange(at, at); } i.size = Math.max(3, v.length); edit((b) => M.setPiece(b, p.u, v), 'chip' + p.u, { all: true }); };
      i.onkeydown = (e) => { if (e.key === 'Enter') { e.preventDefault(); const a = qa('.chip input', h); (a[a.indexOf(i) + 1] || i).focus(); } else if (e.key === 'Backspace' && !i.value) { e.preventDefault(); cut1(p.u); } };
      q('button', c).onclick = () => cut1(p.u); h.append(c);
    }; P.filter((p) => !fold || !p.small).forEach(chip);
    const a = el('span', 'chip add', `<input aria-label="Add a tag" placeholder="Add a tag" spellcheck="false"><button type="button" aria-label="Add this tag" title="Add">${ic('plus')}</button>`), ai = q('input', a), add = () => { const s = ai.value.trim(); if (!s) { ai.focus(); return; } settle(); const u = M.uid('u'); edit((b) => M.addPiece(b, upper ? s.toUpperCase() : s, u), null, { all: true }); drawNow(); tray(true); const f = M.all(B()).find((x) => x.u === u); if (f) { select([f.id], { tab: false }); reveal(); } q('.chip.add input', h).focus(); };
    ai.onkeydown = (e) => { if (e.key === 'Enter') { e.preventDefault(); add(); } }; q('button', a).onclick = add; h.append(a);
    cut.forEach((c) => { const x = el('button', 'chip out', ic('plus') + `<span>${esc(c.s || 'Empty')}</span>`); x.title = 'Bring it back'; x.setAttribute('aria-label', 'Bring back ' + c.s); x.onclick = () => { settle(); edit((b) => M.uncut(b, c.u, c.s), null, { all: true }); }; h.append(x); });
    if (fold) { const t = el('button', 'chip fold', `${few.length} small labels${ic('down')}`); t.type = 'button'; t.setAttribute('aria-expanded', String(!!S().small)); t.onclick = () => { settle(); st.set({ small: !S().small }); tray(true); q('.chip.fold', h).focus(); }; h.append(t); if (S().small) few.forEach(chip); }
    h.scrollTop = y; mark();
  }
  function cut1(u) { settle(); if (!M.pieces(B()).some((p) => p.u === u)) return; edit((b) => M.cutPiece(b, u), null, { all: true }); }
  const toggleTray = () => { st.set({ tray: !S().tray }); tray(true); if (S().tray) { const i = q('.chip input'); if (i) i.blur(); } };
  q('#tagsBtn').onclick = toggleTray;

  // ---------- opening boards and sizes
  function open(id, v) { endText(); settle(); sel = new Set(); lastSel = 0; hover = null; const p = { board: id }; if (v) { p.dev = v[0]; if (v[1]) p['take' + v[0]] = v[1]; } st.set(p); chrome(); fit('width'); drawNow(); panel(true); }
  function take(t) { endText(); sel = new Set(); lastSel = 0; st.set({ ['take' + S().dev]: t }); drawNow(); panel(true); }
  function chrome() { const d = doc(); q('#boardNo').textContent = d.no; q('#boardName').textContent = d.name; qa('.bd').forEach((r) => r.setAttribute('aria-current', String(r.dataset.b === d.id))); qa('#devSeg button').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.dev === S().dev))); document.body.classList.toggle('showcols', !!S().grid); }
  q('#devSeg').onclick = (e) => { const b = e.target.closest('button'); if (b) open(S().board, b.dataset.dev === 'D' ? 'D' : b.dataset.dev + S()['take' + b.dataset.dev]); };
  q('#undo').onclick = undo; q('#redo').onclick = redo; q('#showSide').onclick = () => document.body.classList.add('showside'); q('.side [data-collapse]').addEventListener('click', (e) => { if (document.body.classList.contains('showside')) { e.stopPropagation(); document.body.classList.remove('showside'); } });

  // ---------- menus
  let menuFrom = null;
  function menu(btn, items) {
    const was = menuFrom === btn; closeMenu(); if (was) return; menuFrom = btn; btn.setAttribute('aria-expanded', 'true'); const m = el('div', 'menu'); m.setAttribute('role', 'menu'); items.forEach((i) => { if (!i) return; if (i === '-') { m.append(el('hr')); return; } if (i.sw) { m.append(sw({ l: i.l, id: i.id, get: i.get, set: i.set })); return; } const b = el('button', 'row', (i.ic ? ic(i.ic) : '') + `<span>${esc(i.l)}</span>` + (i.k ? `<i>${esc(i.k)}</i>` : '')); b.setAttribute('role', 'menuitem'); b.disabled = !!i.off; b.onclick = () => { closeMenu(); i.fn(); }; m.append(b); });
    document.body.append(m); const r = btn.getBoundingClientRect(); m.style.left = clamp(r.left, 8, innerWidth - m.offsetWidth - 8) + 'px'; m.style.top = r.bottom + 6 + 'px'; const f = q('button,input', m); if (f) f.focus({ preventScroll: true });
    m.onkeydown = (e) => { if (e.key !== 'ArrowDown' && e.key !== 'ArrowUp') return; e.preventDefault(); const a = qa('button:not(:disabled),input', m), n = a.indexOf(document.activeElement); a[(n + (e.key === 'ArrowDown' ? 1 : a.length - 1)) % a.length].focus(); };
  }
  function closeMenu(back) { const m = q('.menu'); if (m) m.remove(); if (menuFrom) { menuFrom.setAttribute('aria-expanded', 'false'); if (back) menuFrom.focus(); } menuFrom = null; }
  addEventListener('pointerdown', (e) => { if (!e.target.closest('.menu,[aria-haspopup]')) closeMenu(); }, true);
  q('#viewMenu').onclick = (e) => menu(e.currentTarget, [{ l: 'Fit the width', fn: () => fit('width') }, { l: 'Fit the whole board', fn: () => fit('all') }, { l: 'Actual size', k: 'Ctrl 0', fn: () => fit('one') }, { l: 'Zoom in', k: 'Ctrl +', fn: () => zoomAt(1.25) }, { l: 'Zoom out', k: 'Ctrl -', fn: () => zoomAt(0.8) }, '-', { sw: 1, l: 'Snap while dragging', id: 'snap', get: () => S().snap, set: (v) => st.set({ snap: v }) }, { sw: 1, l: 'Show the columns', id: 'grid', get: () => S().grid, set: (v) => { st.set({ grid: v }); chrome(); } }]);
  q('#addMenu').onclick = (e) => menu(e.currentTarget, [{ l: 'Words', ic: 'text', fn: act.addText }, { l: picked().some(isText) ? 'Picture after these words' : 'Picture', ic: 'pic', fn: act.addPic }, { l: 'Shape', ic: 'shape', fn: () => act.addShape() }, { l: 'Line', ic: 'line', fn: () => act.addShape(true) }, '-', { l: 'Upload images', ic: 'plus', fn: () => { q('#files').value = ''; q('#files').click(); } }]);
  q('#boardMenu').onclick = (e) => { const d = doc(), own = !ORIG.has(d.id), changed = Object.keys(d.v).length > 0; menu(e.currentTarget, [{ l: 'Duplicate this board', ic: 'copy', fn: dupBoard }, !own && { l: 'Back to the canvas version', ic: 'back', off: !changed, fn: resetBoard }, own && { l: 'Delete this copy', ic: 'trash', fn: delBoard }]); };
  function dupBoard() { const d = doc(), id = 'x' + M.uid(''), n = [...docs.values()].filter((x) => x.base === d.base && !ORIG.has(x.id)).length; docs.set(id, { id, no: d.no.replace(/ copy.*$/, '') + ' copy' + (n ? ' ' + (n + 1) : ''), name: d.name, base: d.base, made: Date.now(), t: Date.now(), v: { D: clone(board(d.id, 'D')), ...clone(d.v) } }); dirty(id); st.set({ board: id }); lists(); open(id); toast('Duplicated. You are on the copy now.'); }
  function resetBoard() { const d = doc(), keep = clone(d); d.v = {}; d.t = Date.now(); [...cache.keys()].filter((k) => k.startsWith(d.id + '/')).forEach((k) => cache.delete(k)); dirty(d.id); open(d.id); thumbNow(); toast('Back to the canvas version', 'Undo', () => { d.v = keep.v; d.t = Date.now(); cache.clear(); dirty(d.id); open(d.id); }); }
  function delBoard() { const d = doc(); docs.delete(d.id); const t = Date.now(); gone.set(d.id, t); ls.set(LS + d.id, { id: d.id, t, del: true }); dirty(d.id); st.set({ board: d.base }); lists(); open(d.base); toast('Copy deleted', 'Undo', () => { d.t = Date.now(); gone.delete(d.id); docs.set(d.id, d); dirty(d.id); lists(); open(d.id); }); }

  // ---------- comments: claude.ai draws the pins, the box to type in and the list; this only says what each one is stuck to
  const cm = { on: false, api: null, ui: null, list: [], open: null };
  const pinName = (d, v, id) => `${docs.get(d).no} ${NM[v]}, ${what(d, v, id)} [${d}/${v}/${id}]`, unspot = (a) => { const m = /\[([^\]/]+)\/([^\]/]+)\/([^\]]+)\]$/.exec(a || ''); return m && docs.has(m[1]) ? { d: m[1], v: m[2], id: m[3] } : null; };
  function what(d, v, id) { if (id[0] === '@') return 'the space here'; const f = M.find(board(d, v), id), i = f && f.it; if (!i) return 'the board'; if (isText(i)) return `"${i.s.slice(0, 40)}"`; if (i.k !== 'p') return i.role || 'a shape'; const p = i.img && picOf(i.img); return 'picture' + (p && p.name ? ' ' + String(p.name).slice(0, 40) : ''); }
  function pinAt(a) { // where a comment's pin goes now, or nowhere while its board is not showing
    const u = unspot(a); if (!u || u.d !== S().board || !full.hidden) return null; const f = frames.find((x) => x.dataset.v === u.v); if (!f) return null; const b = board(u.d, u.v); let x, y;
    if (u.id[0] === '@') [x, y] = u.id.slice(1).split(',').map(Number); else { const n = M.find(b, u.id) && M.placed(b, u.id); if (!n) return null; x = n.cx + n.w / 2; y = n.cy - n.h / 2; }
    const R = stage.getBoundingClientRect(), px = view.x + (x + f._x) * view.z, py = view.y + y * view.z; if (px < -4 || py < -4 || px > R.width + 4 || py > R.height + 4) return null; return { x: R.left + clamp(px, 0, R.width) + scrollX, y: R.top + clamp(py, 0, R.height) + scrollY };
  }
  let pinT = 0; const pins = () => { if (cm.api && !pinT && (cm.list.length || cm.open)) pinT = requestAnimationFrame(() => { pinT = 0; const m = {}; cm.list.forEach((t) => { const p = pinAt(t.anchor); if (p) m[t.id] = p; }); if (cm.open) m.composer = pinAt(cm.open); try { cm.api.placed(m); } catch (e) {} }); };
  async function comment(e) { // stuck to the piece under the pointer, or to the selection
    if (!cm.api) return; const f = e ? frames.find((x) => { const p = toB(e, x), b = board(S().board, x.dataset.v); return p.x >= 0 && p.x <= b.W && p.y >= 0 && p.y <= b.H; }) : frameNow(); if (!f) return; const v = f.dataset.v; if (v !== ver()) take(v[1]);
    let id, at; if (e) { const p = toB(e); id = hit(p, true) || `@${n0(p.x)},${n0(p.y)}`; at = { x: e.clientX + scrollX, y: e.clientY + scrollY }; } else { const i = first(); if (!i) return; id = i.it.id; }
    const a = pinName(S().board, v, id); if (!e) { reveal(); at = pinAt(a); } if (!at) return; try { const r = await cm.api.compose(a, at); cm.open = r && r.opened ? a : null; } catch (x) { cm.open = null; toast('Comments are not available right now'); }
  }
  const comments = () => { const b = q('#commentBtn'); if (b.hidden) return; if (cm.ui) { const was = cm.on; cm.ui.set({ open: !was }).catch(() => {}); if (!was) toast('Click anything on the board to comment on it'); } else if (sel.size) comment(); else toast('Pick something on the board first, then press Comment'); };
  const mode = (on) => { cm.on = on; if (!on) cm.list = []; stage.classList.toggle('talk', on); if (on) { endText(); select([]); } hover = null; q('#commentBtn').setAttribute('aria-pressed', String(on)); overlay(); };
  stage.addEventListener('pointerdown', (e) => { if (!cm.on || space || e.button || e.pointerType === 'touch' && pts.size) return; e.stopImmediatePropagation(); e.preventDefault(); closeMenu(); }, true);
  stage.addEventListener('click', (e) => { if (!cm.on || space) return; e.stopImmediatePropagation(); comment(e); }, true);
  stage.addEventListener('dblclick', (e) => { if (cm.on) e.stopImmediatePropagation(); }, true);
  q('#commentBtn').onclick = comments;
  async function talk() {
    if (!window.claude || !window.claude.use) return; const btn = q('#commentBtn'), get = (n) => window.claude.use(n).catch(() => null), [api, ui] = await Promise.all([get('comments'), get('ui')]); if (!api || !api.customAnchors) return;
    try { cm.api = await api.customAnchors({ mode, threads: (l) => { cm.list = l; if (!l.length) cm.api && cm.api.placed({}); pins(); }, composing: (o) => { if (!o) cm.open = null; pins(); }, reveal: (id) => { const t = cm.list.find((x) => x.id === id), u = t && unspot(t.anchor); if (!u) return; if (u.d !== S().board || u.v !== ver()) open(u.d, u.v); if (u.id[0] !== '@' && M.find(B(), u.id)) { const keep = sel; sel = new Set([u.id]); reveal(); sel = keep; } overlay(); }, move: (id, at) => { const e = { clientX: at.x - scrollX, clientY: at.y - scrollY }, p = toB(e), b = B(); if (p.x < 0 || p.y < 0 || p.x > b.W || p.y > b.H) return null; const i = hit(p, true) || `@${n0(p.x)},${n0(p.y)}`; return { anchor: pinName(S().board, ver(), i), at }; } }); } catch (e) { return; }
    btn.hidden = false; if (ui && ui.comment) try { cm.ui = await ui.comment({ at: btn, change: (s) => { btn.hidden = !s; if (!s) return; q('.n', btn).textContent = s.count || ''; btn.disabled = !!s.disabled; btn.title = s.disabled || 'Comment on anything on the board (C)'; } }); } catch (e) { cm.ui = null; } pins();
  }

  // ---------- full screen: the board alone at the size of his window, scrolling like the page
  const full = q('#full');
  function fullDraw() { const w = q('#fullScroll').clientWidth || innerWidth, dev = w < 600 ? 'P' : w < 1024 ? 'T' : 'D', show = RP.prep(board(S().board, dev === 'D' ? 'D' : dev + S()['take' + dev]), playable() ? playing() : ''), b = show.b, k = w / b.W, f = q('#fullBoard'); full.dataset.v = dev; q('#fullPage').style.height = b.H * k + 'px'; q('#fullPage').style.minHeight = '100%'; q('#fullPage').style.background = full.style.background = b.bg; f.style.cssText = `width:${b.W}px;height:${b.H}px;transform:scale(${k})`; f.innerHTML = E.html(b, url); if (stopPlay) { stopPlay(); stopPlay = null; } if (playable() && playing()) stopPlay = RP.start({ root: f, page: q('#fullPage'), scroll: q('#fullScroll'), b: clone(b), hide: show.hide, k, key: playing(), img: url }); playBar(); }
  let stopPlay = null; const playable = () => RP.list(doc().base).length > 0, playing = (d = doc()) => (d.play != null ? d.play : RP.first(d.base)), setPlay = (k) => { const d = doc(); if (k || RP.first(d.base)) d.play = k; else delete d.play; d.t = Date.now(); dirty(d.id); refresh(); };
  function playBar() { const r = q('#fullPlay'); r.hidden = !playable(); r.textContent = ''; if (r.hidden) return; [{ k: '', name: 'Still' }, ...RP.list(doc().base)].forEach((x) => { const e = el('button', '', esc(x.name)); e.dataset.v = x.k; e.setAttribute('aria-pressed', String(playing() === x.k)); e.onclick = () => { setPlay(x.k); fullDraw(); q(`#fullPlay [data-v="${x.k}"]`).focus({ preventScroll: true }); }; r.append(e); }); }
  function enterFull() { endText(); closeMenu(); full.hidden = false; fullDraw(); q('#fullScroll').scrollTop = 0; quiet(); q('#fullExit').focus({ preventScroll: true }); try { const p = full.requestFullscreen && full.requestFullscreen(); if (p) p.then(fullDraw).catch(() => {}); } catch (e) {} }
  function exitFull() { full.hidden = true; if (stopPlay) { stopPlay(); stopPlay = null; } q('#fullBoard').textContent = ''; if (document.fullscreenElement) document.exitFullscreen().catch(() => {}); q('#fullBtn').focus({ preventScroll: true }); }
  let qt; const quiet = () => { full.classList.remove('quiet'); clearTimeout(qt); qt = setTimeout(() => { full.classList.add('quiet'); if (document.activeElement === q('#fullExit')) document.activeElement.blur(); }, 2200); }; full.onpointermove = quiet;
  q('#fullBtn').onclick = enterFull; q('#fullExit').onclick = exitFull; document.addEventListener('fullscreenchange', () => { if (!document.fullscreenElement && !full.hidden) exitFull(); }); addEventListener('resize', () => { if (!full.hidden) fullDraw(); });

  // ---------- send back: the finished board goes in the outbox, the note is what he pastes in the chat
  const NM = { D: 'desktop', TA: 'tablet A', TB: 'tablet B', TC: 'tablet C', PA: 'phone A', PB: 'phone B', PC: 'phone C' };
  const pack = () => { const d = doc(), vs = [...new Set(['D', ...Object.keys(d.v)])], used = new Set(); const out = vs.map((v) => { const b = board(d.id, v); M.all(b).forEach((i) => i.img && used.add(i.img)); return { v, name: NM[v], W: b.W, H: b.H, bg: b.bg, html: E.html(b, Object.assign((i) => 'image:' + i, { edge: url.edge })), board: b }; }); return { id: d.id, base: d.base, no: d.no, name: d.name, play: playing(d) || null, t: Date.now(), versions: out, images: [...used].map((i) => { const p = picOf(i) || {}; return { id: i, name: p.name, asset: p.asset || null, art: !!ART[i] }; }) }; };
  q('#sendBtn').onclick = async () => {
    endText(); flushLocal(); const p = pack(), names = p.versions.map((v) => v.name).join(', '), changed = Object.keys(doc().v).length; let ok = false; const btn = q('#sendBtn'); btn.disabled = true; btn.textContent = 'Sending';
    if (db && dbReady) { try { await syncPics(); await db.doc('outbox/' + p.id).set({ id: p.id, no: p.no, t: p.t, json: JSON.stringify(pack()) }); ok = true; } catch (e) {} } btn.disabled = false; btn.textContent = 'Send';
    const note = `Rebus composer: put board ${p.no} on the Rebus section canvas.\nVersions: ${names}.${changed ? '' : ' Nothing on it has changed yet.'}${p.play ? `\nInteraction: ${RP.list(doc().base).find((x) => x.k === p.play).name}.` : ''}${p.images.length ? `\nImages used: ${p.images.length}.` : ''}`; Tool.send('Send board ' + p.no, ok ? note + `\nSaved in the tool as outbox/${p.id}.` : note + `\n\n${JSON.stringify({ id: p.id, base: p.base, no: p.no, play: p.play, versions: p.versions.map(({ v, board }) => ({ v, board })) })}`);
  };

  // ---------- start
  Tool.shell(st); Tool.tabs(st); q('#mainTabs').addEventListener('click', () => { settle(); setTimeout(() => panel(true)); }); q('#leftTabs').addEventListener('click', () => setTimeout(() => { laySig = ''; layers(); }));
  window.RC = { S, st, docs, B, board, edit, open, select, act, get sel() { return sel; }, view, frames: () => frames, toS, undo, redo, fit, fill, pics, past, edges, drawNow, derive: M.derive, startText, pack, ver, cm };
  chrome(); const go = () => { E.reset(); cache.clear(); lists(); fit('width'); frames.forEach((f) => { f._m = null; }); drawNow(); panel(true); document.body.dataset.ready = '1'; };
  Promise.race([Promise.all(['400 40px Satoshi', '500 40px Satoshi', '700 40px Satoshi', '400 40px "Instrument Serif"', '400 40px UnifrakturMaguntia', '400 40px Anton'].map((f) => document.fonts.load(f)).concat(readArt())), new Promise((r) => setTimeout(r, 2500))]).catch(() => {}).then(() => { go(); document.fonts.addEventListener('loadingdone', () => { E.reset(); cache.clear(); draw(); }); connect(); talk(); });
})();
