/* Plays a concept in a figure. Needs primitives.js and concepts.js.
   Live: loops while half the figure is on screen (fade in, play, hold, fade out, again); off screen it shows the
   finished state. Render: window.seek(ms) paints that moment of the loop; window.__RENDER__ stops the clock.
   Reduced motion: the finished state, no bar. */
(function () {
  'use strict';
  const C = window.CM;
  document.documentElement.classList.add('js');

  // entrances: once, when the element first enters, 8% above the bottom edge
  const enter = [...document.querySelectorAll('[data-enter]')];
  if (C.reduced() || !('IntersectionObserver' in window)) enter.forEach(el => el.classList.add('in'));
  else {
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -8% 0px' });
    enter.forEach(el => io.observe(el));
  }

  const players = [];
  window.CMRun = {
    // a looping diagram
    diagram(fig, concept, opts = {}) {
      const svg = fig.querySelector('svg');
      const pic = fig.querySelector('.fig__pic');
      const q = id => svg.querySelector('#' + id);
      const tl = C.timeline({ pace: concept.pace, moveCap: concept.moveCap, dur: concept.dur, marks: concept.marks }).add(concept.build(q));
      const bar = C.stepBar(fig, tl.marks.map(m => m[1]));
      const drift = opts.drift ? C.drift([...svg.querySelectorAll(opts.drift)], opts.driftOpts) : null;
      const loop = { ...C.LOOP, ...(opts.loop || {}) };
      const finish = () => { tl.end(); pic.style.opacity = ''; bar.show(tl.marks.length - 1, 1); };
      const p = {
        tl, bar,
        seek(ms) {
          const f = C.loopFrame(tl.dur, ms, loop);
          tl.seek(f.t); pic.style.opacity = f.figOpacity.toFixed(4);
          const [k, v] = bar.at(tl.marks, tl.dur, Math.min(f.t, tl.dur));
          bar.show(k, v);
          if (drift) drift(ms);
        },
        // one play, no loop: the moment t of the timeline itself
        at(t) { tl.seek(t); pic.style.opacity = ''; const [k, v] = bar.at(tl.marks, tl.dur, Math.min(t, tl.dur)); bar.show(k, v); if (drift) drift(t); },
      };
      if (C.reduced()) { finish(); bar.el.hidden = true; if (drift) svg.querySelectorAll(opts.drift).forEach(d => { d.style.display = 'none'; }); players.push(p); return p; }
      p.seek(0);
      let visible = false, t0 = 0, raf = 0;
      const tick = now => { if (!visible || window.__RENDER__) return; p.seek(now - t0); raf = requestAnimationFrame(tick); };
      new IntersectionObserver(es => {
        const v = es[0].isIntersecting;
        if (v && !visible) { visible = true; t0 = performance.now(); raf = requestAnimationFrame(tick); }
        else if (!v && visible) { visible = false; cancelAnimationFrame(raf); finish(); }
      }, { threshold: loop.threshold }).observe(fig);
      players.push(p);
      return p;
    },

    // the cover: plays once when 35% is on screen
    cover(fig, concept) {
      const svg = fig.querySelector('svg');
      const q = id => svg.querySelector('#' + id);
      const tl = C.timeline({}).add(concept.build(q));
      const plan = concept.plan;
      const bar = C.stepBar(fig, concept.steps);
      const marks = plan.starts.map((s, i) => [s, concept.steps[i]]);
      const p = {
        tl, bar,
        seek(ms) { tl.seek(ms); const [k, v] = bar.at(marks, plan.end, Math.min(ms, plan.end)); bar.show(k, Math.min(1, v)); },
        at(ms) { p.seek(ms); },
      };
      if (C.reduced()) { tl.end(); bar.show(concept.steps.length - 1, 1); players.push(p); return p; }
      p.seek(0);
      let t0 = 0;
      const tick = now => { if (window.__RENDER__) return; const t = now - t0; p.seek(t); if (t < plan.end + 50) requestAnimationFrame(tick); };
      const io = new IntersectionObserver(es => { if (!es[0].isIntersecting) return; io.disconnect(); t0 = performance.now(); requestAnimationFrame(tick); }, { threshold: 0.35 });
      io.observe(fig);
      players.push(p);
      return p;
    },
  };
  // render contract: one call paints every player at ms
  window.seek = ms => players.forEach(p => p.seek(ms));
  window.seekAt = ms => players.forEach(p => p.at(ms));
})();
