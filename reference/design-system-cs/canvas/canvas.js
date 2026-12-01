const IDS = __IDS__, PICKS = __PICKS__;
const KEY = 'cs3-canvas-1';
const $ = s => document.querySelector(s);
const vp = $('#vp'), board = $('#board');
const state = {}; let db = null;
function get(id){ return state[id] || (state[id] = {mark:'', choice:'', other:'', note:''}); }
function keep(){ try{ localStorage.setItem(KEY, JSON.stringify(state)); }catch(e){} }
try{ Object.assign(state, JSON.parse(localStorage.getItem(KEY) || '{}')); }catch(e){}

// Pan and zoom on wide screens
let view = {x:0, y:0, s:1}, touched = false;
const wide = () => innerWidth > 900;
function apply(){ if (!wide()){ board.style.transform = ''; return; } board.style.transform = `translate(${view.x}px,${view.y}px) scale(${view.s})`; $('#zl').textContent = Math.round(view.s * 100) + '%'; }
function setTop(){ document.documentElement.style.setProperty('--toph', $('.top').offsetHeight + 'px'); }
function fit(){ setTop(); view.s = Math.min(1, (vp.clientWidth - 24) / 1840); view.x = Math.max(12, (vp.clientWidth - 1840 * view.s) / 2); view.y = 0; apply(); }
function zoomAt(f, cx, cy){ const s = Math.min(1.6, Math.max(0.2, view.s * f)), k = s / view.s; view.x = cx - (cx - view.x) * k; view.y = cy - (cy - view.y) * k; view.s = s; apply(); }
addEventListener('resize', () => { setTop(); if (!touched) fit(); else apply(); });
let pan = null;
vp.addEventListener('pointerdown', e => { if (!wide() || e.target.closest('button,textarea,.page,.work')) return; touched = true; pan = {x:e.clientX, y:e.clientY, vx:view.x, vy:view.y}; vp.classList.add('panning'); vp.setPointerCapture(e.pointerId); });
vp.addEventListener('pointermove', e => { if (!pan) return; view.x = pan.vx + e.clientX - pan.x; view.y = pan.vy + e.clientY - pan.y; apply(); });
vp.addEventListener('pointerup', () => { pan = null; vp.classList.remove('panning'); });
vp.addEventListener('wheel', e => { if (!wide()) return; e.preventDefault(); touched = true; if (e.ctrlKey || e.metaKey) zoomAt(Math.exp(-e.deltaY * 0.01), e.clientX, e.clientY); else { view.x -= e.deltaX; view.y -= e.deltaY; apply(); } }, {passive:false});
$('#zin').onclick = () => { touched = true; zoomAt(1.2, vp.clientWidth / 2, vp.clientHeight / 2); };
$('#zout').onclick = () => { touched = true; zoomAt(1 / 1.2, vp.clientWidth / 2, vp.clientHeight / 2); };
$('#fit').onclick = () => { touched = false; fit(); };

// Marks and picks
function paint(){
  let done = 0;
  IDS.forEach(id => {
    const s = get(id), row = document.getElementById(id);
    row.querySelectorAll('.tog button').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.v === s.mark)));
    row.querySelectorAll('.choose').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.v === s.choice)));
    row.querySelectorAll('.opt').forEach(o => o.dataset.on = o.dataset.v === s.choice ? '1' : '0');
    const n = row.querySelector('textarea.note'); if (n && document.activeElement !== n && n.value !== s.note) n.value = s.note || '';
    const o = row.querySelector('textarea.other'); if (o && document.activeElement !== o && o.value !== s.other) o.value = s.other || '';
    if (s.mark && (!PICKS.includes(id) || s.choice)) done++;
  });
  const open = IDS.length - done;
  $('#count').textContent = open ? done + ' of ' + IDS.length + ' done, ' + open + ' open' : 'All marked';
}
async function push(id){
  const st = document.getElementById(id).querySelector('.saved');
  if (!db){ st.textContent = 'Saved on this device only'; return; }
  const s = get(id);
  try{ await db.doc('marks/' + id).set({item:id, mark:s.mark, choice:s.choice, other:s.other, note:s.note, at:Date.now()}); st.textContent = 'Saved for Claude'; }
  catch(e){ st.textContent = 'Not saved for Claude, kept on this device'; }
}
document.addEventListener('click', e => {
  const m = e.target.closest('.tog button');
  if (m){ const id = m.closest('.row').id, s = get(id); s.mark = s.mark === m.dataset.v ? '' : m.dataset.v; keep(); paint(); push(id); if (s.mark === 'change' || s.mark === 'cut'){ const t = m.closest('.work').querySelector('textarea.note'); if (!t.value) t.focus(); } return; }
  const c = e.target.closest('.choose');
  if (c){ const id = c.closest('.row').id, s = get(id); s.choice = s.choice === c.dataset.v ? '' : c.dataset.v; keep(); paint(); push(id); if (s.choice === 'other'){ const t = c.closest('.opt').querySelector('textarea'); if (!t.value) t.focus(); } }
});
const timers = {};
document.addEventListener('input', e => {
  const t = e.target.closest('textarea'); if (!t) return;
  const id = t.closest('.row').id, s = get(id);
  if (t.classList.contains('other')) s.other = t.value; else s.note = t.value;
  keep(); document.getElementById(id).querySelector('.saved').textContent = 'Typing';
  clearTimeout(timers[id]); timers[id] = setTimeout(() => push(id), 800);
});
$('#finish').onclick = async () => {
  const b = $('#finish');
  if (!db){ b.textContent = 'Not connected, kept on this device'; return; }
  const open = IDS.filter(id => !get(id).mark || (PICKS.includes(id) && !get(id).choice));
  try{ await Promise.all(IDS.map(push)); await db.doc('marks/finished').set({item:'finished', open:open, at:Date.now()}); b.dataset.done = '1'; b.textContent = open.length ? 'Sent, ' + open.length + ' still open' : 'Sent to Claude'; }
  catch(e){ b.textContent = 'Send failed, try again'; }
};
fit(); paint();
(async () => {
  const t = setTimeout(() => { $('#saveState').textContent = 'Saved on this device only'; }, 10000);
  try{
    db = window.claude ? await window.claude.use('db') : null; clearTimeout(t);
    if (!db){ $('#saveState').textContent = 'Saved on this device only'; return; }
    const snap = await db.collection('marks').get();
    (snap.docs || []).forEach(d => { const x = d.data(); if (x && IDS.includes(x.item)) state[x.item] = {mark:x.mark || '', choice:x.choice || '', other:x.other || '', note:x.note || ''}; });
    keep(); paint(); $('#saveState').textContent = 'Marks save for Claude as you go';
  }catch(e){ clearTimeout(t); $('#saveState').textContent = 'Saved on this device only'; }
})();
