// Round 8 pictures: the harness hub and one picture per part, all drawn by the concept animator's own schema and player
// (copied in ../harness-r3). Usage: node pictures.cjs OUT.json   writes { css, hub, "02", "07", "09" }.
// Every picture loops: it builds, tells its story, rests and starts again. The player's plan is written out as CSS keyframes.
const fs = require('fs'), path = require('path'), { chromium } = require('playwright');
const d = JSON.parse(fs.readFileSync(path.join(__dirname, '../the-harness-r8.json'), 'utf8'));
(async () => {
  const b = await chromium.launch(), p = await b.newPage({ viewport: { width: 1400, height: 1000 } });
  await p.setContent('<div id="x"></div>');
  for (const f of ['player.js', 'schema.js']) await p.addScriptTag({ path: path.join(__dirname, '../harness-r3', f) });
  const out = await p.evaluate((d) => {
    const nb = CA.newBeat, ic = ['grid', 'loop', 'doc', 'code', 'list', 'dots', 'check', 'checks', 'chat', 'eye'], css = [], res = {};
    const E = 'cubic-bezier(.22,1,.36,1)', DR = 'cubic-bezier(.45,0,.2,1)', I = { lpos: 'inside' };
    const rest = { ...nb('rest'), hold: 3500 }, faint = nb('faint'), pace = { ...nb('pace'), stepMin: 1200 };
    const C = {
      hub: { width: 1360, c: { type: 'hub', p: { nodeW: 128, stepMin: 600, nodeDur: 600, linePer100: 50, overlap: 50, labelW: 190, padX: 0, padTop: 2, padBottom: 2 }, story: `The harness sits in the middle and its ten parts connect to it one at a time: ${d.parts.map((x) => x[1].toLowerCase()).join(', ')}.`,
        nodes: [{ label: d.centre, icon: 'layers', dark: true, ...I }, ...d.parts.map((x, i) => ({ label: x[1], icon: ic[i], bars: 2 }))], beats: [{ ...faint }, rest] } },
      '02': { width: 1360, u: 1.15, c: { type: 'cycle', p: { radius: 138, nodeW: 116, slot: true, padX: 40 }, story: 'A design round starts with a brief, gets built, gets critiqued and reaches my review. My notes start the next round.',
        nodes: [{ label: 'Brief', icon: 'doc', bars: 2 }, { label: 'Build', icon: 'spark', bars: 2 }, { label: 'Critique', icon: 'checks', bars: 2 }, { label: 'My review', icon: 'eye', bars: 2 }],
        beats: [faint, pace, { ...nb('person', 3) }, { ...nb('dot', 0), r: 4 }, { ...nb('pulse', 0) }, rest] } },
      '07': { width: 1360, u: 1.35, c: { type: 'flow', p: { nodeW: 132, gap: 72, rowGap: 18, padX: 48, slot: true }, story: 'A check reads a screen, finds a button that is not in the system and it is replaced. The component, spacing and type checks pass and the screen can move on.',
        nodes: [{ label: 'Screen', icon: 'layout', bars: 5, h: 150, step: 0 }, { label: 'Button', icon: 'grid', bars: 1, step: 0 }, { label: 'Components', icon: 'check', step: 1, ...I }, { label: 'Spacing', icon: 'check', step: 1, ...I }, { label: 'Type', icon: 'check', step: 1, ...I }, { label: 'Moves on', icon: 'checks', bars: 2, step: 2 }],
        beats: [faint, pace, { ...nb('sweep', -1), dur: 3000 }, { ...nb('wrong', 1) }, nb('pulse', 2), { ...nb('pulse', 3), with: true }, { ...nb('pulse', 4), with: true }, nb('heavy', 5), rest] } },
      '09': { width: 1360, u: 1.35, c: { type: 'flow', p: { nodeW: 132, gap: 72, rowGap: 24, padX: 48, slot: true }, story: 'A question comes up. If our past work or the design file answers it, the work carries on. If it is a matter of taste it comes to me first.',
        nodes: [{ label: 'A question', icon: 'chat', bars: 2, step: 0 }, { label: 'In past work', icon: 'list', step: 1, ...I }, { label: 'In the design file', icon: 'doc', step: 1, ...I }, { label: 'A matter of taste', icon: 'eye', step: 1, ...I }, { label: 'Carries on', icon: 'layers', bars: 2, step: 2 }],
        beats: [faint, pace, { ...nb('dot', 3), r: 4 }, nb('person', 3), nb('heavy', 3), { ...nb('dot', 4), r: 4, from: 3 }, rest] } },
    };
    for (const [id, { width, c, u: fix }] of Object.entries(C)) {
      const data = CA.toData(c, 'h' + id), sc = data.scenes.wide, k0 = 'h' + id;
      if (id === 'hub') {
        const M = sc.nodes, W = 1360, CW = 200, CH = 104, RX = 580, RY = 250, cx = W / 2, cy = 330, L0 = 27;
        Object.assign(M[0], { w: CW, h: CH, x: cx - CW / 2, y: cy - CH / 2, lw: CW - 28, lx: 14, ly: 56 });
        M.slice(1).forEach((n, i) => { const a = (-90 + 36 * i) * Math.PI / 180; n.x = cx + Math.cos(a) * RX - n.w / 2; n.y = cy + Math.sin(a) * RY - n.h / 2; n.lx = (n.w - n.lw) / 2; n.ly = Math.sin(a) < -.35 ? -L0 : n.h + 11; });
        sc.links.forEach((l, i) => { const n = M[i + 1], x = n.x + n.w / 2 - cx, y = n.y + n.h / 2 - cy, e = (w, h) => Math.min(Math.abs(x) > .01 ? w / 2 / Math.abs(x) : 9, Math.abs(y) > .01 ? h / 2 / Math.abs(y) : 9), s = e(CW, CH), t = 1 - e(n.w, n.h);
          l.d = `M${(cx + x * s).toFixed(2)} ${(cy + y * s).toFixed(2)}L${(cx + x * t).toFixed(2)} ${(cy + y * t).toFixed(2)}`; l.len = Math.hypot(x, y) * (t - s); });
        sc.w = W; sc.h = 660;
      }
      const P = ConceptPlayer.plan(sc, data.motion, data.story), host = document.createElement('div'); host.style.width = width + 'px'; document.body.appendChild(host);
      ConceptPlayer.mount(host, data, { reduce: true }); host.querySelector('.ca__steps').remove(); host.querySelectorAll('.sr').forEach((e) => e.remove());
      const pad = data.shape.slot ? data.shape.slotPad : 0, u = fix || width / sc.w, FADE = data.motion.fade, T = P.total + data.motion.hold + FADE, tk = data.tokens;
      const N = [...host.querySelectorAll('.ca__node')], L = [...host.querySelectorAll('.ca__links g > path')], links = host.querySelector('.ca__links');
      let n = 0; const add = (el, fr) => { const nm = k0 + 'k' + n++; fr = [[0, fr[0][1]], ...fr, [T, fr[fr.length - 1][1]]];
        css.push(`@keyframes ${nm}{${fr.map(([t, s, e]) => `${+(Math.max(0, Math.min(1, t / T)) * 100).toFixed(3)}%{${s}${e ? ';animation-timing-function:' + e : ''}}`).join('')}}.${nm}{animation:${nm} ${(T / 1000).toFixed(2)}s linear infinite}`); el.classList.add(nm); };
      const f0 = data.motion.fromOpacity, B = P.beats;
      P.nodes.forEach((q, i) => { const fr = [[q.start, `opacity:${f0}`, E], [q.start + q.dur, 'opacity:1']]; B.filter((x) => x.dev === 'pulse' && x.node === i).forEach((x) => fr.push([x.start, 'opacity:1', E], [x.start + x.dur * .35, `opacity:${x.low / 100}`, E], [x.start + x.dur, 'opacity:1'])); add(N[i], fr); });
      P.links.forEach((q, i) => add(L[i], [[q.start, 'stroke-dashoffset:1', DR], [q.start + q.dur, 'stroke-dashoffset:0']]));
      const pre = [...links.querySelectorAll(':scope > .ca__dot')]; pre.forEach((e) => e.remove());
      B.forEach((x) => { const a = x.start, z = x.start + x.dur, g = N[x.node];
        if (x.dev === 'dot') (x.from == null ? sc.links.filter((l) => l.to === x.node) : [((a, b, m = (a.x + a.w + b.x) / 2) => ({ d: `M${a.x + a.w} ${a.y + a.h / 2}L${m} ${a.y + a.h / 2}L${m} ${b.y + b.h / 2}L${b.x} ${b.y + b.h / 2}` }))(sc.nodes[x.from], sc.nodes[x.node])]).forEach((l) => { const o = document.createElementNS('http://www.w3.org/2000/svg', 'circle'); o.setAttribute('r', x.r); o.setAttribute('class', 'ca__dot hxstill'); o.setAttribute('style', `offset-path:path('${l.d}');offset-rotate:0deg`); links.appendChild(o);
          add(o, [[a, 'opacity:0;offset-distance:0%', DR], [a + 1, 'opacity:1;offset-distance:0%', DR], [z, 'opacity:1;offset-distance:100%'], [z + 1, 'opacity:0;offset-distance:100%']]); });
        if (x.dev === 'person') { const e = g.querySelector('.ca__badge'); e.style.opacity = '1'; e.style.transform = ''; add(e, [[a, 'opacity:0;transform:scale(.6)', E], [z, 'opacity:1;transform:none']]); }
        if (x.dev === 'heavy') { g.classList.add('is-dark', 'is-strong', 'hxturn'); const inside = sc.nodes[x.node].inside, turn = (s, pr, v0, v1) => g.querySelectorAll(s).forEach((e) => add(e, [[a, `${pr}:${v0}`, E], [z, `${pr}:${v1}`]])), f = g.querySelector('.ca__heavy'); f.style.opacity = '1';
          turn('.ca__heavy', 'opacity', 0, 1); turn('.ca__icon', 'color', tk.ink, tk.darkInk); turn('.ca__bar', 'background-color', tk.skeleton, tk.darkSkeleton); turn('.ca__t', 'color', tk.muted, inside ? tk.darkInk : tk.strong); }
        if (x.dev === 'sweep') { const e = host.querySelector('.ca__sweep'), ys = sc.nodes.map((q) => q.y), H = (Math.max(...sc.nodes.map((q) => q.y + q.h)) - Math.min(...ys)) * u, at = (f) => `translateY(${(H * f).toFixed(1)}px)`; e.style.opacity = '0'; e.style.transform = '';
          add(e, [[a, 'opacity:0;transform:' + at(0)], [a + x.dur * .06, 'opacity:1;transform:' + at(.06)], [a + x.dur * .94, 'opacity:1;transform:' + at(.94)], [z, 'opacity:0;transform:' + at(1)]]); }
        if (x.dev === 'wrong') { const sw = a + x.swapAt, en = sw + x.swapDur, gh = g.querySelector('.ca__wrong'), ch = g.querySelector('.ca__chip'), cd = g.querySelector('.ca__card'); gh.style.opacity = '0'; ch.style.opacity = '0'; ch.style.transform = 'translateX(-50%)'; ch.style.top = `calc(${sc.nodes[x.node].h / 2 - 9} * var(--u))`; cd.style.opacity = '1';
          add(gh, [[sw, 'opacity:1', E], [en, 'opacity:0']]); add(cd, [[sw, 'opacity:0', E], [en, 'opacity:1']]); add(ch, [[a, 'opacity:0', E], [a + x.flagDur, 'opacity:1'], [sw, 'opacity:1', E], [en, 'opacity:0']]); }
      });
      const st = host.querySelector('.ca__stage'), sl = host.querySelector('.ca__slot'), vars = st.style.cssText.split(/;\s*/).filter((x) => /^--ca/.test(x)).join(';').replace(/"/g, "'");
      css.push(`.${k0}{${vars};width:${width}px;flex:none}.${k0} .ca__in{--u:${u.toFixed(5)}px}`);
      st.style.cssText = `width:${(sc.w * u).toFixed(1)}px;height:${(sc.h * u).toFixed(1)}px`; sl.removeAttribute('style'); if (pad) css.push(`.${k0} .ca__slot{box-sizing:border-box;padding:0;width:${width}px;height:560px;display:grid;place-items:center}`); else host.querySelector('.ca__label').style.textAlign = 'left'; add(st, [[0, 'opacity:0'], [FADE / 2, 'opacity:1'], [T - FADE / 2, 'opacity:1'], [T, 'opacity:0']]);
      host.removeAttribute('style'); host.className = `ca hxfig ${k0}`; host.setAttribute('role', 'img'); host.setAttribute('aria-label', data.story.text); host.dataset.seconds = (T / 1000).toFixed(1);
      res[id] = host.outerHTML; host.remove();
    }
    const base = ConceptPlayer.CSS.replace(/--u:calc\([^)]*\/ var\(--ca-w\)\)/, '--u:1px').replace(/@media[^{]*\{[^{}]*\{[^{}]*\}\}/g, '').replace('container-type:inline-size', '');
    res.css = base + `.hxfig .ca__slot:not(.is-slot){background:none}.hxfig .hxturn .ca__card{background:var(--ca-card);box-shadow:inset 0 0 0 calc(var(--ca-bw)*var(--u)) var(--ca-stroke)}\n` + css.join('\n') + '\n@media (prefers-reduced-motion:reduce){.hxfig,.hxfig *{animation:none}.hxstill{opacity:0}}';
    return res;
  }, d);
  fs.writeFileSync(process.argv[2], JSON.stringify(out)); console.log(Object.entries(out).filter(([k]) => k !== 'css').map(([k, v]) => k + ' ' + v.match(/data-seconds="([^"]*)/)[1] + 's').join(', ')); await b.close();
})();
