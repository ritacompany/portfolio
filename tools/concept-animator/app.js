// Concept animator: the editor. Concepts live in tabs; the panel is drawn from CA.FIELDS; the preview is the
// same player every export carries. State autosaves through Tool.store.
(function () {
  'use strict';
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const uid = () => Math.random().toString(36).slice(2, 8);
  const clone = (o) => JSON.parse(JSON.stringify(o));
  const OS_REDUCE = matchMedia('(prefers-reduced-motion: reduce)').matches;

  const fromPreset = (pr) => {
    const c = { id: uid(), name: pr.name, type: pr.type, p: clone(pr.p || {}), nodes: clone(pr.nodes), beats: clone(pr.beats || []), story: pr.story || '', captions: clone(pr.captions || []), from: pr.id };
    c.origin = clone({ type: c.type, p: c.p, nodes: c.nodes, beats: c.beats, story: c.story, captions: c.captions });
    return c;
  };
  const first = fromPreset(CA.PRESETS[0]);
  const st = Tool.store('concept-animator-v1', {
    concepts: [first], active: first.id, sel: {}, presets: [], w: innerWidth < 600 ? 'phone' : 'wide', compare: 'none', reduced: OS_REDUCE, t: {},
  });
  if (!st.get().concepts || !st.get().concepts.length) st.set({ concepts: [first], active: first.id });

  const S = () => st.get();
  const active = () => S().concepts.find((c) => c.id === S().active) || S().concepts[0];
  const P = () => CA.params(active());
  const selIndex = () => { const i = S().sel[active().id]; return i == null || i >= active().nodes.length ? -1 : i; };
  function update(fn, how = 'layout') {
    const s = S();
    const concepts = s.concepts.map((c) => (c.id === s.active ? fn(clone(c)) || c : c));
    st.set({ concepts });
    render(how);
  }
  const setP = (patch, how) => { update((c) => { c.p = { ...c.p, ...patch }; return c; }, how); refreshPanes(); };
  // redraw a pane only when the set of controls it should show has changed, so typing never loses focus
  const visible = () => {
    const c = active(), p = P();
    const d = CA.FIELDS.filter((f) => (!f.only || f.only.includes(c.type)) && (!f.when || f.when(p, c))).map((f) => f.k).join();
    const i = selIndex(), n = c.nodes[i];
    const nd = i < 0 ? 'none' : NODE_FIELDS.filter((f) => !(f.flow && c.type !== 'flow') && !(f.when && !f.when(n, c, i))).map((f) => f.k).join() + ':' + i;
    return { d, nd };
  };
  let shown = { d: '', nd: '' };
  function refreshPanes() {
    const v = visible();
    if (v.d !== shown.d) drawPanes(true);
    if (v.nd !== shown.nd) drawNodePane();
  }

  // ---------- tabs: one concept per tab ----------
  let menuOpen = null, renaming = false;
  function closeMenu() { if (menuOpen) { menuOpen.remove(); menuOpen = null; } }
  document.addEventListener('pointerdown', (e) => { if (menuOpen && !menuOpen.contains(e.target) && !e.target.closest('[data-menu-btn]')) closeMenu(); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeMenu(); });
  function menu(anchor, items) {
    closeMenu();
    const m = document.createElement('div');
    m.className = 'menu'; m.setAttribute('role', 'menu');
    for (const it of items) {
      if (it === '-') { m.appendChild(document.createElement('hr')); continue; }
      const b = document.createElement('button');
      b.type = 'button'; b.className = 'row' + (it.sub ? ' stack' : '') + (it.danger ? ' danger' : ''); b.setAttribute('role', 'menuitem');
      b.innerHTML = '<span></span>' + (it.sub ? '<small></small>' : '');
      b.firstChild.textContent = it.label; if (it.sub) b.lastChild.textContent = it.sub;
      if (it.id) b.id = it.id;
      b.onclick = () => {
        if (it.danger && b.dataset.armed !== 'true') { b.dataset.armed = 'true'; b.firstChild.textContent = it.confirm; return; }
        closeMenu(); it.run();
      };
      m.appendChild(b);
    }
    document.body.appendChild(m);
    const r = anchor.getBoundingClientRect();
    const w = Math.max(240, m.offsetWidth);
    m.style.left = Math.max(8, Math.min(r.left, innerWidth - w - 8)) + 'px';
    m.style.top = r.bottom + 6 + scrollY + 'px';
    menuOpen = m;
    m.querySelector('button')?.focus();
  }
  function drawTabs() {
    const bar = $('#tabs');
    bar.textContent = '';
    for (const c of S().concepts) {
      const on = c.id === S().active;
      const t = document.createElement('div');
      t.className = 'ctab'; t.setAttribute('role', 'tab'); t.setAttribute('aria-selected', String(on)); t.dataset.id = c.id;
      if (on && renaming) {
        const inp = document.createElement('input');
        inp.value = c.name; inp.setAttribute('aria-label', 'Concept name'); inp.id = 'renameInput';
        const done = (keep) => { if (!renaming) return; renaming = false; if (keep && inp.value.trim()) update((x) => { x.name = inp.value.trim(); return x; }, 'chrome'); else drawTabs(); };
        inp.onkeydown = (e) => { if (e.key === 'Enter') done(true); if (e.key === 'Escape') done(false); };
        inp.onblur = () => done(true);
        t.appendChild(inp);
        bar.appendChild(t);
        requestAnimationFrame(() => { inp.focus(); inp.select(); });
        continue;
      }
      const nb = document.createElement('button');
      nb.type = 'button'; nb.className = 'name';
      nb.innerHTML = '<span></span><span class="kind"></span>';
      nb.firstChild.textContent = c.name; nb.lastChild.textContent = CA.TYPES[c.type].name;
      nb.onclick = () => { if (S().active !== c.id) { st.set({ active: c.id }); render('all'); } };
      nb.ondblclick = () => { renaming = true; drawTabs(); };
      t.appendChild(nb);
      if (on) {
        const more = document.createElement('button');
        more.type = 'button'; more.className = 'ib more'; more.dataset.menuBtn = '1';
        more.setAttribute('aria-label', 'Rename, duplicate or delete this concept'); more.title = 'Rename, duplicate or delete';
        more.innerHTML = '<svg class="i" viewBox="0 0 20 20" fill="currentColor"><circle cx="5" cy="10" r="1.4"/><circle cx="10" cy="10" r="1.4"/><circle cx="15" cy="10" r="1.4"/></svg>';
        more.onclick = () => menu(more, [
          { label: 'Rename', id: 'mRename', run: () => { renaming = true; drawTabs(); } },
          { label: 'Duplicate', id: 'mDuplicate', run: duplicate },
          { label: 'Reset to how it started', id: 'mReset', run: () => update((x) => { x.type = x.origin.type; x.p = clone(x.origin.p); x.nodes = clone(x.origin.nodes); x.beats = clone(x.origin.beats || []); x.story = x.origin.story || ''; x.captions = clone(x.origin.captions || []); return x; }, 'all') },
          '-',
          { label: 'Delete this concept', id: 'mDelete', danger: true, confirm: 'Click again to delete it', run: remove },
        ]);
        t.appendChild(more);
      }
      bar.appendChild(t);
    }
    const wrap = document.createElement('div');
    wrap.className = 'addwrap';
    const add = document.createElement('button');
    add.type = 'button'; add.className = 'tb'; add.id = 'addConcept'; add.dataset.menuBtn = '1';
    add.innerHTML = '<svg class="i" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M10 4v12M4 10h12"/></svg>New concept';
    add.onclick = () => menu(add, Object.entries(CA.TYPES).map(([k, T]) => ({ label: T.name, sub: T.blurb, id: 'new-' + k, run: () => addConcept(k) })));
    wrap.appendChild(add);
    bar.appendChild(wrap);
  }
  function addConcept(type) {
    const pr = CA.PRESETS.find((x) => x.type === type && x.builtIn) || CA.PRESETS[0];
    const c = fromPreset(pr);
    const n = S().concepts.filter((x) => x.type === type).length;
    c.name = 'New ' + CA.TYPES[type].name.toLowerCase() + (n ? ' ' + (n + 1) : '');
    st.set({ concepts: [...S().concepts, c], active: c.id });
    render('all');
  }
  function duplicate() {
    const c = clone(active());
    c.id = uid(); c.name = c.name + ' copy';
    const list = S().concepts.slice(); list.splice(list.findIndex((x) => x.id === S().active) + 1, 0, c);
    st.set({ concepts: list, active: c.id });
    render('all');
  }
  function remove() {
    const list = S().concepts.filter((x) => x.id !== S().active);
    if (!list.length) list.push(fromPreset(CA.PRESETS[0]));
    st.set({ concepts: list, active: list[Math.max(0, S().concepts.findIndex((x) => x.id === S().active) - 1)].id });
    render('all');
  }

  // ---------- left: nodes and presets ----------
  function drawNodes() {
    const nav = $('#nodeList'); nav.textContent = '';
    const c = active(), si = selIndex();
    c.nodes.forEach((n, i) => {
      const b = document.createElement('button');
      b.type = 'button'; b.className = 'row'; b.setAttribute('aria-current', String(i === si));
      b.innerHTML = '<span></span><i class="tag"></i>';
      b.firstChild.textContent = n.label || 'Untitled node';
      b.lastChild.textContent = c.type === 'flow' ? 'step ' + ((n.step || 0) + 1) : '';
      b.onclick = () => selectNode(i, true);
      nav.appendChild(b);
    });
  }
  function selectNode(i, openTab) {
    st.set({ sel: { ...S().sel, [active().id]: i } });
    drawNodes(); drawNodePane(); markSel();
    if (openTab) $('#tabNode').click();
  }
  function drawPresets() {
    const nav = $('#presetList'); nav.textContent = '';
    const all = [...CA.PRESETS, ...S().presets];
    for (const pr of all) {
      const b = document.createElement('div');
      b.className = 'row'; b.style.paddingRight = '4px';
      const open = document.createElement('button');
      open.type = 'button'; open.style.cssText = 'flex:1;text-align:left;display:flex;gap:8px;align-items:center;min-width:0';
      open.innerHTML = '<span style="flex:1;overflow:hidden;text-overflow:ellipsis;white-space:nowrap"></span><i class="tag"></i>';
      open.firstChild.textContent = pr.name; open.lastChild.textContent = CA.TYPES[pr.type].name;
      open.title = 'Open as a new tab';
      open.onclick = () => { const c = fromPreset(pr); st.set({ concepts: [...S().concepts, c], active: c.id }); render('all'); };
      b.appendChild(open);
      if (!pr.builtIn) {
        const x = document.createElement('button');
        x.type = 'button'; x.className = 'x'; x.setAttribute('aria-label', 'Delete the preset ' + pr.name); x.title = 'Delete this preset';
        x.innerHTML = '<svg viewBox="0 0 20 20" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M5 5l10 10M15 5L5 15"/></svg>';
        x.onclick = () => { st.set({ presets: S().presets.filter((q) => q.id !== pr.id) }); drawPresets(); };
        b.appendChild(x);
      }
      nav.appendChild(b);
    }
  }
  $('#savePreset').onclick = () => {
    const c = active();
    const pr = { id: 'u' + uid(), name: c.name, type: c.type, p: clone(c.p), nodes: clone(c.nodes), beats: clone(c.beats || []), story: c.story || '', captions: clone(c.captions || []) };
    st.set({ presets: [...S().presets, pr] });
    drawPresets();
    const b = $('#savePreset'); const t = b.lastChild.textContent; b.lastChild.textContent = 'Saved as a preset'; setTimeout(() => (b.lastChild.textContent = t), 1400);
  };
  $('#addNode').onclick = () => setCount(active().nodes.length + 1);
  function setCount(n) {
    n = Math.max(1, Math.min(24, n | 0));
    update((c) => {
      while (c.nodes.length < n) {
        const last = c.nodes[c.nodes.length - 1] || { bars: 2, icon: 'dots', step: -1 };
        c.nodes.push({ label: 'Step ' + (c.nodes.length + 1), icon: last.icon === 'none' ? 'none' : 'dots', bars: 2, step: (last.step || 0) + 1 });
      }
      c.nodes.length = n;
      return c;
    });
    refreshPanes(); drawStory();
  }

  // ---------- right: the controls, drawn from the schema ----------
  const chev = '<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M5 8l5 5 5-5"/></svg>';
  const open = () => S().openGroups || { layout: true, timing: true };
  function numCtl(f, val, on) {
    const row = document.createElement('div'); row.className = 'ctl'; row.dataset.k = f.k;
    const id = 'f-' + f.k;
    row.innerHTML = `<label class="cl" for="${id}"></label><input type="range" aria-label=""><label class="nf"><input type="number" id="${id}"><span class="u"></span></label>`;
    const [lab, rg] = [row.children[0], row.children[1]];
    const inp = row.querySelector('input[type=number]');
    lab.textContent = f.label; rg.setAttribute('aria-label', f.label + ' slider');
    for (const e of [rg, inp]) { e.min = f.min; e.max = f.max; e.step = f.step; e.value = val; }
    row.querySelector('.u').textContent = f.unit || '';
    const set = (v, from) => {
      v = Math.max(f.min, Math.min(f.max, +v));
      if (!isFinite(v)) return;
      v = +v.toFixed(4);
      if (from !== rg) rg.value = v;
      if (from !== inp) inp.value = v;
      on(v);
    };
    rg.addEventListener('input', () => set(rg.value, rg));
    inp.addEventListener('input', () => { if (inp.value !== '') set(inp.value, inp); });
    inp.addEventListener('blur', () => { inp.value = rg.value; });
    lab.addEventListener('pointerdown', (e) => {
      e.preventDefault(); lab.setPointerCapture(e.pointerId);
      const x0 = e.clientX, v0 = +inp.value || 0;
      const move = (m) => set(v0 + Math.round((m.clientX - x0) / 2) * f.step * (m.shiftKey ? 10 : 1));
      const up = () => { lab.removeEventListener('pointermove', move); lab.removeEventListener('pointerup', up); };
      lab.addEventListener('pointermove', move); lab.addEventListener('pointerup', up);
    });
    if (f.hint) { const h = document.createElement('p'); h.className = 'hint'; h.textContent = f.hint; row.appendChild(h); }
    return row;
  }
  function segCtl(f, val, on) {
    const row = document.createElement('div'); row.className = 'ctl'; row.dataset.k = f.k;
    row.innerHTML = '<span class="cl plain"></span><div class="seg wide2" role="group"></div>';
    row.firstChild.textContent = f.label;
    const seg = row.lastChild; seg.setAttribute('aria-label', f.label);
    for (const [v, l] of f.opts) {
      const b = document.createElement('button'); b.type = 'button'; b.textContent = l; b.dataset.v = v;
      b.setAttribute('aria-pressed', String(v === val));
      b.onclick = () => { $$('button', seg).forEach((x) => x.setAttribute('aria-pressed', String(x === b))); on(v); };
      seg.appendChild(b);
    }
    if (f.hint) { const h = document.createElement('p'); h.className = 'hint'; h.textContent = f.hint; row.appendChild(h); }
    return row;
  }
  function selectCtl(f, val, on, opts) {
    const row = document.createElement('div'); row.className = 'ctl'; row.dataset.k = f.k;
    const id = 'f-' + f.k;
    row.innerHTML = `<label class="cl plain" for="${id}"></label><select class="wide2" id="${id}"></select>`;
    row.firstChild.textContent = f.label;
    const sel = row.lastChild;
    for (const [v, l] of opts || f.opts) { const o = document.createElement('option'); o.value = v; o.textContent = l; sel.appendChild(o); }
    sel.value = val;
    sel.addEventListener('input', () => on(sel.value));
    return row;
  }
  function colorCtl(f, val, on) {
    const row = document.createElement('div'); row.className = 'ctl'; row.dataset.k = f.k;
    row.innerHTML = '<span class="cl plain"></span><div class="wide2 cpick"><select></select><label class="cf"><input type="color"><input type="text" maxlength="7"></label></div>';
    row.firstChild.textContent = f.label;
    const sel = $('select', row), [sw, hx] = $$('input', row);
    sel.setAttribute('aria-label', f.label + ' Mondai role');
    sel.innerHTML = '<option value="">Free colour</option>' + CA.MONDAI_ROLES.map(([r, h]) => `<option value="${r}">${r} ${h}</option>`).join('');
    const p = P(), role = p[f.k + 'Role'] != null ? p[f.k + 'Role'] : (val === f.def ? f.role : '') || '';
    const match = CA.MONDAI_ROLES.find(([r, h]) => r === role && h === val);
    sel.value = match ? role : '';
    sw.value = val; hx.value = val; sw.setAttribute('aria-label', f.label + ' colour'); hx.setAttribute('aria-label', f.label + ' hex');
    sel.addEventListener('input', () => {
      const r = CA.MONDAI_ROLES.find(([n]) => n === sel.value);
      if (!r) { on(sw.value, ''); return; }
      sw.value = r[1]; hx.value = r[1]; on(r[1], r[0]);
    });
    sw.addEventListener('input', () => { hx.value = sw.value; sel.value = ''; on(sw.value, ''); });
    hx.addEventListener('input', () => { const v = hx.value.startsWith('#') ? hx.value : '#' + hx.value; if (/^#[0-9a-f]{6}$/i.test(v)) { sw.value = v.toLowerCase(); sel.value = ''; on(v.toLowerCase(), ''); } });
    return row;
  }
  function switchCtl(f, val, on) {
    const row = document.createElement('div'); row.className = 'ctl full'; row.dataset.k = f.k;
    row.innerHTML = '<label class="sw"><span></span><input type="checkbox"></label>';
    row.querySelector('span').textContent = f.label;
    const cb = row.querySelector('input'); cb.checked = !!val;
    cb.addEventListener('input', () => on(cb.checked));
    return row;
  }
  function textCtl(f, val, on, area) {
    const row = document.createElement('div'); row.className = 'ctl full'; row.dataset.k = f.k;
    const id = 'f-' + f.k;
    row.innerHTML = `<label class="cl plain" for="${id}"></label>` + (area ? `<textarea id="${id}" rows="2"></textarea>` : `<input class="tx" type="text" id="${id}">`);
    row.firstChild.textContent = f.label;
    const inp = row.lastChild; inp.value = val || '';
    if (f.ph) inp.placeholder = f.ph;
    inp.addEventListener('input', () => on(inp.value));
    return row;
  }
  function curvePath(c) {
    const B = ConceptPlayer.bezier(c), pts = [];
    for (let i = 0; i <= 40; i++) { const x = i / 40, y = B(x); pts.push(`${(6 + x * 44).toFixed(1)} ${(50 - y * 44).toFixed(1)}`); }
    return 'M' + pts.join('L');
  }
  function easeCtl(f, p, onName, onCustom) {
    const row = selectCtl(f, p[f.k], (v) => { onName(v); paint(); });
    const box = document.createElement('div'); box.className = 'ease';
    box.innerHTML = '<svg viewBox="0 0 56 56" aria-hidden="true"><path class="ax" d="M6 50H50M6 50V6"/><path class="cv"/></svg><span class="hint">The curve each move follows over its duration.</span><div class="cust"></div>';
    row.appendChild(box);
    const cust = $('.cust', box);
    let cur = (p[f.k] === 'custom' ? p[f.custom] : ConceptPlayer.EASES[p[f.k]]) || [0.22, 1, 0.36, 1];
    const paint = () => {
      const name = $('select', row).value;
      const c = name === 'custom' ? cur : ConceptPlayer.EASES[name];
      $('.cv', box).setAttribute('d', curvePath(c));
      cust.hidden = name !== 'custom';
    };
    ['x1', 'y1', 'x2', 'y2'].forEach((k, i) => {
      const l = document.createElement('label'); l.className = 'nf';
      l.innerHTML = '<input type="number" step="0.01">';
      const inp = l.firstChild; inp.value = cur[i]; inp.min = i % 2 ? -1 : 0; inp.max = i % 2 ? 2 : 1; inp.setAttribute('aria-label', f.label + ' curve ' + k);
      inp.addEventListener('input', () => { if (inp.value === '') return; cur = cur.slice(); cur[i] = Math.max(+inp.min, Math.min(+inp.max, +inp.value)); onCustom(cur); paint(); });
      cust.appendChild(l);
    });
    paint();
    return row;
  }
  const HOW = (f) => (f.g === 'timing' || f.g === 'drawing' || f.g === 'order' ? 'motion' : 'layout');
  function control(f, p, onSet) {
    if (f.t === 'num') return numCtl(f, p[f.k], (v) => onSet({ [f.k]: v }, HOW(f)));
    if (f.t === 'seg') return segCtl(f.optsFor && f.optsFor[active().type] ? { ...f, opts: f.optsFor[active().type] } : f, p[f.k], (v) => onSet({ [f.k]: v }, HOW(f)));
    if (f.t === 'select') return selectCtl(f, p[f.k], (v) => onSet({ [f.k]: v }, HOW(f)));
    if (f.t === 'color') return colorCtl(f, p[f.k], (v, role) => onSet({ [f.k]: v, [f.k + 'Role']: role }, 'layout'));
    if (f.t === 'switch') return switchCtl(f, p[f.k], (v) => onSet({ [f.k]: v }, HOW(f)));
    if (f.t === 'ease') return easeCtl(f, p, (v) => onSet({ [f.k]: v }, 'motion'), (v) => onSet({ [f.custom]: v }, 'motion'));
    return document.createElement('div');
  }
  function drawPanes(skipNode) {
    const c = active(), p = P();
    shown.d = visible().d;
    for (const tab of ['design', 'motion']) {
      const pane = $(tab === 'design' ? '#paneDesign' : '#paneMotion');
      const keep = pane.scrollTop;
      pane.textContent = '';
      for (const gp of CA.GROUPS.filter((x) => x.tab === tab)) {
        const fields = CA.FIELDS.filter((f) => f.g === gp.id && (!f.only || f.only.includes(c.type)) && (!f.when || f.when(p, c)));
        if (!fields.length) continue;
        const d = document.createElement('details');
        d.className = 'group'; d.open = !!open()[gp.id]; d.dataset.g = gp.id;
        d.innerHTML = `<summary><span></span>${chev}</summary><div class="ctls"></div>`;
        d.querySelector('summary span').textContent = gp.title;
        d.addEventListener('toggle', () => st.set({ openGroups: { ...open(), [gp.id]: d.open } }));
        const box = d.lastChild;
        for (const f of fields) {
          if (f.k === 'nodeCount') { box.appendChild(numCtl(f, c.nodes.length, (v) => setCount(v))); continue; }
          box.appendChild(control(f, p, setP));
        }
        if (gp.id === 'colours') {
          const r = document.createElement('div'); r.className = 'btnrow';
          r.innerHTML = Object.entries(CA.THEMES).map(([k, T]) => `<button class="ghost" type="button" data-theme-pick="${k}">${T.name}</button>`).join('');
          $$('button', r).forEach((b) => (b.onclick = () => {
            // a theme sets the whole look at once and clears any single colour picked by hand
            const keys = new Set([...CA.FIELDS.filter((f) => f.t === 'color').flatMap((f) => [f.k, f.k + 'Role']), ...Object.keys(CA.THEMES.reference.p)]);
            update((c) => { const p = { ...c.p }; keys.forEach((k) => delete p[k]); c.p = { ...p, ...CA.THEMES[b.dataset.themePick].p }; return c; }, 'layout');
            drawPanes(true);
          }));
          box.appendChild(r);
        }
        pane.appendChild(d);
      }
      if (tab === 'design') {
        const h = document.createElement('p'); h.className = 'hint';
        h.textContent = 'Drag a label sideways to scrub its value; hold Shift for bigger steps. Sizes are in the drawing\'s own pixels at its full width.';
        pane.appendChild(h);
      }
      pane.scrollTop = keep;
    }
    if (!skipNode) drawNodePane();
  }


  const NODE_FIELDS = [
    { k: 'label', label: 'Title', t: 'text', ph: 'What this step is' },
    { k: 'sub', label: 'Detail under the title', t: 'area', ph: 'Optional, one short line' },
    { k: 'step', label: 'Step', t: 'num', min: 1, max: 24, step: 1, flow: true, hint: 'Nodes that share a step arrive together as branches' },
    { k: 'lpos', label: 'Title position', t: 'select', opts: [['default', 'Same as the others'], ['below', 'Below'], ['above', 'Above'], ['right', 'Right'], ['inside', 'Inside the node']] },
    { k: 'icon', label: 'Icon', t: 'select' },
    { k: 'badge', label: 'Badge', t: 'seg', opts: CA.BADGE_OPTS },
    { k: 'look', label: 'Look', t: 'seg', opts: [['plain', 'Plain'], ['dark', 'Emphasis'], ['ghost', 'Pending']], hint: 'Emphasis fills the node; pending draws it dashed' },
    { k: 'bars', label: 'Placeholder lines', t: 'num', min: 0, max: 8, step: 1 },
    { k: 'h', label: 'Height', t: 'num', min: 0, max: 400, step: 1, unit: 'px', hint: '0 sizes it from its lines' },
    { k: 'space', label: 'Extra space before', t: 'num', min: -60, max: 200, step: 1, unit: 'px', flow: true, when: (n, c, i) => c.nodes.slice(0, i).some((m) => (m.step || 0) === (n.step || 0)), hint: 'Space from the branch before it' },
  ];
  const setNode = (i, patch, how = 'layout') => {
    update((c) => { c.nodes[i] = { ...c.nodes[i], ...patch }; return c; }, how);
    refreshPanes();
  };
  function drawNodePane() {
    shown.nd = visible().nd;
    const pane = $('#paneNode'); pane.textContent = '';
    const c = active(), i = selIndex();
    if (i < 0) {
      const h = document.createElement('p'); h.className = 'hint';
      h.textContent = 'Pick a node in the list on the left, or click one in the preview, to edit its words and look.';
      pane.appendChild(h); return;
    }
    const n = c.nodes[i];
    const head = document.createElement('p'); head.className = 'label'; head.textContent = `Node ${i + 1} of ${c.nodes.length}`;
    pane.appendChild(head);
    const box = document.createElement('div'); box.className = 'ctls';
    for (const f of NODE_FIELDS) {
      if (f.flow && c.type !== 'flow') continue;
      if (f.when && !f.when(n, c, i)) continue;
      const v = f.k === 'step' ? (n.step || 0) + 1 : n[f.k];
      let row;
      const fk = { ...f, k: 'node-' + f.k };
      if (f.t === 'text') row = textCtl(fk, v, (x) => { setNode(i, { label: x }, 'text'); });
      else if (f.t === 'area') row = textCtl(fk, v, (x) => { setNode(i, { sub: x }, 'text'); }, true);
      else if (f.t === 'num') row = numCtl(fk, v || 0, (x) => setNode(i, { [f.k]: f.k === 'step' ? x - 1 : x }));
      else if (f.k === 'lpos') row = selectCtl(fk, n.lpos || 'default', (x) => setNode(i, { lpos: x }));
      else if (f.t === 'select') row = selectCtl(fk, n.icon || 'none', (x) => setNode(i, { icon: x }), CA.ICON_OPTS.map((k) => [k, k === 'none' ? 'No icon' : k[0].toUpperCase() + k.slice(1)]));
      else if (f.k === 'badge') row = segCtl(fk, n.badge || 'none', (x) => setNode(i, { badge: x }));
      else if (f.k === 'look') row = segCtl(fk, n.look || (n.dark ? 'dark' : 'plain'), (x) => setNode(i, { look: x, dark: x === 'dark' }));
      box.appendChild(row);
    }
    pane.appendChild(box);
    const acts = document.createElement('div'); acts.className = 'btnrow';
    acts.innerHTML = '<button class="ghost" type="button" data-a="up">Move earlier</button><button class="ghost" type="button" data-a="down">Move later</button><button class="ghost" type="button" data-a="dup">Duplicate node</button><button class="ghost" type="button" data-a="del">Delete node</button>';
    acts.onclick = (e) => {
      const a = e.target.closest('[data-a]')?.dataset.a; if (!a) return;
      update((x) => {
        const ns = x.nodes;
        if (a === 'up' && i > 0) { [ns[i - 1], ns[i]] = [ns[i], ns[i - 1]]; S().sel[x.id] = i - 1; }
        if (a === 'down' && i < ns.length - 1) { [ns[i + 1], ns[i]] = [ns[i], ns[i + 1]]; S().sel[x.id] = i + 1; }
        if (a === 'dup') { ns.splice(i + 1, 0, { ...clone(ns[i]), label: (ns[i].label || 'Node') + ' copy' }); S().sel[x.id] = i + 1; }
        if (a === 'del' && ns.length > 1) { ns.splice(i, 1); S().sel[x.id] = Math.min(i, ns.length - 1); }
        return x;
      });
      drawNodePane(); markSel(); refreshPanes(); drawStory();
    };
    pane.appendChild(acts);
  }

  // ---------- preview and transport ----------
  const WIDTHS = { wide: 1040, mid: 720, phone: 358 };
  let players = [], frames = [], data = null, raf = 0;
  function dataFor(c, tag) { return CA.toData(c, tag + c.id); }
  function drawPreview(keepT, autoplay) {
    const box = $('#frames');
    players.forEach((p) => p.destroy());
    players = []; frames = [];
    box.textContent = '';
    const c = active();
    const cmp = S().compare === true ? 'start' : S().compare || 'none';
    // the other dark version of this concept: on the page black if it is on Mondai's green black, and the other way round
    const onPage = CA.params(c).ground === CA.THEMES.portfolio.p.ground;
    const other = { ...c, p: onPage ? Object.fromEntries(Object.entries(c.p || {}).filter(([k]) => !(k in CA.THEMES.portfolio.p))) : { ...c.p, ...CA.THEMES.portfolio.p } };
    const list = [{ title: cmp === 'start' ? 'Now' : cmp === 'themes' ? (onPage ? 'On the page black (now)' : 'On Mondai green black (now)') : '', c }];
    if (cmp === 'themes') list.unshift({ title: onPage ? 'On Mondai green black' : 'On the page black', c: other, side: true });
    if (cmp === 'start' && c.origin) list.unshift({ title: 'As it started', c: { ...c, type: c.origin.type, p: c.origin.p, nodes: c.origin.nodes, beats: c.origin.beats || [], story: c.origin.story || '', captions: c.origin.captions || [] }, side: true });
    const fw = WIDTHS[S().w];
    for (const it of list) {
      const wrap = document.createElement('div'); wrap.className = 'fwrap';
      const h = document.createElement('div'); h.className = 'ftitle'; h.innerHTML = '<span></span><span class="scale"></span>';
      h.firstChild.textContent = it.title || `${it.c.name}, ${CA.TYPES[it.c.type].name.toLowerCase()} with ${it.c.nodes.length} nodes`;
      wrap.appendChild(h);
      const fit = document.createElement('div'); fit.className = 'fit';
      const frame = document.createElement('div'); frame.className = 'frame page';
      const d = dataFor(it.c, it.side ? 'a' : 'm');
      frame.style.width = fw + 32 + 'px';
      // the frame is the case study page itself, so the drawing shows on the colour it will sit on
      frame.style.setProperty('--pg', '#040405');
      const host = document.createElement('figure');
      frame.appendChild(host); fit.appendChild(frame); wrap.appendChild(fit); box.appendChild(wrap);
      const reduce = S().reduced;
      const pl = ConceptPlayer.mount(host, d, { manual: true, reduce, force: true, width: fw, onTime: it.side ? null : onTime, onEnd: () => setPlaying(false) });
      players.push(pl); frames.push({ fit, frame, host });
      if (it.c === c) data = d;
      host.addEventListener('click', (e) => {
        const g = e.target.closest('.ca__node'); if (!g || it.side) return;
        const idx = [...host.querySelectorAll('.ca__node')].indexOf(g);
        if (idx >= 0) selectNode(idx, true);
      });
    }
    fitFrames();
    const main = players[players.length - 1];
    const tt = S().reduced ? main.total : keepT != null ? Math.min(keepT, main.total) : 0;
    players.forEach((p) => p.seek(tt));
    drawTicks(main);
    markSel();
    if (autoplay && !S().reduced) play(0);
    else onTime(tt, null);
  }
  function fitFrames() {
    const avail = $('#frames').getBoundingClientRect().width;
    const stage = $('#stage'), phone = matchMedia('(max-width: 900px)').matches;
    const room = (stage.clientHeight - 64 - frames.length * 30 - (frames.length - 1) * 22) / Math.max(1, frames.length);
    for (const f of frames) {
      const w = f.frame.offsetWidth, h = f.frame.offsetHeight;
      const s = Math.min(1, avail / w, phone ? 1 : Math.max(0.2, room / h));
      f.frame.style.transform = `scale(${s})`;
      f.fit.style.height = Math.ceil(h * s) + 'px';
      f.fit.style.width = Math.ceil(w * s) + 'px';
      f.fit.style.margin = '0 auto';
    }
    const f0 = frames[0], s = f0 ? Math.min(1, avail / f0.frame.offsetWidth, phone ? 1 : Math.max(0.2, room / f0.frame.offsetHeight)) : 1;
    $$('.ftitle .scale').forEach((e) => (e.textContent = s < 1 ? `Shown at ${Math.round(s * 100)} percent to fit` : 'Shown at full size'));
  }
  new ResizeObserver(() => fitFrames()).observe($('#frames'));
  new ResizeObserver(() => fitFrames()).observe($('#stage'));
  function markSel() {
    const i = selIndex();
    frames.forEach((f, k) => {
      if (frames.length > 1 && k === 0) return;
      $$('.ca__node', f.host).forEach((g, j) => g.classList.toggle('is-sel', j === i));
    });
  }
  function drawTicks(pl) {
    const wrap = $('#scrubWrap');
    $$('.tk', wrap).forEach((t) => t.remove());
    const sc = $('#scrub');
    sc.max = Math.round(pl.total);
    pl.steps.forEach((s, i) => {
      if (!i) return;
      const t = document.createElement('span'); t.className = 'tk';
      t.style.left = `calc(7px + (100% - 14px) * ${(s.start / pl.total).toFixed(4)})`;
      wrap.appendChild(t);
    });
  }
  function onTime(t) {
    const main = players[players.length - 1];
    if (!main) return;
    $('#scrub').value = Math.round(t);
    $('#clock').textContent = `${(t / 1000).toFixed(1)} s of ${(main.total / 1000).toFixed(1)} s`;
    let k = 0; main.steps.forEach((s, i) => { if (t >= s.start) k = i; });
    $('#stepName').textContent = main.steps.length ? `Step ${k + 1} of ${main.steps.length}: ${main.steps[k].name || 'untitled'}` : '';
    const ts = { ...(S().t || {}) }; ts[active().id] = Math.round(t);
    S().t = ts;
  }
  let playing = false;
  function setPlaying(on) {
    playing = on;
    $('#playText').textContent = on ? 'Pause' : 'Play';
    $('#play').setAttribute('aria-label', on ? 'Pause' : 'Play');
    $('#playIcon').innerHTML = on ? '<path d="M6 4.5h3v11H6zM11 4.5h3v11h-3z"/>' : '<path d="M6 4.5v11l9.5-5.5z"/>';
    cancelAnimationFrame(raf);
    if (on) {
      const main = players[players.length - 1];
      const t0 = performance.now() - main.t;
      const loop = (now) => {
        if (!playing) return;
        const t = now - t0;
        if (t >= main.total) { players.forEach((p) => p.seek(main.total)); onTime(main.total); setPlaying(false); return; }
        players.forEach((p) => p.seek(t)); onTime(t);
        raf = requestAnimationFrame(loop);
      };
      raf = requestAnimationFrame(loop);
    }
  }
  function play(from) {
    const main = players[players.length - 1];
    if (!main) return;
    if (S().reduced) { players.forEach((p) => p.seek(main.total)); onTime(main.total); setNote(); return; }
    if (from != null) players.forEach((p) => p.seek(from));
    if (main.t >= main.total - 1) players.forEach((p) => p.seek(0));
    setPlaying(true);
  }
  const seekAll = (t) => { setPlaying(false); players.forEach((p) => p.seek(t)); onTime(players[players.length - 1].t); };
  $('#play').onclick = () => (playing ? setPlaying(false) : play());
  $('#replay').onclick = () => play(0);
  $('#scrub').addEventListener('input', () => seekAll(+$('#scrub').value));
  const stepTo = (dir) => {
    const main = players[players.length - 1]; if (!main) return;
    const ends = [0, ...main.steps.map((s) => s.start + s.dur)];
    const t = main.t;
    const next = dir > 0 ? ends.find((e) => e > t + 1) : [...ends].reverse().find((e) => e < t - 1);
    seekAll(next == null ? (dir > 0 ? main.total : 0) : next);
  };
  $('#prevStep').onclick = () => stepTo(-1);
  $('#nextStep').onclick = () => stepTo(1);
  document.addEventListener('keydown', (e) => {
    const a = document.activeElement;
    if (a && a !== document.body && (/^(INPUT|TEXTAREA|SELECT)$/.test(a.tagName) || a.closest('[role=tablist]') || a.closest('.menu'))) return;
    if (e.key === ' ') { e.preventDefault(); $('#play').click(); }
    if (e.key === 'ArrowRight') { e.preventDefault(); stepTo(1); }
    if (e.key === 'ArrowLeft') { e.preventDefault(); stepTo(-1); }
  });
  function setNote() {
    $('#reduced').checked = S().reduced;
    $('#play').disabled = S().reduced; $('#replay').disabled = S().reduced;
    $('#play').title = S().reduced ? 'Reduced motion is on: the drawing shows its finished state' : '';
  }

  // ---------- view bar ----------
  $$('[data-w]').forEach((b) => (b.onclick = () => { st.set({ w: b.dataset.w }); render('view'); }));
  $$('[data-cmp]').forEach((b) => (b.onclick = () => { st.set({ compare: b.dataset.cmp }); render('view'); }));
  $('#reduced').addEventListener('input', () => { st.set({ reduced: $('#reduced').checked }); setNote(); render('view'); });

  // ---------- export ----------
  const slug = (s) => (s || 'concept').toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim().replace(/ /g, '_') || 'concept';
  function staticMarkup(d) {
    const host = document.createElement('figure');
    host.style.cssText = 'position:fixed;left:-99999px;top:0;width:1040px';
    document.body.appendChild(host);
    const pl = ConceptPlayer.mount(host, d, { manual: true, reduce: true, width: 1040 });
    const html = host.innerHTML;
    pl.destroy(); host.remove();
    return html;
  }
  function exportText(kind) {
    const c = active(), d = CA.toData(c, 'x' + uid());
    const id = 'ca_' + slug(c.name);
    const css = ConceptPlayer.CSS.trim();
    if (kind === 'css') return `/* ${c.name}: the styles every concept snippet shares. Colours and sizes come in as custom properties on the drawing. */\n${css}\n`;
    const gf = { 'Heebo': 'Heebo:wght@400;500;700', 'IBM Plex Mono': 'IBM+Plex+Mono:wght@400;500;700', 'Instrument Sans': 'Instrument+Sans:wght@400;500;600' };
    const fams = (d.fonts || []).filter((f) => gf[f]).map((f) => 'family=' + gf[f]);
    // Satoshi is not on Google Fonts; it comes from Fontshare, its own free source (the portfolio already loads it)
    const fontLink = [fams.length ? `<link rel="stylesheet" href="https://fonts.googleapis.com/css2?${fams.join('&')}&display=swap">` : '', (d.fonts || []).includes('Satoshi') ? '<link rel="stylesheet" href="https://api.fontshare.com/v2/css?f[]=satoshi@400,500,700&display=swap">' : ''].filter(Boolean).join('\n');
    const snippet = [
      fontLink,
      `<figure class="ca" data-ca="${id}_data" aria-label="${ConceptPlayer.esc(c.name)}">${staticMarkup(d)}</figure>`,
      `<script type="application/json" id="${id}_data">${JSON.stringify(d).replace(/</g, '\\u003c')}<\/script>`,
      `<style id="ca-style">${css}</style>`,
      `<script>if(!window.ConceptPlayer){${ConceptPlayer.source}}ConceptPlayer.auto();<\/script>`,
    ].filter(Boolean).join('\n');
    if (kind === 'snippet') return snippet;
    return `<!DOCTYPE html>\n<html lang="en">\n<head>\n<meta charset="utf-8">\n<meta name="viewport" content="width=device-width, initial-scale=1">\n<title>${ConceptPlayer.esc(c.name)}</title>\n<style>body{margin:0;background:${d.tokens.ground}}main{max-width:1040px;margin:0 auto;padding:48px 16px 120vh}</style>\n</head>\n<body>\n<main>\n${snippet}\n</main>\n</body>\n</html>\n`;
  }
  let exKind = 'snippet';
  const dlg = $('#exportDialog');
  function showExport() {
    $$('[data-ex]', dlg).forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.ex === exKind)));
    $('#exportCode').textContent = exportText(exKind);
    $('#exportNote').textContent = exKind === 'css'
      ? 'The shared stylesheet on its own. The snippet already carries it; use this to move it into the site stylesheet.'
      : exKind === 'page'
        ? 'A whole page with the drawing in it. Paste it into an empty .html file to open it on its own or check it on a phone.'
        : 'Paste the snippet where the drawing should sit. It carries its own styles and script, plays when scrolled into view and shows the finished drawing to anyone with reduced motion on.';
  }
  $('#exportBtn').onclick = () => { showExport(); dlg.showModal(); };
  dlg.addEventListener('click', async (e) => {
    const k = e.target.closest('[data-ex]');
    if (k) { exKind = k.dataset.ex; showExport(); }
    if (e.target.closest('[data-close]') || e.target === dlg) dlg.close();
  });
  $('#exportCopy').onclick = async () => {
    const b = $('#exportCopy');
    try { await navigator.clipboard.writeText($('#exportCode').textContent); b.textContent = 'Copied'; }
    catch (er) { const r = document.createRange(); r.selectNodeContents($('#exportCode')); getSelection().removeAllRanges(); getSelection().addRange(r); b.textContent = 'Selected, press copy'; }
    setTimeout(() => (b.textContent = 'Copy'), 1500);
  };


  // ---------- send back ----------
  function describe(c) {
    const p = CA.params(c), base = { ...CA.DEF, ...(CA.TYPES[c.type].defaults || {}) };
    const out = [`${c.name} (${CA.TYPES[c.type].name}, ${c.nodes.length} nodes)`];
    const changed = CA.FIELDS.filter((f) => !f.derived && (!f.only || f.only.includes(c.type)) && (!f.when || f.when(p, c)) && JSON.stringify(p[f.k]) !== JSON.stringify(base[f.k]));
    out.push(changed.length ? '  Changed from the defaults:' : '  No values changed from the defaults.');
    for (const f of changed) out.push(`    ${f.label}: ${p[f.k]}${f.unit ? ' ' + f.unit : ''}${f.t === 'color' && p[f.k + 'Role'] ? ' (Mondai ' + p[f.k + 'Role'] + ')' : ''} (default ${base[f.k]}${f.unit ? ' ' + f.unit : ''})`);
    for (const k of ['nodeEaseCustom', 'lineEaseCustom']) if (p[k.replace('Custom', '')] === 'custom') out.push(`    ${k === 'nodeEaseCustom' ? 'Node' : 'Line'} curve: cubic-bezier(${p[k].join(', ')})`);
    out.push('  Nodes:');
    (c.beats || []).forEach((b, i) => {
      const D = CA.DEVICES[b.dev]; if (!D) return;
      const vals = D.fields.map((f) => `${f.label.toLowerCase()} ${b[f.k]}${f.unit ? ' ' + f.unit : ''}`).join(', ');
      out.push(`  Beat ${i + 1}: ${D.name}` + (D.target ? ` on ${b.node < 0 ? 'the whole picture' : (c.nodes[b.node] || {}).label || 'node ' + (b.node + 1)}` : '') + (b.sentence && !D.global ? ` ("${b.sentence}")` : '') + (b.with ? ', with the beat before' : '') + `: ${vals}`);
    });
    if (c.story) out.push(`  Story: ${c.story}`);
    c.nodes.forEach((n, i) => out.push(`    ${i + 1}. ${n.label || 'Untitled'}${n.sub ? ' / ' + n.sub : ''}` + (c.type === 'flow' ? `, step ${(n.step || 0) + 1}` : '') + `, icon ${n.icon || 'none'}, ${n.bars || 0} lines` + ((n.look || (n.dark ? 'dark' : 'plain')) !== 'plain' ? ', ' + (n.look === 'ghost' ? 'pending' : 'emphasis') : '') + (n.badge && n.badge !== 'none' ? `, badge ${n.badge}` : '') + (n.h ? `, height ${n.h} px` : '') + (n.space ? `, extra space ${n.space} px` : '')));
    return out.join('\n');
  }
  $('#sendBtn').onclick = () => {
    const s = S();
    const text = ['Concept animator, sent back', '', `Open tab: ${active().name}`, '', ...s.concepts.map(describe).join('\n\n').split('\n'), '', 'Exact values (JSON):',
      JSON.stringify({ concepts: s.concepts.map(({ id, name, type, p, nodes, beats, story, captions }) => ({ id, name, type, p, nodes, beats, story, captions })), presets: s.presets }, null, 1)].join('\n');
    Tool.send('Send back to the chat', text);
  };

  // ---------- render ----------
  function render(how) {
    const keep = (S().t || {})[active().id];
    if (how === 'all' || how === 'chrome') drawTabs();
    if (how === 'all') { drawNodes(); drawPresets(); drawPanes(); drawStory(); }
    if (how === 'layout' || how === 'text') { drawNodes(); if (how === 'layout') drawCountField(); }
    if (how === 'beats') drawStory();
    $$('[data-w]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.w === S().w)));
    $$('[data-cmp]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.cmp === (S().compare === true ? 'start' : S().compare || 'none'))));
    setNote();
    if (how === 'chrome') { fitFrames(); return; }
    setPlaying(false);
    drawPreview(how === 'motion' ? 0 : keep, how === 'motion');
  }
  function drawCountField() {
    const row = $('#paneDesign [data-k=nodeCount]');
    if (!row) return;
    const n = active().nodes.length;
    $$('input', row).forEach((i) => { if (document.activeElement !== i) i.value = n; });
    if (selIndex() >= 0 && !$('#paneNode').contains(document.activeElement)) drawNodePane();
  }

  // ---------- story: the picture told as beats ----------
  const setBeat = (j, patch) => update((c) => { c.beats = (c.beats || []).slice(); c.beats[j] = { ...c.beats[j], ...patch }; return c; }, 'motion');
  function drawStory() {
    const pane = $('#paneStory'); const keep = pane.scrollTop; pane.textContent = '';
    const c = active(), beats = c.beats || [];
    const intro = document.createElement('p'); intro.className = 'hint';
    intro.textContent = 'A concept is a short visual story. Its nodes arrive step by step, then each beat plays in order with one sentence in the step bar.';
    pane.appendChild(intro);
    const top = document.createElement('div'); top.className = 'ctls'; top.style.paddingTop = '12px';
    top.appendChild(textCtl({ k: 'story', label: 'The whole story in one paragraph (read out by screen readers)', ph: 'What the picture shows, start to end' }, c.story || '', (v) => update((x) => { x.story = v; return x; }, 'text'), true));
    pane.appendChild(top);
    // arrival captions, one per step
    const main = players[players.length - 1];
    const arrivals = main ? main.steps.filter((s) => !s.beat) : [];
    const cap = document.createElement('details'); cap.className = 'group'; cap.open = !!open().captions; cap.dataset.g = 'captions';
    cap.innerHTML = `<summary><span>Step bar sentences for the arrivals</span>${chev}</summary><div class="ctls"></div>`;
    cap.addEventListener('toggle', () => st.set({ openGroups: { ...open(), captions: cap.open } }));
    arrivals.forEach((s, i) => {
      const row = textCtl({ k: 'cap-' + i, label: `Step ${i + 1}`, ph: s.name || 'untitled' }, (c.captions || [])[i] || '', (v) => update((x) => { x.captions = (x.captions || []).slice(); x.captions[i] = v; return x; }, 'motion'));
      cap.lastChild.appendChild(row);
    });
    pane.appendChild(cap);
    // beats
    beats.forEach((b, j) => {
      const D = CA.DEVICES[b.dev]; if (!D) return;
      const d = document.createElement('details'); d.className = 'group'; d.open = true; d.dataset.beat = j;
      d.innerHTML = `<summary><span></span>${chev}</summary><div class="ctls"></div>`;
      d.querySelector('summary span').textContent = `Beat ${j + 1}: ${D.name}`;
      const box = d.lastChild;
      const blurb = document.createElement('p'); blurb.className = 'hint'; blurb.textContent = D.blurb; box.appendChild(blurb);
      if (!D.global) box.appendChild(textCtl({ k: `beat-${j}-sentence`, label: 'Step bar sentence', ph: 'One present tense sentence' }, b.sentence, (v) => setBeat(j, { sentence: v })));
      if (D.target) {
        const opts = c.nodes.map((n, i) => [String(i), n.label || 'Node ' + (i + 1)]);
        if (D.target === 'nodeOrAll') opts.unshift(['-1', 'The whole picture']);
        box.appendChild(selectCtl({ k: `beat-${j}-node`, label: b.dev === 'dot' || b.dev === 'drift' ? 'Along the line into' : 'On' }, String(b.node), (v) => setBeat(j, { node: +v }), opts));
      }
      for (const f of D.fields) {
        const fk = { ...f, k: `beat-${j}-${f.k}` };
        box.appendChild(f.t === 'text' ? textCtl(fk, b[f.k], (v) => setBeat(j, { [f.k]: v })) : numCtl(fk, b[f.k], (v) => setBeat(j, { [f.k]: v })));
      }
      if (!D.global && j > 0) box.appendChild(switchCtl({ k: `beat-${j}-with`, label: 'Plays together with the beat before' }, !!b.with, (v) => setBeat(j, { with: v })));
      const acts = document.createElement('div'); acts.className = 'btnrow';
      // global beats change the whole play and have no place in the order, so only timed beats move
      acts.innerHTML = (D.global ? '' : '<button class="ghost" type="button" data-b="up">Move earlier</button><button class="ghost" type="button" data-b="down">Move later</button>') + '<button class="ghost" type="button" data-b="del">Delete beat</button>';
      acts.onclick = (e) => {
        const a = e.target.closest('[data-b]')?.dataset.b; if (!a) return;
        update((x) => {
          const bs = (x.beats || []).slice();
          const timed = (i) => bs[i] && !CA.DEVICES[bs[i].dev].global;
          let k = j;
          if (a === 'up') { k = j - 1; while (k >= 0 && !timed(k)) k--; }
          if (a === 'down') { k = j + 1; while (k < bs.length && !timed(k)) k++; }
          if (a !== 'del' && timed(k)) [bs[k], bs[j]] = [bs[j], bs[k]];
          if (a === 'del') bs.splice(j, 1);
          x.beats = bs; return x;
        }, 'motion');
        drawStory();
      };
      box.appendChild(acts);
      pane.appendChild(d);
    });
    // add a beat
    const add = document.createElement('div'); add.className = 'ctls'; add.style.paddingTop = '12px';
    const have = new Set(beats.map((b) => b.dev));
    const choices = Object.entries(CA.DEVICES).filter(([k, D]) => !(D.global && have.has(k)));
    const row = selectCtl({ k: 'addBeatDev', label: 'Add a beat' }, S().nextDev && choices.some(([k]) => k === S().nextDev) ? S().nextDev : choices[0][0], (v) => { st.set({ nextDev: v }); blurb.textContent = CA.DEVICES[v].blurb; }, choices.map(([k, D]) => [k, D.name]));
    row.removeAttribute('data-k'); row.id = 'addBeatRow';
    add.appendChild(row);
    const blurb = document.createElement('p'); blurb.className = 'hint'; blurb.textContent = CA.DEVICES[$('select', row).value].blurb; add.appendChild(blurb);
    const btn = document.createElement('button'); btn.type = 'button'; btn.className = 'ghost'; btn.id = 'addBeat'; btn.textContent = 'Add this beat';
    btn.onclick = () => {
      const dev = $('select', row).value;
      const sel = Math.max(0, selIndex());
      update((x) => { x.beats = [...(x.beats || []), CA.newBeat(dev, CA.DEVICES[dev].target === 'nodeOrAll' ? -1 : sel)]; return x; }, 'motion');
      drawStory();
    };
    add.appendChild(btn);
    pane.appendChild(add);
    pane.scrollTop = keep;
  }

  Tool.shell(st); Tool.tabs(st);
  render('all');
  // play once on open, so the first look is the motion itself
  (document.fonts ? document.fonts.ready : Promise.resolve()).then(() => { render('view'); if (!S().reduced) play(0); });
  window.__CA = { st, players: () => players, play, seekAll, exportText, describe, active, render, drawStory };
})();
