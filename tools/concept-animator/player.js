// Concept player: draws a concept scene and plays it step by step, as a pure function of time.
// One source for the editor preview and for every exported snippet (the export inlines this whole file).
//
// The motion model ("rise", measured from the reference page and rebuilt here in our own code):
//   for each step in order, the connectors leading into it draw in the direction they point;
//   when they are most of the way there, the step's nodes fade in and settle a few pixels up;
//   the next step starts once the slower of the two has finished, never sooner than the step minimum.
// Every timing, distance and curve is a parameter in data.motion, so the editor can expose it.
(function boot(g) {
  'use strict';
  const NS = 'http://www.w3.org/2000/svg';

  // ---------- easing: cubic bezier solved for x, so the curves match CSS cubic-bezier() ----------
  const EASES = {
    settle: [0.22, 1, 0.36, 1],
    draw: [0.45, 0, 0.2, 1],
    standard: [0.4, 0, 0.2, 1],
    sine: [0.37, 0, 0.63, 1],
    out: [0, 0, 0.2, 1],
    linear: [0, 0, 1, 1],
  };
  function bezier(c) {
    const [x1, y1, x2, y2] = c;
    if (x1 === y1 && x2 === y2) return (x) => x;
    const A = (a, b) => 1 - 3 * b + 3 * a, B = (a, b) => 3 * b - 6 * a, C = (a) => 3 * a;
    const f = (t, a, b) => ((A(a, b) * t + B(a, b)) * t + C(a)) * t;
    const d = (t, a, b) => 3 * A(a, b) * t * t + 2 * B(a, b) * t + C(a);
    return (x) => {
      if (x <= 0) return 0;
      if (x >= 1) return 1;
      let t = x;
      for (let i = 0; i < 8; i++) {
        const s = d(t, x1, x2);
        if (Math.abs(s) < 1e-6) break;
        t -= (f(t, x1, x2) - x) / s;
      }
      if (t < 0 || t > 1 || Math.abs(f(t, x1, x2) - x) > 1e-4) {
        let lo = 0, hi = 1; t = x;
        for (let i = 0; i < 30; i++) { const v = f(t, x1, x2); if (Math.abs(v - x) < 1e-6) break; if (v < x) lo = t; else hi = t; t = (lo + hi) / 2; }
      }
      return f(t, y1, y2);
    };
  }
  const curve = (name, custom) => (name === 'custom' && custom ? custom : EASES[name] || EASES.settle);

  // ---------- icons: our own line drawings on a 24 grid ----------
  const ICONS = {
    none: '',
    dots: '<circle cx="6" cy="12" r="3"/><circle cx="12" cy="12" r="3"/><circle cx="18" cy="12" r="3"/>',
    grid: '<rect x="4" y="4" width="7" height="7" rx=".5"/><rect x="13" y="4" width="7" height="7" rx=".5"/><rect x="4" y="13" width="7" height="7" rx=".5"/><rect x="13" y="13" width="7" height="7" rx=".5"/>',
    layout: '<rect x="4" y="4" width="16" height="16" rx=".5"/><path d="M4 9h16M10 9v11"/>',
    list: '<path d="M9 7h11M9 12h11M9 17h11"/><path d="M4.5 7h.01M4.5 12h.01M4.5 17h.01" stroke-width="2.4" stroke-linecap="round"/>',
    spark: '<path d="M12 3c.6 4.6 3.4 7.4 8 8-4.6.6-7.4 3.4-8 8-.6-4.6-3.4-7.4-8-8 4.6-.6 7.4-3.4 8-8z"/>',
    checks: '<path d="M4 7.5l2 2 3.5-4M4 15.5l2 2 3.5-4M12 8h8M12 16h8"/>',
    check: '<rect x="4" y="4" width="16" height="16" rx=".5"/><path d="M8 12.5l3 3 5-6"/>',
    filter: '<path d="M4 5h16l-6.2 7.6V19l-3.6-1.8v-4.6z"/>',
    person: '<circle cx="12" cy="8.5" r="3.5"/><path d="M5 19.5c.9-3.4 3.6-5 7-5s6.1 1.6 7 5"/>',
    layers: '<path d="M12 4l8 4-8 4-8-4z"/><path d="M4 12l8 4 8-4M4 16l8 4 8-4"/>',
    loop: '<path d="M19 12a7 7 0 1 1-2.1-5"/><path d="M17.5 3.5v3.8h-3.8"/>',
    doc: '<path d="M7 3.5h7l4 4v13H7z"/><path d="M14 3.5v4h4M9.5 12h6M9.5 15.5h6"/>',
    code: '<path d="M9 7l-5 5 5 5M15 7l5 5-5 5"/>',
    flag: '<path d="M6 21V4M6 4h11l-2 4 2 4H6"/>',
    bolt: '<path d="M13 3L5 13.5h6L10 21l8-10.5h-6z"/>',
    eye: '<path d="M3 12s3.5-6 9-6 9 6 9 6-3.5 6-9 6-9-6-9-6z"/><circle cx="12" cy="12" r="2.6"/>',
    chat: '<path d="M4 5h16v11H9l-5 4z"/>',
    target: '<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="4"/><circle cx="12" cy="12" r=".6"/>',
  };
  const BADGES = { none: '', person: ICONS.person, check: '<path d="M7 12.5l3.2 3.2L17 9"/>', dot: '<circle cx="12" cy="12" r="3.5" fill="currentColor" stroke="none"/>' };

  // ---------- the stylesheet every copy of the player carries; tokens are custom properties ----------
  const CSS = `
.ca{position:relative;margin:0;font-family:var(--ca-font);color:var(--ca-ink)}
.ca__slot{background:var(--ca-ground);border-radius:var(--ca-frame-r,0px)}
.ca__slot.is-slot{background:var(--ca-slot);padding:var(--ca-slot-pad)}
@media (max-width:640px){.ca__slot.is-slot{padding:calc(var(--ca-slot-pad) / 2)}}
.ca__stage{position:relative;container-type:inline-size}
.ca__in{position:absolute;inset:0;--u:calc(100cqw / var(--ca-w))}
.ca__links{position:absolute;inset:0;width:100%;height:100%;overflow:visible;pointer-events:none}
.ca__links path{fill:none;stroke:var(--ca-ink);stroke-linecap:butt;stroke-linejoin:miter}
.ca__links .ca__head{stroke-linecap:round;stroke-linejoin:round}
.ca__links .ca__head.is-dot{stroke-linecap:round}
.ca__links .ca__dot{fill:var(--ca-accent);stroke:none}
.ca__links .ca__mask{stroke:#fff}
.ca__node{position:absolute;will-change:transform,opacity}
.ca__card{position:absolute;inset:0;background:var(--ca-card);box-shadow:inset 0 0 0 calc(var(--ca-bw) * var(--u)) var(--ca-stroke);border-radius:calc(var(--ca-r) * var(--u));overflow:visible}
.ca__node.is-dark .ca__card{background:var(--ca-dark);box-shadow:none}
.ca__node.is-ghost .ca__card{background:transparent;box-shadow:none}
.ca__ghost{position:absolute;inset:0;width:100%;height:100%;overflow:visible;pointer-events:none}
.ca__ghost rect{fill:none;stroke:var(--ca-ghost)}
.ca__node.is-ghost .ca__icon{color:var(--ca-ghost)}
.ca__icon{position:absolute;left:calc(var(--ca-ix) * var(--u));top:calc(var(--ca-iy) * var(--u));width:calc(var(--ca-is) * var(--u));height:calc(var(--ca-is) * var(--u));color:var(--ca-ink);overflow:visible}
.ca__node.is-dark .ca__icon{color:var(--ca-dark-ink)}
.ca__icon *{fill:none;stroke:currentColor;stroke-width:var(--ca-iw);stroke-linecap:round;stroke-linejoin:round}
.ca__bar{position:absolute;left:calc(var(--ca-bx) * var(--u));height:calc(var(--ca-bh) * var(--u));background:var(--ca-skel);border-radius:calc(var(--ca-br) * var(--u))}
.ca__node.is-dark .ca__bar{background:var(--ca-dark-skel)}
.ca__badge{position:absolute;width:calc(var(--ca-bd) * var(--u));height:calc(var(--ca-bd) * var(--u));margin:calc(var(--ca-bd) * var(--u) / -2) 0 0 calc(var(--ca-bd) * var(--u) / -2);border-radius:50%;background:var(--ca-card);box-shadow:inset 0 0 0 calc(var(--ca-bw) * var(--u)) var(--ca-accent2);color:var(--ca-accent2);display:grid;place-items:center}
.ca__badge svg{width:64%;height:64%;overflow:visible}
.ca__badge svg *{fill:none;stroke:currentColor;stroke-width:var(--ca-iw);stroke-linecap:round;stroke-linejoin:round}
.ca__label{position:absolute;width:calc(var(--ca-lw) * var(--u));text-align:var(--ca-la,left)}
.ca__t{display:block;font-family:var(--ca-lfont);font-size:calc(var(--ca-ls) * var(--u));line-height:calc(var(--ca-llh) * var(--u));font-weight:var(--ca-lwt);letter-spacing:var(--ca-ltr);text-transform:var(--ca-lcase);color:var(--ca-muted)}
.ca__node.is-strong .ca__t{color:var(--ca-strong)}
.ca__node.is-dark .ca__label.is-inside .ca__t,.ca__node.is-dark .ca__label.is-inside .ca__s{color:var(--ca-dark-ink)}
.ca__node.is-dark .ca__label.is-inside .ca__s{opacity:.75}
.ca__s{display:block;margin-top:calc(var(--ca-sg) * var(--u));font-size:calc(var(--ca-ss) * var(--u));line-height:calc(var(--ca-slh) * var(--u));font-weight:var(--ca-swt);color:var(--ca-muted)}
.ca__steps{position:relative;height:30px;margin-top:var(--ca-bar-gap,16px);font-family:var(--ca-font)}
.ca__steps[hidden]{display:none}
.ca__track,.ca__fill{position:absolute;left:0;top:0;height:2px;width:100%}
.ca__track{background:var(--ca-skel)}
.ca__fill{background:var(--ca-accent);transform-origin:0 50%;transform:scaleX(0)}
.ca__tick{position:absolute;top:-3px;width:1px;height:8px;background:var(--ca-muted)}
.ca__text{position:absolute;left:0;top:10px;display:flex;font-size:13px;line-height:20px;white-space:nowrap}
.ca__n{color:var(--ca-muted);min-width:56px;padding-right:12px;font-family:var(--ca-lfont);font-size:12px;letter-spacing:.1em;text-transform:uppercase;font-variant-numeric:tabular-nums}
.ca__name{color:var(--ca-strong)}
.ca__chip{position:absolute;left:50%;white-space:nowrap;transform:translateX(-50%);background:var(--ca-flag);color:var(--ca-ground);font-family:var(--ca-lfont);font-size:calc(var(--ca-ls) * 0.8 * var(--u));line-height:1;letter-spacing:var(--ca-ltr);text-transform:uppercase;font-weight:600;padding:calc(4 * var(--u)) calc(6 * var(--u));border-radius:calc(2 * var(--u));pointer-events:none}
.ca__heavy{position:absolute;inset:0;background:var(--ca-dark);border-radius:inherit;opacity:0}
.ca__wrong{position:absolute;inset:0;width:100%;height:100%;overflow:visible;pointer-events:none}
.ca__wrong rect{fill:var(--ca-card);stroke:var(--ca-ghost)}
.ca__sweep{position:absolute;pointer-events:none;opacity:0}
.ca__sweep i{position:absolute;left:0;right:0;bottom:0;background:var(--ca-accent)}
.ca__sweep b{position:absolute;left:0;right:0;bottom:0;height:calc(1 * var(--u));background:var(--ca-accent)}
.ca .sr{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap}
`;

  // ---------- timeline: when every link draws and every node arrives ----------
  function plan(scene, m, story) {
    const pace = m.pace || 1;
    const nodeEase = bezier(curve(m.nodeEase, m.nodeEaseCustom));
    const lineEase = bezier(curve(m.lineEase, m.lineEaseCustom));
    const ids = [...new Set([...scene.nodes.map((n) => n.step), ...scene.links.map((l) => l.step)])].sort((a, b) => a - b);
    let order = ids.slice();
    if (m.order === 'reverse') order.reverse();
    const lineDur = (len) => Math.min(m.lineMax, m.lineBase + (len * m.linePer100) / 100);
    const nodes = scene.nodes.map(() => ({ start: 0, dur: m.nodeDur * pace }));
    const links = scene.links.map((l) => ({ start: 0, dur: lineDur(l.len) * pace }));
    const steps = [];
    let t = m.delay * pace;
    const together = m.order === 'together';
    for (const s of order) {
      const into = scene.links.map((l, i) => [l, i]).filter(([l]) => l.step === s);
      let lead = 0;
      // a link that waits for another starts when that one is a set share of the way drawn
      for (const [l, i] of into) if (!l.after) links[i].start = t;
      for (const [l, i] of into) if (l.after) { const [j, f] = l.after; links[i].start = links[j].start + links[j].dur * f; }
      for (const [, i] of into) lead = Math.max(lead, links[i].start - t + links[i].dur);
      const mine = scene.nodes.map((n, i) => [n, i]).filter(([n]) => n.step === s);
      const nodeStart = t + lead * m.overlap;
      mine.forEach(([, i], k) => { nodes[i].start = nodeStart + k * m.stagger * pace; });
      const last = mine.length ? nodeStart + (mine.length - 1) * m.stagger * pace + m.nodeDur * pace : t + lead;
      const span = Math.max(m.stepMin * pace, last - t, t + lead - t);
      const cap = story && story.captions && story.captions[steps.length];
      const name = cap || mine.map(([n]) => n.label).filter(Boolean).join(', ') || (into.find(([l]) => l.name) || [{}])[0].name || '';
      steps.push({ start: t, dur: span, name, step: s });
      if (!together) t += span; else steps[steps.length - 1].dur = span;
    }
    let total = together ? Math.max(...steps.map((s) => s.start + s.dur), 0) : t;
    // story beats play after the arrival, in order; a beat set to play with the one before shares its start
    if (together) t = total;
    const beats = [];
    let last = null;
    for (const b of (story && story.beats) || []) {
      const d = (b.dev === 'wrong' ? b.swapAt + b.swapDur : b.dev === 'drift' ? b.period : b.dur) * pace;
      const start = b.with && last ? last.start : t;
      const span = Math.max(m.stepMin * pace, d);
      const bt = { ...b, start, dur: (b.dev === 'drift' ? 0 : d), span };
      beats.push(bt);
      if (b.with && last) { last.mark.dur = Math.max(last.mark.dur, span); last.mark.name += b.sentence ? ', ' + b.sentence.charAt(0).toLowerCase() + b.sentence.slice(1) : ''; }
      else { const mark = { start, dur: span, name: b.sentence || '', beat: true }; steps.push(mark); bt.mark = mark; t += span; }
      last = b.with && last ? last : bt;
    }
    total = Math.max(total, t);
    const end = Math.max(total, ...nodes.map((n) => n.start + n.dur), ...links.map((l) => l.start + l.dur + 240 * pace));
    // the bar shows order, never time: ticks sit at each step start, evenly spaced
    return { nodes, links, steps, beats, total: end, nodeEase, lineEase, headDur: 240 * pace, pace };
  }

  // ---------- render a scene into a host element ----------
  function el(tag, cls, parent, html) {
    const e = document.createElement(tag);
    if (cls) e.className = cls;
    if (html != null) e.innerHTML = html;
    if (parent) parent.appendChild(e);
    return e;
  }
  function svg(tag, at, parent) {
    const e = document.createElementNS(NS, tag);
    for (const k in at) e.setAttribute(k, at[k]);
    if (parent) parent.appendChild(e);
    return e;
  }
  const esc = (s) => String(s == null ? '' : s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);

  function tokenStyle(data, scene) {
    const t = data.tokens, s = data.shape;
    const v = {
      '--ca-ground': t.ground, '--ca-card': t.card, '--ca-stroke': t.stroke, '--ca-ink': t.ink, '--ca-muted': t.muted,
      '--ca-skel': t.skeleton, '--ca-dark': t.dark, '--ca-dark-ink': t.darkInk, '--ca-dark-skel': t.darkSkeleton,
      '--ca-font': data.font, '--ca-lfont': data.labelFont || data.font, '--ca-w': scene.w,
      '--ca-strong': t.strong || t.ink, '--ca-accent': t.accent || t.ink, '--ca-accent2': t.accent2 || t.ink, '--ca-flag': t.flag || t.ink,
      '--ca-bw': s.border, '--ca-r': s.radius, '--ca-ix': s.iconX, '--ca-iy': s.iconY, '--ca-is': s.iconSize, '--ca-iw': s.iconStroke,
      '--ca-bx': s.barX, '--ca-bh': s.barH, '--ca-br': s.barR, '--ca-bd': s.badge,
      '--ca-lw': s.labelW, '--ca-ls': s.labelSize, '--ca-llh': s.labelLH, '--ca-lwt': s.labelWeight, '--ca-ltr': s.labelTrack + 'em',
      '--ca-lcase': s.labelCaps ? 'uppercase' : 'none', '--ca-la': s.labelAlign, '--ca-ss': s.subSize, '--ca-slh': s.subLH, '--ca-swt': s.subWeight, '--ca-sg': s.subGap,
      '--ca-frame-r': (s.frameR || 0) + 'px', '--ca-slot': t.slotColour, '--ca-slot-pad': (s.slotPad || 0) + 'px', '--ca-ghost': t.ghost,
      '--ca-bar-gap': (s.barGap != null ? s.barGap : 16) + 'px',
    };
    return Object.entries(v).map(([k, x]) => `${k}:${x}`).join(';');
  }

  function draw(stage, data, scene) {
    stage.innerHTML = '';
    stage.style.cssText = tokenStyle(data, scene) + `;aspect-ratio:${scene.w} / ${scene.h}`;
    const inn = el('div', 'ca__in', stage);
    const links = svg('svg', { class: 'ca__links', viewBox: `0 0 ${scene.w} ${scene.h}`, 'aria-hidden': 'true' }, inn);
    const defs = svg('defs', {}, links);
    const st = data.shape;
    const L = scene.links.map((l, k) => {
      const common = { d: l.d, pathLength: 1, 'stroke-dasharray': '1 1', 'stroke-dashoffset': 0 };
      let draw;
      const grp = svg('g', { opacity: st.lineOpacity }, links);
      if (!st.dash) {
        draw = svg('path', { ...common, 'stroke-width': st.lineW }, grp);
      } else {
        const id = 'ca' + scene.uid + 'm' + k;
        const mask = svg('mask', { id, maskUnits: 'userSpaceOnUse', x: -20, y: -20, width: scene.w + 40, height: scene.h + 40 }, defs);
        draw = svg('path', { ...common, class: 'ca__mask', 'stroke-width': st.lineW + 4 }, mask);
        svg('path', { d: l.d, 'stroke-width': st.lineW, 'stroke-dasharray': `${st.dash} ${st.dash}`, mask: `url(#${id})` }, grp);
      }
      const head = l.head ? svg('path', { d: l.head, class: 'ca__head' + (st.arrow === 'dot' ? ' is-dot' : ''), 'stroke-width': st.arrow === 'dot' ? st.arrowSize : st.lineW }, grp) : null;
      const dot = st.travelDot ? svg('circle', { class: 'ca__dot', r: st.dotR, cx: 0, cy: 0, opacity: 0 }, grp) : null;
      return { draw, head, dot, len: dot ? draw.getTotalLength() : 0 };
    });
    const N = scene.nodes.map((n) => {
      const g = el('div', 'ca__node' + (n.dark ? ' is-dark' : '') + (n.strong ? ' is-strong' : '') + (n.ghost ? ' is-ghost' : ''), inn);
      g.style.cssText = `left:${(n.x / scene.w) * 100}%;top:${(n.y / scene.h) * 100}%;width:${(n.w / scene.w) * 100}%;height:${(n.h / scene.h) * 100}%`;
      const card = el('div', 'ca__card', g);
      if (n.ghost) {
        const bw = Math.max(0.5, st.border || 1);
        el('span', '', card, `<svg class="ca__ghost" viewBox="0 0 ${n.w} ${n.h}" preserveAspectRatio="none" aria-hidden="true"><rect x="${bw / 2}" y="${bw / 2}" width="${n.w - bw}" height="${n.h - bw}" rx="${st.radius}" stroke-width="${bw}" stroke-dasharray="${st.ghostDash} ${st.ghostDash}"/></svg>`);
      }
      if (n.icon && ICONS[n.icon]) el('span', '', card, `<svg class="ca__icon" viewBox="0 0 24 24" aria-hidden="true">${ICONS[n.icon]}</svg>`);
      (n.bars || []).forEach((w, i) => {
        const b = el('span', 'ca__bar', card);
        b.style.cssText = `top:calc(${st.barTop + i * st.barPitch} * var(--u));width:calc(${w} * var(--u))`;
      });
      if (n.badge && BADGES[n.badge]) {
        const b = el('span', 'ca__badge', card, `<svg viewBox="0 0 24 24" aria-hidden="true">${BADGES[n.badge]}</svg>`);
        b.style.left = '100%'; b.style.top = '0';
        g.badge = b;
      }
      if (n.label || n.sub) {
        const lab = el('div', 'ca__label' + (n.inside ? ' is-inside' : ''), g);
        lab.style.cssText = `left:calc(${n.lx} * var(--u));top:calc(${n.ly} * var(--u))` + (n.lw ? `;width:calc(${n.lw} * var(--u))` : '');
        if (n.label) el('span', 'ca__t', lab).textContent = n.label;
        if (n.sub) el('span', 'ca__s', lab).textContent = n.sub;
      }
      return g;
    });
    // the steps in words, for screen readers
    const sr = el('ol', 'sr', stage);
    [...new Set(scene.nodes.map((n) => n.step))].sort((a, b) => a - b).forEach((s) => {
      el('li', '', sr).textContent = scene.nodes.filter((n) => n.step === s).map((n) => n.label + (n.sub ? ': ' + n.sub : '')).join(', ');
    });
    // the parts story beats move
    const B = ((data.story && data.story.beats) || []).map((b) => {
      const o = { b };
      const n = scene.nodes[b.node], g = N[b.node];
      if (b.dev === 'wrong' && g) {
        const bw = Math.max(0.5, st.border || 1);
        o.ghost = el('span', '', g, `<svg class="ca__wrong" viewBox="0 0 ${n.w} ${n.h}" preserveAspectRatio="none" aria-hidden="true"><rect x="${bw / 2}" y="${bw / 2}" width="${n.w - bw}" height="${n.h - bw}" rx="${st.radius}" stroke-width="${bw}" stroke-dasharray="${st.ghostDash} ${st.ghostDash}"/></svg>`).firstChild;
        if (b.flag) { o.chip = el('span', 'ca__chip', g); o.chip.textContent = b.flag; o.chip.style.top = `calc(${n.h - 6} * var(--u))`; }
        o.card = g.querySelector('.ca__card'); o.label = g.querySelector('.ca__label');
      }
      if (b.dev === 'heavy' && g) { o.fill = el('span', 'ca__heavy', g.querySelector('.ca__card')); g.querySelector('.ca__card').prepend(o.fill); o.g = g; }
      if (b.dev === 'person' && g) o.badge = g.badge;
      if (b.dev === 'pulse' && g) o.g = g;
      if (b.dev === 'sweep') {
        const ns = b.node >= 0 && n ? [n] : scene.nodes;
        const x0 = Math.min(...ns.map((q) => q.x)), x1 = Math.max(...ns.map((q) => q.x + q.w)), y0 = Math.min(...ns.map((q) => q.y)), y1 = Math.max(...ns.map((q) => q.y + q.h));
        o.box = { x0, x1, y0, y1 };
        o.el = el('div', 'ca__sweep', inn);
        o.el.style.cssText = `left:${(x0 / scene.w) * 100}%;width:${((x1 - x0) / scene.w) * 100}%;top:${(y0 / scene.h) * 100}%;height:calc(${b.bandH + 1} * var(--u))`;
        o.el.innerHTML = `<i style="height:100%;opacity:${(b.band / 100).toFixed(3)}"></i><b></b>`;
      }
      if (b.dev === 'dot' || b.dev === 'drift') {
        o.paths = scene.links.map((l, j) => [l, j]).filter(([l]) => l.to === b.node).map(([, j]) => L[j].draw);
        const count = b.dev === 'drift' ? b.count : 1;
        o.dots = o.paths.length ? Array.from({ length: count }, () => svg('circle', { class: 'ca__dot', r: b.r, opacity: 0 }, links)) : [];
        o.lens = o.paths.map((p) => p.getTotalLength());
      }
      return o;
    });
    return { L, N, B };
  }

  // ---------- the player: mount, seek(t), play, replay; the editor drives seek itself ----------
  function mount(host, data, opt = {}) {
    host.classList.add('ca');
    host.innerHTML = '';
    if (!document.getElementById('ca-style')) { const s = el('style', '', document.head); s.id = 'ca-style'; s.textContent = CSS; }
    const slot = el('div', 'ca__slot', host);
    const stage = el('div', 'ca__stage', slot);
    const bar = el('div', 'ca__steps', host);
    bar.setAttribute('aria-hidden', 'true');
    const m = data.motion;
    const reduce = opt.reduce != null ? opt.reduce : matchMedia('(prefers-reduced-motion: reduce)').matches;
    let scene, parts, P, t = 0, raf = 0, playing = false, t0 = 0, cur = '';
    let scale = 1, inView = false, holdT = 0;
    const pick = () => {
      const w = opt.width || host.getBoundingClientRect().width || 1040;
      return data.scenes.narrow && data.narrowMode === 'stack' && w < data.narrowAt ? 'narrow' : 'wide';
    };
    function build() {
      cur = pick();
      scene = data.scenes[cur];
      parts = draw(stage, data, scene);
      slot.className = 'ca__slot' + (data.shape.slot ? ' is-slot' : '');
      slot.style.cssText = stage.style.cssText.replace(/aspect-ratio:[^;]+;?/, '');
      bar.style.cssText = slot.style.cssText;
      P = plan(scene, m, data.story);
      if (data.story && data.story.text) host.setAttribute('aria-label', data.story.text);
      bar.innerHTML = '';
      bar.hidden = !m.showSteps;
      el('div', 'ca__track', bar); const fill = el('div', 'ca__fill', bar);
      const n = P.steps.length;
      for (let i = 1; i < n; i++) { const k = el('div', 'ca__tick', bar); k.style.left = (i / n) * 100 + '%'; }
      const tx = el('div', 'ca__text', bar); const num = el('span', 'ca__n', tx); const name = el('span', 'ca__name', tx);
      parts.fill = fill; parts.num = num; parts.name = name;
      measure();
      seek(reduce ? P.total : t);
    }
    function measure() { scale = (stage.getBoundingClientRect().width || scene.w) / scene.w; }
    function seek(ms) {
      t = Math.max(0, Math.min(P.total, ms));
      const rise = m.rise;
      P.nodes.forEach((p, i) => {
        const g = parts.N[i];
        const k = P.nodeEase(Math.max(0, Math.min(1, (t - p.start) / p.dur)));
        const op = m.fromOpacity + (1 - m.fromOpacity) * k;
        const y = rise * (1 - k) * scale;
        const sc = m.fromScale + (1 - m.fromScale) * k;
        g.style.opacity = op.toFixed(4);
        g.style.transform = k >= 1 ? '' : `translateY(${y.toFixed(2)}px) scale(${sc.toFixed(4)})`;
        g.style.transformOrigin = m.scaleFrom || 'center';
        if (g.badge && !(data.story && data.story.beats.some((b) => b.dev === 'person' && b.node === i))) {
          const b0 = p.start + (m.badgePop ? 200 * (m.pace || 1) : 0), bd = m.badgePop ? 700 * (m.pace || 1) : p.dur;
          const kb = m.badgePop ? P.nodeEase(Math.max(0, Math.min(1, (t - b0) / bd))) : 1;
          g.badge.style.opacity = m.badgePop ? kb.toFixed(3) : '';
          g.badge.style.transform = m.badgePop && kb < 1 ? `scale(${(0.6 + 0.4 * kb).toFixed(4)})` : '';
        }
      });
      P.links.forEach((p, i) => {
        const k = P.lineEase(Math.max(0, Math.min(1, (t - p.start) / p.dur)));
        parts.L[i].draw.setAttribute('stroke-dashoffset', (1 - k).toFixed(4));
        const dt = parts.L[i].dot;
        if (dt) {
          const raw = (t - p.start) / p.dur;
          if (raw <= 0 || raw >= 1) dt.setAttribute('opacity', 0);
          else {
            const q = parts.L[i].draw.getPointAtLength(k * parts.L[i].len);
            dt.setAttribute('cx', q.x.toFixed(2)); dt.setAttribute('cy', q.y.toFixed(2));
            dt.setAttribute('opacity', Math.min(1, raw / 0.2, (1 - raw) / 0.2).toFixed(3));
          }
        }
        if (parts.L[i].head) parts.L[i].head.style.opacity = Math.max(0, Math.min(1, (t - (p.start + p.dur - 60)) / P.headDur)).toFixed(3);
      });
      seekBeats(t);
      // step bar: which step, and how far along the even ticks
      const n = P.steps.length;
      let k = 0;
      P.steps.forEach((s, i) => { if (t >= s.start) k = i; });
      const s = P.steps[k] || { start: 0, dur: 1, name: '' };
      const f = t >= P.total ? 1 : (k + Math.max(0, Math.min(1, (t - s.start) / (s.dur || 1)))) / (n || 1);
      parts.fill.style.transform = `scaleX(${f.toFixed(4)})`;
      parts.num.textContent = `${k + 1} / ${n}`;
      parts.name.textContent = s.name;
      if (opt.onTime) opt.onTime(t, P);
      return t;
    }
    function seekBeats(t, ambientOnly) {
      const E = P.nodeEase, clamp = (x) => Math.max(0, Math.min(1, x));
      P.beats.forEach((bt, i) => {
        const o = parts.B[i], b = bt;
        if (!o) return;
        const raw = (t - bt.start) / (bt.dur || 1);
        if (b.dev === 'drift') {
          const on = t >= bt.start && !reduce;
          o.dots.forEach((dt, j) => {
            const p = o.paths[0], L = o.lens[0];
            if (!on || !p) { dt.setAttribute('opacity', 0); return; }
            const u = ((t - bt.start) / (b.period * P.pace) + j / b.count) % 1;
            const q = p.getPointAtLength(u * L);
            dt.setAttribute('cx', q.x.toFixed(2)); dt.setAttribute('cy', q.y.toFixed(2));
            dt.setAttribute('opacity', Math.min(1, u / 0.08, (1 - u) / 0.08).toFixed(3));
          });
          return;
        }
        if (ambientOnly) return;
        if (b.dev === 'wrong' && o.ghost) {
          const kf = E(clamp((t - bt.start) / (b.flagDur * P.pace)));
          const s0 = bt.start + b.swapAt * P.pace, sd = b.swapDur * P.pace;
          const ks = E(clamp((t - s0) / sd));
          o.ghost.style.opacity = (1 - ks).toFixed(3);
          o.card.style.opacity = ks.toFixed(3);
          if (o.chip) { o.chip.style.opacity = (t < s0 ? kf : 1 - ks).toFixed(3); o.chip.style.transform = `translateX(-50%) translateY(${(-3 * (1 - kf) * scale).toFixed(2)}px)`; }
        }
        if (b.dev === 'heavy' && o.fill) {
          const k = E(clamp(raw));
          o.fill.style.opacity = k.toFixed(3);
          o.g.classList.toggle('is-dark', k >= 0.5); o.g.classList.toggle('is-strong', k >= 0.5);
        }
        if (b.dev === 'person' && o.badge) {
          const k = E(clamp(raw)), f = b.from / 100;
          o.badge.style.opacity = k.toFixed(3);
          o.badge.style.transform = k < 1 ? `scale(${(f + (1 - f) * k).toFixed(4)})` : '';
        }
        if (b.dev === 'pulse' && o.g && raw > 0 && raw < 1) {
          const x = clamp(raw), lo = b.low / 100;
          const dipK = x < 0.35 ? E(x / 0.35) : 1 - E((x - 0.35) / 0.65);
          o.g.style.opacity = ((+o.g.style.opacity || 1) * (1 - (1 - lo) * dipK)).toFixed(4);
        }
        if (b.dev === 'sweep' && o.el) {
          const x = clamp(raw), H = o.box.y1 - o.box.y0;
          o.el.style.opacity = raw <= 0 || raw >= 1 ? 0 : Math.min(1, x / 0.06, (1 - x) / 0.06).toFixed(3);
          o.el.style.transform = `translateY(${(x * H * scale).toFixed(2)}px)`;
        }
        if (b.dev === 'dot') {
          o.dots.forEach((dt, j) => {
            const p = o.paths[j] || o.paths[0], L = o.lens[j] || o.lens[0];
            if (raw <= 0 || raw >= 1) { dt.setAttribute('opacity', 0); return; }
            const q = p.getPointAtLength(P.lineEase(raw) * L);
            dt.setAttribute('cx', q.x.toFixed(2)); dt.setAttribute('cy', q.y.toFixed(2));
            const e = Math.max(0.001, b.edge / 100);
            dt.setAttribute('opacity', Math.min(1, raw / e, (1 - raw) / e).toFixed(3));
          });
        }
      });
    }
    // a quiet running process keeps going after the story ends, until the next play
    let amb = 0, ambT0 = 0;
    function ambient() {
      if (reduce || opt.manual || !P.beats.some((b) => b.dev === 'drift')) return;
      cancelAnimationFrame(amb); ambT0 = performance.now();
      const go = (now) => { if (playing) return; seekBeats(P.total + (now - ambT0), true); amb = requestAnimationFrame(go); };
      amb = requestAnimationFrame(go);
    }
    function frame(now) {
      if (!playing) return;
      const tt = now - t0;
      if (tt >= P.total) {
        seek(P.total);
        if (m.loop && !opt.manual) { playing = false; clearTimeout(holdT); holdT = setTimeout(() => { if (inView) fadeRestart(); }, m.hold); }
        else { playing = false; if (opt.onEnd) opt.onEnd(); }
        ambient();
        return;
      }
      seek(tt);
      raf = requestAnimationFrame(frame);
    }
    function play(from) {
      if (reduce && !opt.force) { seek(P.total); return; }
      cancelAnimationFrame(raf);
      if (from != null) seek(from);
      if (t >= P.total) seek(0);
      playing = true; t0 = performance.now() - t;
      raf = requestAnimationFrame(frame);
    }
    function pause() { playing = false; cancelAnimationFrame(raf); }
    function fadeRestart() {
      const a = stage.animate([{ opacity: 1 }, { opacity: 0 }], { duration: m.fade / 2, fill: 'forwards' });
      a.onfinish = () => { seek(0); stage.animate([{ opacity: 0 }, { opacity: 1 }], { duration: m.fade / 2 }); a.cancel(); play(0); };
    }
    build();
    let lastW = 0;
    const ro = new ResizeObserver(() => {
      const w = host.getBoundingClientRect().width;
      if (Math.abs(w - lastW) < 1) return;
      lastW = w;
      if (pick() !== cur) build(); else { measure(); seek(t); }
    });
    ro.observe(host);
    const api = {
      seek, play, pause, replay: () => play(0),
      get t() { return t; }, get total() { return P.total; }, get steps() { return P.steps; }, get playing() { return playing; },
      get scene() { return scene; }, rebuild: build, destroy: () => { pause(); ro.disconnect(); },
    };
    if (!opt.manual) {
      if (reduce) { seek(P.total); if (!m.showSteps) bar.hidden = true; }
      else {
        seek(0);
        const trig = m.trigger;
        if (trig === 'load') { inView = true; play(0); }
        else if (trig === 'click') { inView = true; host.style.cursor = 'pointer'; host.addEventListener('click', () => play(0)); if (m.playFirst) play(0); else seek(P.total); }
        else if (trig === 'hover') { inView = true; host.addEventListener('pointerenter', () => play(0)); seek(P.total); }
        else if (m.loop) {
          // loops only while it is in view; off screen it rests on the finished drawing
          const io = new IntersectionObserver((es) => {
            inView = es[0].isIntersecting;
            if (inView && !playing) play(0);
            if (!inView) { pause(); clearTimeout(holdT); seek(P.total); }
          }, { threshold: m.threshold });
          io.observe(host);
        } else {
          const io = new IntersectionObserver((es) => { if (es[0].isIntersecting) { io.disconnect(); inView = true; play(0); } }, { threshold: m.threshold });
          io.observe(host);
        }
      }
    }
    return api;
  }

  // ---------- auto mount, used by exported snippets ----------
  function auto() {
    document.querySelectorAll('[data-ca]').forEach((host) => {
      if (host.dataset.caMounted) return;
      host.dataset.caMounted = '1';
      const src = document.getElementById(host.dataset.ca);
      if (!src) return;
      mount(host, JSON.parse(src.textContent));
    });
  }

  g.ConceptPlayer = { mount, plan, bezier, EASES, ICONS, BADGES, CSS, auto, esc, source: '(' + boot.toString() + ')(window);' };
})(typeof window !== 'undefined' ? window : globalThis);
