/* Keeps the whole file, the way the editor writes it: in this browser at once, and beside the page a few seconds later, where Claude can open the same file. Nothing is rebuilt from a list and nothing is changed on the way in. */
window.BoardKeep = (function () {
  var NAME = 'cs3-flat-board', ask = function (r) { return new Promise(function (ok, no) { r.onsuccess = function () { ok(r.result); }; r.onerror = function () { no(r.error); }; }); }, opened = null;
  function db() { return opened || (opened = new Promise(function (ok, no) { var r = indexedDB.open(NAME, 1); r.onupgradeneeded = function () { r.result.createObjectStore('now'); r.result.createObjectStore('copies'); }; r.onsuccess = function () { ok(r.result); }; r.onerror = function () { no(r.error); }; })); }
  async function get(k) { return ask((await db()).transaction('now').objectStore('now').get(k)); }
  async function put(k, v) { return ask((await db()).transaction('now', 'readwrite').objectStore('now').put(v, k)); }
  async function editor() { if (!(await indexedDB.databases()).some(function (d) { return d.name === 'open-pencil-recovery'; })) return null; return ask(indexedDB.open('open-pencil-recovery')); }
  async function bytes(d, id, from) { var v = await ask(d.transaction(from || 'fig').objectStore(from || 'fig').get(id)); return v ? new Uint8Array(await new Response(v).arrayBuffer()) : null; }
  function to64(b) { var t = ''; for (var i = 0; i < b.length; i += 8192) t += String.fromCharCode.apply(null, b.subarray(i, i + 8192)); return btoa(t); }
  function from64(t) { var s = atob(t), b = new Uint8Array(s.length); for (var i = 0; i < s.length; i++) b[i] = s.charCodeAt(i); return b; }
  // the editor makes the copy, this keeps it under one name, and an older one every few minutes
  async function save(s) { await s.persistRecoveryNow(); var d = await editor(), id = s.getRecoveryId(), b = d && await bytes(d, id), c = d && await bytes(d, id, 'cover').catch(function () { return null; }); if (d) d.close(); if (!b) return null; var at = Date.now(); await put('file', { fig: b, at: at }); var t = (await db()).transaction('copies', 'readwrite').objectStore('copies'), keys = await ask(t.getAllKeys()); if (!keys.length || at - keys[keys.length - 1] > 180000) { t.put({ fig: b, cover: c }, at); keys.slice(0, Math.max(0, keys.length - 19)).forEach(function (k) { t.delete(k); }); } return { fig: b, at: at }; }
  // ---- beside the page, for Claude and for his other computers
  var shelf = null; function cloud() { return shelf || (shelf = (async function () { try { return window.claude && window.claude.use ? await window.claude.use('db') : null; } catch (e) { return null; } })()); }
  // one entry beside the page holds 256 KB at most, so a bigger board goes in pieces: new pieces first, then the entry that points at them, so a cut off save leaves the last one whole
  var ROOM = window.__room || 200000, slot = 0;
  // beside the page too, one older copy every five minutes, the last twenty four, so one bad save can never be the only one there
  var kept = 0; async function older(c, t, at) { var n = Math.floor(at / 300000); if (n === kept || t.length > 250000) return; await c.doc('history/' + n % 24).set({ fig: t, at: at }); kept = n; }
  // Claude can put a copy back: it opens once, and what was there before is kept with the earlier copies
  async function putBack() {
    var c = await cloud(); if (!c) return false; var s = await c.doc('board/restore').get(), d = s.exists ? s.data() : null; if (!d || !d.fig || d.stamp <= ((await get('restored')) || 0)) return false;
    state.hold = true; var old = await get('file'); if (old && old.fig) await ask((await db()).transaction('copies', 'readwrite').objectStore('copies').put({ fig: old.fig, cover: null }, old.at || Date.now()));
    var f = { fig: from64(d.fig), at: Date.now() }; await put('file', f); await put('restored', d.stamp); return true;
  }
  async function share(f) {
    var c = await cloud(); if (!c) return false;
    var t = to64(f.fig), n = Math.ceil(t.length / ROOM); await older(c, t, f.at).catch(function (e) { console.warn('board: no older copy', e); }); if (n < 2) { await c.doc('board/current').set({ fig: t, at: f.at }); return true; }
    var was = await c.doc('board/current').get(); slot = was.exists && was.data().slot === 1 ? 2 : 1;
    for (var i = 0; i < n; i++) await c.doc('pieces/' + slot + '-' + i).set({ fig: t.slice(i * ROOM, (i + 1) * ROOM), at: f.at });
    await c.doc('board/current').set({ slot: slot, pieces: n, at: f.at }); return true;
  }
  async function shared() {
    var c = await cloud(); if (!c) return null; var s = await c.doc('board/current').get(), d = s.exists ? s.data() : null; if (!d || !d.pieces) return d;
    var t = ''; for (var i = 0; i < d.pieces; i++) { var q = await c.doc('pieces/' + d.slot + '-' + i).get(); if (!q.exists || q.data().at !== d.at) return null; t += q.data().fig; } return { fig: t, at: d.at };
  }
  // the file as it was opened, kept with the earlier copies once, before its layers are put in order
  async function stash(f) { if (await get('tidied')) return; await ask((await db()).transaction('copies', 'readwrite').objectStore('copies').put({ fig: f.fig, cover: null }, f.at || Date.now())); await put('tidied', 1); }
  async function list() { var d = await editor(), t = (await db()).transaction('copies').objectStore('copies'), keys = await ask(t.getAllKeys()), vals = await ask((await db()).transaction('copies').objectStore('copies').getAll()), out = keys.map(function (k, i) { return { at: k, mine: true, id: k, cover: vals[i].cover || null }; }); if (d) { var m = (await ask(d.transaction('meta').objectStore('meta').getAll())).filter(function (q) { return /harness-board/.test(q.documentName); }); for (var i = 0; i < m.length; i++) out.push({ at: +new Date(m[i].updatedAt), id: m[i].id, cover: await bytes(d, m[i].id, 'cover').catch(function () { return null; }) }); d.close(); } return out.sort(function (a, b) { return b.at - a.at; }).filter(function (c, i, a) { return !i || a[i - 1].at - c.at > 4000; }).slice(0, 24); }
  async function open(c) { var b; if (c.mine) { b = await ask((await db()).transaction('copies').objectStore('copies').get(c.id)); b = b && (b.fig || b); } else { var d = await editor(); b = await bytes(d, c.id); d.close(); } if (!b) return false; await put('file', { fig: b, at: Date.now() }); return true; }
  async function clear() { return ask((await db()).transaction('now', 'readwrite').objectStore('now').delete('file')); }
  // the page asks for the shipped file; it gets his own when there is one: this browser's, or the one beside the page if this browser has none
  var real = window.fetch, state = { used: null, ready: null, back: false, hold: false }, wait = function (p, ms) { return Promise.race([p, new Promise(function (ok) { setTimeout(function () { ok(null); }, ms); })]); };
  var late = false, back = putBack().then(function (yes) { if (!yes) { state.hold = false; return; } state.back = true; if (late) location.reload(); else state.hold = false; }, function (e) { state.hold = false; console.warn('board: nothing put back', e); });
  state.ready = wait(back, 9000).then(function () { late = true; return get('file'); }).then(function (f) { if (f) { state.used = f; return; } return wait(shared(), 12000).then(function (c) { if (c && c.fig) state.used = { fig: from64(c.fig), at: c.at, far: true }; }); }).catch(function (e) { console.warn('board: no kept file', e); });
  window.fetch = function (u) { if (!/open-fig\.txt$/.test(String(u && u.url || u))) return real.apply(this, arguments); var a = arguments, me = this; return state.ready.then(function () { return state.used ? new Response(to64(state.used.fig)) : real.apply(me, a); }); };
  return { state: state, save: save, stash: stash, share: share, shared: shared, cloud: cloud, list: list, open: open, clear: clear, get: get, put: put };
})();
