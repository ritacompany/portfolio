const IDS = __IDS__;
const KEY = 'cs3-skeleton-1';
const state = {}; // id -> {mark, choice, other, note}
let db = null, cur = 0;
const $ = s => document.querySelector(s);
function load(){ try{ Object.assign(state, JSON.parse(localStorage.getItem(KEY) || '{}')); }catch(e){} }
function keep(){ try{ localStorage.setItem(KEY, JSON.stringify(state)); }catch(e){} }
function get(id){ return state[id] || (state[id] = {mark:'', choice:'', other:'', note:''}); }
function show(i){
  cur = Math.max(0, Math.min(IDS.length - 1, i));
  IDS.forEach((id, k) => { document.getElementById(id).hidden = k !== cur; $('#nav-' + id).setAttribute('aria-current', String(k === cur)); });
  $('#pos').textContent = (cur + 1) + ' of ' + IDS.length;
  $('#prev').disabled = cur === 0; $('#next').disabled = cur === IDS.length - 1;
  try{ localStorage.setItem(KEY + '-at', String(cur)); }catch(e){}
  window.scrollTo(0, 0);
}
function paint(){
  let done = 0;
  IDS.forEach(id => {
    const s = get(id), v = document.getElementById(id);
    v.querySelectorAll('.tog button').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.v === s.mark)));
    v.querySelectorAll('.choose').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.v === s.choice)));
    v.querySelectorAll('.opt').forEach(o => o.dataset.on = o.dataset.v === s.choice ? '1' : '0');
    v.querySelectorAll('textarea.note').forEach(t => { if (document.activeElement !== t && t.value !== (s.note || '')) t.value = s.note || ''; });
    v.querySelectorAll('textarea.other').forEach(t => { if (document.activeElement !== t && t.value !== (s.other || '')) t.value = s.other || ''; });
    const answered = id === 'p5' ? !!s.choice : !!s.mark;
    if (answered) done++;
    $('#nav-' + id + ' .dot').className = 'dot ' + (id === 'p5' ? (s.choice ? 'picked' : '') : s.mark);
  });
  const open = IDS.length - done;
  $('#count').textContent = open ? done + ' of ' + IDS.length + ' answered, ' + open + ' open' : 'All answered';
}
async function push(id){
  const v = document.getElementById(id), st = v.querySelector('.saved');
  if (!db){ if (st) st.textContent = 'Saved on this device only'; return; }
  const s = get(id);
  try{
    await db.doc('marks/' + id).set({item:id, mark:s.mark || '', choice:s.choice || '', other:s.other || '', note:s.note || '', at:Date.now()});
    if (st) st.textContent = 'Saved for Claude';
  }catch(e){ if (st) st.textContent = 'Not saved for Claude, kept on this device'; }
}
document.addEventListener('click', e => {
  const go = e.target.closest('[data-go]'); if (go){ show(IDS.indexOf(go.dataset.go)); return; }
  const m = e.target.closest('.tog button');
  if (m){ const id = m.closest('.view').id, s = get(id); s.mark = s.mark === m.dataset.v ? '' : m.dataset.v; keep(); paint(); push(id);
    if (s.mark === 'change' || s.mark === 'cut'){ const t = m.closest('.answer').querySelector('textarea'); if (t && !t.value) t.focus(); } return; }
  const c = e.target.closest('.choose');
  if (c){ const s = get('p5'); s.choice = s.choice === c.dataset.v ? '' : c.dataset.v; keep(); paint(); push('p5');
    if (s.choice === 'other'){ const t = $('#other-p5'); if (!t.value) t.focus(); } return; }
});
const timers = {};
document.addEventListener('input', e => {
  const t = e.target.closest('textarea'); if (!t) return;
  const id = t.closest('.view').id, s = get(id);
  if (t.classList.contains('other')) s.other = t.value; else s.note = t.value;
  keep(); const st = document.getElementById(id).querySelector('.saved'); if (st) st.textContent = 'Typing';
  clearTimeout(timers[id]); timers[id] = setTimeout(() => push(id), 800);
});
document.addEventListener('focusout', e => { const t = e.target.closest && e.target.closest('textarea'); if (!t) return; const id = t.closest('.view').id; clearTimeout(timers[id]); push(id); });
document.addEventListener('keydown', e => {
  if (e.target.closest('textarea,input')) return;
  if (e.key === 'ArrowRight') show(cur + 1); if (e.key === 'ArrowLeft') show(cur - 1);
});
$('#prev').onclick = () => show(cur - 1); $('#next').onclick = () => show(cur + 1);
$('#side').onclick = () => { const c = document.body.classList.toggle('collapsed'); $('#side').setAttribute('aria-expanded', String(!c)); try{ localStorage.setItem(KEY + '-nav', c ? '1' : '0'); }catch(e){} };
(() => { const d = $('#drag'); let x0, w0; d.addEventListener('pointerdown', e => { x0 = e.clientX; w0 = $('#nav').offsetWidth; d.setPointerCapture(e.pointerId); });
  d.addEventListener('pointermove', e => { if (x0 == null) return; const w = Math.max(200, Math.min(480, w0 + e.clientX - x0)); document.documentElement.style.setProperty('--navw', w + 'px'); });
  d.addEventListener('pointerup', () => { x0 = null; }); })();
$('#finish').onclick = async () => {
  const open = IDS.filter(id => id === 'p5' ? !get(id).choice : !get(id).mark);
  const b = $('#finish');
  if (!db){ b.textContent = 'Not connected, kept on this device'; return; }
  try{ await Promise.all(IDS.map(push)); await db.doc('marks/finished').set({item:'finished', open:open, at:Date.now()});
    b.dataset.done = '1'; b.textContent = open.length ? 'Sent, ' + open.length + ' still open' : 'Sent to Claude';
  }catch(e){ b.textContent = 'Send failed, try again'; }
};
load();
try{ if (localStorage.getItem(KEY + '-nav') === '1'){ document.body.classList.add('collapsed'); $('#side').setAttribute('aria-expanded', 'false'); } }catch(e){}
let start = 0; try{ start = Number(localStorage.getItem(KEY + '-at') || 0); }catch(e){}
show(start); paint();
(async () => {
  const t = setTimeout(() => { $('#saveState').textContent = 'Saved on this device only'; }, 10000);
  try{
    db = window.claude ? await window.claude.use('db') : null;
    clearTimeout(t);
    if (!db){ $('#saveState').textContent = 'Saved on this device only'; return; }
    const snap = await db.collection('marks').get();
    (snap.docs || []).forEach(d => { const x = d.data(); if (x && IDS.includes(x.item)) state[x.item] = {mark:x.mark || '', choice:x.choice || '', other:x.other || '', note:x.note || ''}; });
    keep(); paint(); $('#saveState').textContent = 'Marks save for Claude as you go';
  }catch(e){ clearTimeout(t); $('#saveState').textContent = 'Saved on this device only'; }
})();
