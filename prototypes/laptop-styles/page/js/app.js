// The page around the preview: which style is open, its controls, notes and Send back. The drawing is in js/section.js.
import { STYLES, defaults } from './laptop-styles.js';
const $ = (id) => document.getElementById(id), frame = $('frame');
const st = Tool.store('laptop-styles-v1', { open: 'all', w: innerWidth <= 900 ? 390 : 1440, values: {}, notes: {}, keep: {} });
const ITEMS = [{ id: 'all', name: 'All six' }, { id: 'current', name: 'On the site now' }, ...STYLES];
const item = () => ITEMS.find((i) => i.id === st.get().open) || ITEMS[0];
const vals = (id) => ({ ...defaults(id), ...(st.get().values[id] || {}) });
const send = () => { const s = st.get(), ids = s.open === 'all' ? STYLES.map((x) => x.id) : STYLES.some((x) => x.id === s.open) ? [s.open] : []; frame.contentWindow.postMessage({ to: 'section', style: s.open, params: Object.fromEntries(ids.map((id) => [id, vals(id)])) }, '*'); };
let height = 900;
function fit() {
  const w = +st.get().w, box = document.querySelector('.stage .wrap').clientWidth, k = Math.min(1, box / w);
  frame.style.width = w + 'px'; frame.style.height = height + 'px'; frame.style.transform = `scale(${k})`;
  $('fit').style.width = w * k + 'px'; $('fit').style.height = height * k + 'px';
}
function nav() {
  $('items').textContent = '';
  for (const it of ITEMS) {
    const b = document.createElement('button'); b.type = 'button'; b.className = 'row'; b.dataset.id = it.id; b.setAttribute('aria-current', String(it === item()));
    b.innerHTML = (it.letter ? '<em></em>' : '') + '<span></span><i></i>'; if (it.letter) b.querySelector('em').textContent = it.letter;
    b.querySelector('span').textContent = it.name; b.querySelector('i').textContent = st.get().keep[it.id] ? 'keep' : '';
    b.onclick = () => open(it.id); $('items').append(b);
  }
}
function open(id) { st.set({ open: id }); document.querySelector('.stage').scrollTop = 0; all(); if (innerWidth <= 900) scrollTo(0, 0); }
function setVal(id, k, v) { const s = st.get(); st.set({ values: { ...s.values, [id]: { ...s.values[id], [k]: v } } }); send(); }
function pane() {
  const it = item(), p = $('paneStyle'); p.textContent = '';
  const a = document.createElement('div'); a.className = 'about'; a.innerHTML = '<h2></h2><p></p><p></p>'; p.append(a);
  a.children[0].textContent = it.letter ? `${it.letter}. ${it.name}` : it.name;
  a.children[1].textContent = it.id === 'all' ? 'Your Framework card with each of the six laptops in it.' : it.id === 'current' ? 'The laptop on the site today, for comparison.' : it.what;
  a.children[2].textContent = it.id === 'all' ? 'Open one to see it in the full work section and change its colours and shape.' : it.memo || ''; if (!a.children[2].textContent) a.children[2].remove();
  if (!it.controls) return;
  const v = vals(it.id), f = document.createElement('div'); f.className = 'fields'; p.append(f);
  for (const c of it.controls) {
    const l = document.createElement(c.type ? 'label' : 'div');
    if (c.type === 'color') {
      l.className = 'cf wide'; l.innerHTML = '<span class="nl" style="flex:1"></span><input type="color"><input type="text" maxlength="7" style="flex:0 0 72px">';
      const [sw, hex] = l.querySelectorAll('input'); l.firstChild.textContent = c.name; sw.value = hex.value = v[c.k]; sw.setAttribute('aria-label', c.name); hex.setAttribute('aria-label', c.name + ' hex'); sw.dataset.k = c.k;
      sw.oninput = () => { hex.value = sw.value; setVal(it.id, c.k, sw.value); };
      hex.onchange = () => { const h = '#' + hex.value.replace('#', '').toLowerCase(); if (/^#[0-9a-f]{6}$/.test(h)) { sw.value = h; setVal(it.id, c.k, h); } hex.value = sw.value; };
    } else {
      l.className = 'sl'; l.innerHTML = `<span class="nl"></span><input type="number"><input type="range"><small><span></span><span></span></small>`;
      const [n, r] = l.querySelectorAll('input'), [x, y] = c.ends.split(' to '); l.querySelector('.nl').textContent = c.name; l.querySelectorAll('small span')[0].textContent = x; l.querySelectorAll('small span')[1].textContent = y;
      for (const e of [n, r]) { e.min = c.min; e.max = c.max; e.step = c.step; e.value = v[c.k]; e.setAttribute('aria-label', c.name); } r.dataset.k = c.k;
      r.oninput = () => { n.value = r.value; setVal(it.id, c.k, +r.value); };
      n.onchange = () => { const q = Math.min(c.max, Math.max(c.min, +n.value || 0)); n.value = r.value = q; setVal(it.id, c.k, q); };
    }
    f.append(l);
  }
  const k = document.createElement('label'); k.className = 'sw wide'; k.innerHTML = 'Keep this one <input type="checkbox" id="keep">'; k.lastChild.checked = !!st.get().keep[it.id];
  k.lastChild.onchange = (e) => { st.set({ keep: { ...st.get().keep, [it.id]: e.target.checked } }); nav(); }; f.append(k);
  const act = document.createElement('div'); act.className = 'acts'; act.innerHTML = '<button class="ghost" type="button" id="reset">Reset this style</button>'; p.append(act);
  $('reset').onclick = () => { const o = { ...st.get().values }; delete o[it.id]; st.set({ values: o }); pane(); send(); };
}
function all() {
  const it = item(), s = st.get(); nav(); pane(); send(); fit();
  $('what').textContent = it.id === 'all' ? 'The Framework card, six ways' : (it.letter ? `${it.letter}. ` : '') + it.name + ', in the work section';
  $('notesFor').textContent = it.id === 'all' ? 'Notes on the whole set' : `Notes on ${it.name}`; $('notes').value = s.notes[it.id] || '';
  document.querySelectorAll('[data-w]').forEach((b) => b.setAttribute('aria-pressed', String(+b.dataset.w === +s.w)));
}
$('notes').oninput = (e) => st.set({ notes: { ...st.get().notes, [item().id]: e.target.value } });
document.querySelectorAll('[data-w]').forEach((b) => (b.onclick = () => { st.set({ w: +b.dataset.w }); all(); }));
$('sendBtn').onclick = () => {
  const s = st.get(), out = [];
  for (const it of ITEMS) {
    const L = [], v = s.values[it.id] || {}; if (s.keep[it.id]) L.push('  keep this one');
    for (const c of it.controls || []) if (c.k in v && v[c.k] !== c.v) L.push(`  ${c.name}: ${v[c.k]} (was ${c.v})`);
    if (s.notes[it.id]?.trim()) L.push(`  notes: ${s.notes[it.id].trim()}`);
    if (L.length) out.push(`${it.letter ? it.letter + '. ' : ''}${it.name}`, ...L);
  }
  Tool.send('Send back to the chat', out.length ? 'Laptop styles\n' + out.join('\n') : 'Nothing kept, changed or noted yet.');
};
addEventListener('message', (e) => { if (e.source !== frame.contentWindow || e.data?.from !== 'section') return; if (e.data.ready) all(); if (e.data.height) { height = e.data.height; fit(); } if (e.data.open) open(e.data.open); });
new ResizeObserver(fit).observe(document.querySelector('.stage .wrap'));
Tool.shell(st); Tool.tabs(st); all();
