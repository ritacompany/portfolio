// The harness picture, round 4: the ten parts written inside the cards. Drawn with the concept animator's own schema and player
// (copied in ../harness-r3). Usage: node picture.cjs OUT.json   writes { html, css, h }.
// The build plays once and stays, since the words are read in it; after that only the dot and the result keep going.
const fs = require('fs'), path = require('path'), { chromium } = require('playwright');
const d = JSON.parse(fs.readFileSync(path.join(__dirname, '../the-harness-r4.json'), 'utf8'));
(async () => {
  const b = await chromium.launch(), p = await b.newPage({ viewport: { width: 1360, height: 900 } });
  await p.setContent('<div id="h" style="width:1360px"></div>');
  for (const f of ['player.js', 'schema.js']) await p.addScriptTag({ path: path.join(__dirname, '../harness-r3', f) });
  const out = await p.evaluate((d) => {
    const ic = ['grid', 'loop', 'doc', 'code', 'list', 'dots', 'check', 'checks', 'chat', 'eye'], nb = CA.newBeat;
    const W = 252.8, PITCH = 276.8, H = 220, MH = 88, GAP = 64;
    const nodes = [{ label: d.picture.in, icon: 'layout', lpos: 'inside', step: 0 }, { label: 'AI', icon: 'spark', lpos: 'inside', step: 0 },
      ...d.parts.map((x, i) => ({ icon: ic[i], bars: 3, step: i + 1 })), { label: d.picture.out, icon: 'layout', lpos: 'inside', step: 11 }];
    const c = { type: 'flow', nodes, story: d.picture.alt, captions: [], p: { nodeW: W, iconX: 16, iconY: 16, barX: 16, barTop: 60, barScale: 180, labelSize: 14, labelLH: 18, labelTrack: 0.06, stepMin: 1200, badge: 28, narrowMode: 'scale', showSteps: false },
      beats: [{ ...nb('faint'), opacity: 35 }, { ...nb('person', 10) }, { ...nb('dot', 12), dur: 1800 }, { ...nb('heavy', 12) }] };
    const data = CA.toData(c, 'hx'), sc = data.scenes.wide, M = sc.nodes, y = [0, H + GAP, H + MH + GAP * 2];
    const at = (n, col, yy, h) => { n.x = col * PITCH; n.y = yy; n.h = h; };
    at(M[0], 0, y[1], MH); at(M[1], 2, y[1], MH); at(M[12], 4, y[1], MH); for (let i = 0; i < 10; i++) at(M[i + 2], i % 5, i < 5 ? y[0] : y[2], H);
    const mid = (n) => n.x + n.w / 2, A = M[1], links = [], cy = y[1] + MH / 2;
    const line = (pts, step, to) => links.push({ d: 'M' + pts.map((q) => q.map((v) => +v.toFixed(2)).join(' ')).join('L'), len: pts.slice(1).reduce((s, q, i) => s + Math.hypot(q[0] - pts[i][0], q[1] - pts[i][1]), 0), step, to, head: null });
    line([[M[0].x + W, cy], [A.x, cy]], 0, 1);
    for (let i = 0; i < 10; i++) { const n = M[i + 2], x = mid(n), top = i < 5, y0 = top ? y[1] : y[1] + MH, bus = top ? y[1] - GAP / 2 : y0 + GAP / 2, y1 = top ? H : n.y;
      line(i % 5 === 2 ? [[mid(A), y0], [x, y1]] : [[mid(A), y0], [mid(A), bus], [x, bus], [x, y1]], i + 1, i + 2); }
    line([[A.x + W, cy], [M[12].x, cy]], 11, 12);
    sc.links = links; sc.w = 1360; sc.h = y[2] + H;
    const host = document.getElementById('h'), P = ConceptPlayer.plan(sc, data.motion, data.story); ConceptPlayer.mount(host, data, { reduce: true });
    host.querySelector('.ca__steps').remove(); host.querySelectorAll('.sr').forEach((e) => e.remove());
    const N = [...host.querySelectorAll('.ca__node')], L = [...host.querySelectorAll('.ca__links g > path')], tk = data.tokens;
    // the words take the place of the grey bars
    d.parts.forEach(([l, n, t], i) => { const w = document.createElement('div'); w.className = 'hxw';
      w.innerHTML = '<span class="hxno"></span><p class="hxl"></p><h3 class="hxh"></h3><p class="hxp"></p>'; [l.slice(0, 2), l.slice(4), n, t].forEach((s, k) => { w.children[k].textContent = s; }); N[i + 2].appendChild(w); });
    const css = [], anim = new Map(), E = 'cubic-bezier(.22,1,.36,1)', DR = 'cubic-bezier(.45,0,.2,1)', by = (v) => P.beats.find((x) => x.dev === v);
    const db = by('dot'), hv = by('heavy'), pe = by('person'), T1 = db.start, REST = 7000, T2 = hv.start + hv.dur - T1 + REST;
    const add = (el, name, frames, loop) => { const T = loop ? T2 : T1, s = (v) => +(v / 1000).toFixed(3);
      css.push(`@keyframes ${name}{${frames.map(([t, st, e]) => `${+(Math.max(0, Math.min(1, t / T)) * 100).toFixed(3)}%{${st}${e ? ';animation-timing-function:' + e : ''}}`).join('')}}.${name}{animation:${name} ${s(T)}s linear ${loop ? s(T1) + 's infinite' : '1'} both}`); el.classList.add(name); };
    const f0 = data.motion.fromOpacity;
    P.nodes.forEach((q, i) => { add(N[i], 'hxn' + i, [[0, `opacity:${f0}`], [q.start, `opacity:${f0}`, E], [q.start + q.dur, 'opacity:1'], [T1, 'opacity:1']]);
      const w = N[i].querySelector('.hxw'); if (!w) return;
      add(w, 'hxw' + i, [[0, 'opacity:0;transform:translateY(8px)'], [q.start, 'opacity:0;transform:translateY(8px)', E], [q.start + q.dur, 'opacity:1;transform:none'], [T1, 'opacity:1;transform:none']]);
      N[i].querySelectorAll('.ca__bar').forEach((e) => { add(e, 'hxb' + i, [[0, 'opacity:1'], [q.start, 'opacity:1', E], [q.start + q.dur * .5, 'opacity:0'], [T1, 'opacity:0']]); e.classList.add('hxgone'); }); });
    P.links.forEach((q, i) => add(L[i], 'hxk' + i, [[0, 'stroke-dashoffset:1'], [q.start, 'stroke-dashoffset:1', DR], [q.start + q.dur, 'stroke-dashoffset:0'], [T1, 'stroke-dashoffset:0']]));
    const bd = N[10].querySelector('.ca__badge'); bd.style.opacity = '1'; add(bd, 'hxperson', [[0, 'opacity:0;transform:scale(.6)'], [pe.start, 'opacity:0;transform:scale(.6)', E], [pe.start + pe.dur, 'opacity:1;transform:none'], [T1, 'opacity:1;transform:none']]);
    const dot = host.querySelector('.ca__links > .ca__dot'), x0 = M[0].x + W, go = `transform:translateX(${(M[12].x - x0).toFixed(1)}px)`;
    dot.setAttribute('cx', x0); dot.setAttribute('cy', cy); dot.setAttribute('r', 5); dot.setAttribute('opacity', 1); dot.classList.add('hxstill');
    add(dot, 'hxdot', [[0, 'opacity:0;transform:translateX(0)'], [1, 'opacity:1;transform:translateX(0)', DR], [db.dur, 'opacity:1;' + go], [db.dur + 1, 'opacity:0;' + go], [T2, 'opacity:0;' + go]], 1);
    const g = N[12], a = hv.start - T1, z = a + hv.dur, off = T2 - 700; g.classList.add('is-dark', 'is-strong'); const fill = g.querySelector('.ca__heavy'); fill.style.opacity = '1';
    const turn = (el, name, prop, v0, v1) => add(el, name, [[0, `${prop}:${v0}`], [a, `${prop}:${v0}`, E], [z, `${prop}:${v1}`], [off, `${prop}:${v1}`, E], [T2, `${prop}:${v0}`]], 1);
    turn(fill, 'hxheavy', 'opacity', 0, 1); turn(g.querySelector('.ca__icon'), 'hxicon', 'color', tk.ink, tk.darkInk); turn(g.querySelector('.ca__t'), 'hxtitle', 'color', tk.muted, tk.darkInk);
    const vars = host.querySelector('.ca__stage').style.cssText.split(/;\s*/).filter((x) => /^--ca/.test(x)).join(';').replace(/"/g, "'");
    host.querySelector('.ca__stage').style.cssText = `width:1360px;height:${sc.h}px`; host.querySelector('.ca__slot').removeAttribute('style');
    host.removeAttribute('id'); host.removeAttribute('style'); host.classList.add('hxfig'); host.setAttribute('role', 'group'); host.setAttribute('aria-label', data.story.text);
    const base = ConceptPlayer.CSS.replace(/--u:calc\([^)]*\/ var\(--ca-w\)\)/, '--u:1px').replace(/@media[^{]*\{[^{}]*\{[^{}]*\}\}/g, '').replace('container-type:inline-size', '');
    const mine = `.hxfig .ca__slot{background:none}.hxfig .is-dark .ca__card{background:var(--ca-card);box-shadow:inset 0 0 0 1px var(--ca-stroke)}.hxgone{opacity:0}
.hxw{position:absolute;left:16px;right:16px;top:58px}.hxw>*{margin:0;text-wrap:pretty}.hxno{position:absolute;left:38px;top:-38px;font-size:14px;line-height:18px;letter-spacing:.06em;color:#90909d}.hxl{font-size:14px;line-height:18px;letter-spacing:.06em;text-transform:uppercase;color:#90909d}.hxh{margin-top:8px;font-size:20px;line-height:26px;font-weight:500;color:#f2f1f8}.hxp{margin-top:6px;font-size:16px;line-height:22px;letter-spacing:-.01em;color:#d2d2db}\n`;
    return { html: host.outerHTML, css: `.hxfig{${vars};width:1360px}` + base + mine + css.join('\n') + '\n@media (prefers-reduced-motion:reduce){.hxfig,.hxfig *{animation:none}.hxstill{opacity:0}}', T1, T2, h: sc.h };
  }, d);
  fs.writeFileSync(process.argv[2], JSON.stringify(out)); console.log(out.T1, out.T2, out.h); await b.close();
})();
