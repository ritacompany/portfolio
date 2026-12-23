// The harness picture, drawn with the concept animator's own schema and player (branch claude/cs3-concept-animator).
// Usage: node picture.cjs OUT.json   writes { html, css }: the player's finished drawing, and its timeline as CSS.
// The canvas cannot be relied on to run a script, so the plan the player makes is written out as keyframes with the same curves.
const fs = require('fs'), path = require('path'), { chromium } = require('playwright');
const d = JSON.parse(fs.readFileSync(path.join(__dirname, '../the-harness-r3.json'), 'utf8'));
(async () => {
  const b = await chromium.launch(), p = await b.newPage({ viewport: { width: 1360, height: 800 } });
  await p.setContent('<div id="h" style="width:1360px"></div>');
  for (const f of ['player.js', 'schema.js']) await p.addScriptTag({ path: path.join(__dirname, f) });
  const out = await p.evaluate((d) => {
    const ic = ['grid', 'loop', 'doc', 'code', 'list', 'dots', 'check', 'checks', 'chat', 'eye'];
    const nb = CA.newBeat, W = 160, PITCH = (1360 + 24) / 5, H = 96, GAP = 76, LAB = 27;
    const parts = d.parts.map((x, i) => ({ label: `${x[0].slice(0, 3)} ${x[1]}`, icon: ic[i], bars: 2, step: i + 1 }));
    const nodes = [{ label: d.picture.in, icon: 'layout', bars: 3, step: 0 }, { label: 'AI', icon: 'spark', bars: 3, step: 0 }, ...parts, { label: d.picture.out, icon: 'layout', bars: 3, step: 11 }];
    const c = { type: 'flow', nodes, p: { nodeW: W, nodeH: H, barScale: 128, labelSize: 14, labelLH: 18, labelW: 250, stepMin: 1000, badge: 26, narrowMode: 'scale' },
      story: d.picture.alt, captions: [d.picture.captions[0], ...parts.map((x) => x.label), d.picture.captions[1]],
      beats: [{ ...nb('faint'), opacity: 35 }, { ...nb('dot', 12), dur: 1800, sentence: d.picture.captions[2] }, { ...nb('heavy', 12), sentence: d.picture.captions[3] }, { ...nb('person', 10), sentence: d.picture.captions[4] },
        ...[4, 7, 9].map((n, k) => ({ ...nb('pulse', n), low: 20, dur: 2000, with: k > 0, sentence: k ? '' : d.picture.captions[5] })), { ...nb('rest'), hold: 3000 }] };
    const data = CA.toData(c, 'hx'), sc = data.scenes.wide, y = [LAB, LAB + H + GAP, LAB + H * 2 + GAP * 2 + 16], M = sc.nodes;
    const MH = H + 16, at = (n, col, yy, h) => { n.x = col * PITCH; n.y = yy; n.h = h; n.lx = 0; };
    at(M[0], 0, y[1], MH); at(M[1], 2, y[1], MH); at(M[12], 4, y[1], MH);
    M[0].ly = M[1].ly = M[12].ly = MH + 9;
    for (let i = 0; i < 10; i++) { const n = M[i + 2], top = i < 5; at(n, i % 5, top ? y[0] : y[2], H); n.ly = top ? -LAB : H + 9; }
    const mid = (n) => n.x + n.w / 2, A = M[1], links = [];
    const line = (pts, step, to, extra) => links.push({ d: 'M' + pts.map((q) => q.join(' ')).join('L'), len: pts.slice(1).reduce((s, q, i) => s + Math.hypot(q[0] - pts[i][0], q[1] - pts[i][1]), 0), step, to, head: null, ...extra });
    line([[M[0].x + W, y[1] + MH / 2], [A.x, y[1] + MH / 2]], 0, 1);
    const upBus = y[1] - GAP / 2, dnBus = y[1] + MH + GAP / 2;
    for (let i = 0; i < 10; i++) { const n = M[i + 2], x = mid(n), top = i < 5, y0 = top ? y[1] : y[1] + MH, bus = top ? upBus : dnBus, y1 = top ? n.y + H : n.y;
      line(Math.abs(x - mid(A)) < 1 ? [[mid(A), y0], [x, y1]] : [[mid(A), y0], [mid(A), bus], [x, bus], [x, y1]], i + 1, i + 2); }
    line([[A.x + W, y[1] + MH / 2], [M[12].x, y[1] + MH / 2]], 11, 12);
    sc.links = links; sc.w = 1360; sc.h = y[2] + H + LAB + 4;
    const host = document.getElementById('h'), P = ConceptPlayer.plan(sc, data.motion, data.story);
    ConceptPlayer.mount(host, data, { reduce: true });
    // ---- the same timeline as keyframes
    const HOLD = data.motion.hold, FADE = data.motion.fade, T = P.total + HOLD + FADE, css = [], pc = (t) => +(Math.max(0, Math.min(1, t / T)) * 100).toFixed(3);
    const E = 'cubic-bezier(.22,1,.36,1)', DR = 'cubic-bezier(.45,0,.2,1)';
    const add = (el, name, frames) => { el.classList.add(name); css.push(`@keyframes ${name}{${frames.map(([t, s, e]) => `${pc(t)}%{${s}${e ? ';animation-timing-function:' + e : ''}}`).join('')}}.${name}{animation:${name} ${(T / 1000).toFixed(2)}s linear infinite}`); };
    const N = [...host.querySelectorAll('.ca__node')], L = [...host.querySelectorAll('.ca__links g > path')];
    const f0 = data.motion.fromOpacity;
    P.nodes.forEach((q, i) => { const fr = [[0, `opacity:${f0}`], [q.start, `opacity:${f0}`, E], [q.start + q.dur, 'opacity:1']];
      P.beats.filter((x) => x.dev === 'pulse' && x.node === i).forEach((x) => fr.push([x.start, 'opacity:1', E], [x.start + x.dur * .35, `opacity:${x.low / 100}`, E], [x.start + x.dur, 'opacity:1']));
      fr.push([T, 'opacity:1']); add(N[i], 'hxn' + i, fr); });
    P.links.forEach((q, i) => add(L[i], 'hxl' + i, [[0, 'stroke-dashoffset:1'], [q.start, 'stroke-dashoffset:1', DR], [q.start + q.dur, 'stroke-dashoffset:0'], [T, 'stroke-dashoffset:0']]));
    // the dot runs from the new feature, behind AI, to the result: one straight line, so one move
    const db = P.beats.find((x) => x.dev === 'dot'), dot = host.querySelector('.ca__links > .ca__dot'), x0 = M[0].x + W, x1 = M[12].x;
    dot.setAttribute('cx', x0); dot.setAttribute('cy', y[1] + MH / 2); dot.setAttribute('r', 5); dot.setAttribute('opacity', 1); dot.classList.add('hxstill');
    add(dot, 'hxdot', [[0, 'opacity:0;transform:translateX(0)'], [db.start, 'opacity:0;transform:translateX(0)', DR], [db.start + 1, 'opacity:1;transform:translateX(0)', DR], [db.start + db.dur, `opacity:1;transform:translateX(${x1 - x0}px)`], [db.start + db.dur + 1, `opacity:0;transform:translateX(${x1 - x0}px)`], [T, `opacity:0;transform:translateX(${x1 - x0}px)`]]);
    const hv = P.beats.find((x) => x.dev === 'heavy'), g = N[12]; g.classList.add('is-dark', 'is-strong');
    const fill = g.querySelector('.ca__heavy'); fill.style.opacity = '1'; add(fill, 'hxheavy', [[0, 'opacity:0'], [hv.start, 'opacity:0', E], [hv.start + hv.dur, 'opacity:1'], [T, 'opacity:1']]);
    const turn = (sel, name, prop, a, z) => g.querySelectorAll(sel).forEach((el) => add(el, name, [[0, `${prop}:${a}`], [hv.start, `${prop}:${a}`, E], [hv.start + hv.dur, `${prop}:${z}`], [T, `${prop}:${z}`]]));
    turn('.ca__icon', 'hxicon', 'color', data.tokens.ink, data.tokens.darkInk); turn('.ca__bar', 'hxbar', 'background-color', data.tokens.skeleton, data.tokens.darkSkeleton); turn('.ca__t', 'hxtitle', 'color', data.tokens.muted, data.tokens.strong);
    const pe = P.beats.find((x) => x.dev === 'person'), bd = N[10].querySelector('.ca__badge'); bd.style.opacity = '1';
    add(bd, 'hxperson', [[0, 'opacity:0;transform:scale(.6)'], [pe.start, 'opacity:0;transform:scale(.6)', E], [pe.start + pe.dur, 'opacity:1;transform:scale(1)'], [T, 'opacity:1;transform:scale(1)']]);
    const st = P.steps, k = st.length; add(host.querySelector('.ca__fill'), 'hxfill', [...st.map((s, i) => [s.start, `transform:scaleX(${(i / k).toFixed(4)})`]), [P.total, 'transform:scaleX(1)'], [T, 'transform:scaleX(1)']]);
    const tx = host.querySelector('.ca__text'), keep = tx.outerHTML, wrap = document.createElement('div'); tx.replaceWith(wrap);
    st.forEach((s, i) => { wrap.insertAdjacentHTML('beforeend', keep); const el = wrap.lastElementChild; el.querySelector('.ca__n').textContent = `${i + 1} / ${k}`; el.querySelector('.ca__name').textContent = s.name; el.style.opacity = i === k - 1 ? '1' : '0';
      const e = i === k - 1 ? T : st[i + 1].start, on = 'opacity:1', off = 'opacity:0'; add(el, 'hxt' + i, [...(i ? [[0, off], [s.start - 1, off]] : []), [s.start, on], [e - 1, on], ...(i === k - 1 ? [] : [[e, off], [T, off]])]); });
    host.querySelectorAll('[class*="hxt"]').length;
    add(host, 'hxall', [[0, 'opacity:0'], [FADE / 2, 'opacity:1'], [T - FADE / 2, 'opacity:1'], [T, 'opacity:0']]);
    const vars = host.querySelector('.ca__stage').style.cssText.split(/;\s*/).filter((x) => /^--ca/.test(x)).join(';').replace(/"/g, "'");
    host.querySelector('.ca__stage').style.cssText = `width:1360px;height:${sc.h}px`; for (const s of ['.ca__slot', '.ca__steps']) host.querySelector(s).removeAttribute('style');
    host.removeAttribute('id'); host.removeAttribute('style'); host.classList.add('hxfig'); host.setAttribute('role', 'img'); host.setAttribute('aria-label', data.story.text); host.querySelectorAll('.sr').forEach((e) => e.remove());
    const base = ConceptPlayer.CSS.replace(/--u:calc\([^)]*\/ var\(--ca-w\)\)/, '--u:1px').replace(/@media[^{]*\{[^{}]*\{[^{}]*\}\}/g, '').replace('container-type:inline-size', '');
    return { html: host.outerHTML, css: `.hxfig{${vars};width:1360px}` + base + '.hxfig .ca__slot{background:none}.hxfig .is-dark .ca__card{background:var(--ca-card);box-shadow:inset 0 0 0 1px var(--ca-stroke)}\n' + css.join('\n') + '\n@media (prefers-reduced-motion:reduce){.hxfig,.hxfig *{animation:none}.hxstill{opacity:0}}', T, steps: st.map((s) => [Math.round(s.start), s.name]), h: sc.h };
  }, d);
  fs.writeFileSync(process.argv[2], JSON.stringify(out)); console.log(out.T, out.h, JSON.stringify(out.steps)); await b.close();
})();
