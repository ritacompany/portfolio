/* Concept motion primitives, rebuilt from measurements of a reference page (see ../ANALYSIS.md).
   Our own code. Classic script so a page opened from disk works: it defines window.CM.

   Every animation here is a pure function of time. A timeline holds tracks; seek(t) paints frame t.
   Tracks follow Web Animations rules: each one holds its last value after it ends (fill forwards), does
   nothing before it starts, and a later track wins over an earlier one for the same property.

   Parameter names are the ones the editor shows. Defaults are the measured values. */
(function () {
  'use strict';

  // ---------- easing ----------
  function bezier(x1, y1, x2, y2) {
    const cx = 3 * x1, bx = 3 * (x2 - x1) - cx, ax = 1 - cx - bx;
    const cy = 3 * y1, by = 3 * (y2 - y1) - cy, ay = 1 - cy - by;
    const sx = t => ((ax * t + bx) * t + cx) * t;
    const sy = t => ((ay * t + by) * t + cy) * t;
    const dx = t => (3 * ax * t + 2 * bx) * t + cx;
    return x => {
      if (x <= 0) return 0; if (x >= 1) return 1;
      let t = x;
      for (let i = 0; i < 8; i++) { const e = sx(t) - x, d = dx(t); if (Math.abs(e) < 1e-7) return sy(t); if (Math.abs(d) < 1e-6) break; t -= e / d; }
      let lo = 0, hi = 1; t = x;
      for (let i = 0; i < 40; i++) { const v = sx(t); if (Math.abs(v - x) < 1e-7) break; if (v < x) lo = t; else hi = t; t = (lo + hi) / 2; }
      return sy(t);
    };
  }
  const EASE = {
    step: [0.4, 0, 0.2, 1],      // diagram steps: fades, rises, pops, travels
    settle: [0.22, 1, 0.36, 1],  // entrances, cover cards, small UI
    draw: [0.45, 0, 0.2, 1],     // line draws and cursor moves
    swap: [0.65, 0, 0.35, 1],    // underline wipes, tab bar glide
    linear: 'linear',
  };
  const cache = new Map();
  function easeFn(e) {
    if (typeof e === 'function') return e;
    if (e == null || e === 'linear') return x => x;
    const arr = typeof e === 'string' ? EASE[e] : e;
    if (arr === 'linear') return x => x;
    const key = arr.join(',');
    if (!cache.has(key)) cache.set(key, bezier(...arr));
    return cache.get(key);
  }

  // ---------- tracks ----------
  // A track: { el, kf: [{opacity?, x?, y?, scale?, dash?, offset?, ease?}], at, dur, ease, pace }
  //   ease applies to the whole track when it has two keyframes. With more, the track runs linear and each
  //   keyframe's ease shapes the segment after it (default: the track ease), like the reference page.
  //   pace: 'hold' and 'multi' tracks stretch by the full pace, 'move' tracks by min(pace, moveCap).
  const PROPS = ['opacity', 'x', 'y', 'scale', 'dash'];

  function sample(track, p) {
    const kf = track.kf, n = kf.length;
    const offs = kf.map((k, i) => (k.offset != null ? k.offset : i / (n - 1)));
    const out = {};
    for (const prop of PROPS) {
      // keyframes that set this property; a missing first or last value is filled from the nearest one that is set
      const pts = [];
      kf.forEach((k, i) => { if (k[prop] != null) pts.push([offs[i], k[prop], i]); });
      if (!pts.length) continue;
      if (pts[0][0] > 0) pts.unshift([0, pts[0][1], 0]);
      if (pts[pts.length - 1][0] < 1) pts.push([1, pts[pts.length - 1][1], n - 1]);
      let j = 0; while (j < pts.length - 2 && p > pts[j + 1][0]) j++;
      const [o0, v0, i0] = pts[j], [o1, v1] = pts[j + 1];
      const local = o1 > o0 ? Math.min(1, Math.max(0, (p - o0) / (o1 - o0))) : 1;
      const segEase = n > 2 ? easeFn(kf[i0].ease != null ? kf[i0].ease : track.ease) : (x => x);
      out[prop] = v0 + (v1 - v0) * segEase(local);
    }
    return out;
  }

  function valueAt(track, t) {
    if (t < track.at) return null;
    const raw = track.dur > 0 ? Math.min(1, (t - track.at) / track.dur) : 1;
    const p = track.kf.length > 2 ? raw : easeFn(track.ease)(raw);
    return sample(track, p);
  }

  // ---------- timeline ----------
  // timeline({ pace, moveCap, dur, marks }) scales authored times like the reference: start times and
  // hold or multi keyframe durations by pace, two keyframe moves by min(pace, moveCap).
  function timeline(opts = {}) {
    const tl = {
      pace: opts.pace != null ? opts.pace : 1,
      moveCap: opts.moveCap != null ? opts.moveCap : Infinity,
      baseDur: opts.dur || 0,
      baseMarks: opts.marks || [],
      tracks: [],
      els: new Set(),
      add(...groups) {
        groups.flat(Infinity).forEach(tr => { if (tr && tr.el) { this.tracks.push(tr); this.els.add(tr.el); } });
        return this;
      },
      scaled(tr) {
        const at = Math.round(tr.at * this.pace);
        const k = tr.pace === 'move' ? Math.min(this.pace, this.moveCap) : this.pace;
        return { ...tr, at, dur: Math.max(1, Math.round(tr.dur * k)) };
      },
      get dur() { return Math.round(this.baseDur * this.pace); },
      get marks() { return this.baseMarks.map(([t, l]) => [Math.round(t * this.pace), l]); },
      state(t) {
        const st = new Map();
        this.els.forEach(el => st.set(el, {}));
        this.tracks.forEach(raw => {
          const tr = this.scaled(raw);
          const v = valueAt(tr, t);
          if (v) Object.assign(st.get(tr.el), v);
        });
        return st;
      },
      seek(t) { this.state(t).forEach((v, el) => paint(el, v)); },
      end() { this.seek(1e9); },
    };
    return tl;
  }

  function paint(el, v) {
    el.style.opacity = v.opacity != null ? String(+v.opacity.toFixed(4)) : '';
    const x = v.x || 0, y = v.y || 0, s = v.scale != null ? v.scale : 1;
    const parts = [];
    if (x || y) parts.push(`translate(${x.toFixed(2)}px, ${y.toFixed(2)}px)`);
    if (s !== 1) parts.push(`scale(${s.toFixed(4)})`);
    el.style.transform = parts.join(' ');
    if (v.dash != null) el.style.strokeDashoffset = String(+v.dash.toFixed(4));
  }

  // ---------- primitives ----------
  // Each returns tracks. Times are authored milliseconds, before pace.

  // startAs: the state an element waits in until its step comes. 0.25 for parts that are there but not yet in
  // play, 0 for parts that arrive later.
  const startAs = (el, { opacity = 0, until = 1, distance = 0, axis = 'y' } = {}) => {
    const k = { opacity }; if (distance) k[axis] = distance;
    return [{ el, kf: [k, { ...k }], at: 0, dur: until, ease: 'step', pace: 'hold' }];
  };

  // fade: opacity from one value to another. Lights a dim part (0.25 to 1), shows a connector (0 to 1) or
  // retires a part (1 to 0).
  const fade = (el, { from = 0, to = 1, at = 0, dur = 600, ease = 'step' } = {}) =>
    [{ el, kf: [{ opacity: from }, { opacity: to }], at, dur, ease, pace: 'move' }];

  // rise: arrives from a short distance while it fades in. 6 px for a diagram card, 4 for a result, 8 for a
  // cover card; a negative distance drops in from above; axis 'x' slides in from the side.
  const rise = (el, { at = 0, dur = 600, distance = 6, axis = 'y', ease = 'step', hold = false } = {}) => {
    const a = { opacity: 0 }; a[axis] = distance;
    const b = { opacity: 1 }; b[axis] = 0;
    const out = [];
    if (hold) out.push(...startAs(el, { opacity: 0, until: Math.max(1, at), distance, axis }));
    out.push({ el, kf: [a, b], at, dur, ease, pace: 'move' });
    return out;
  };

  // pop: grows from a smaller size as it fades in. A badge or a person marker landing on a card.
  const pop = (el, { at = 0, dur = 500, from = 0.6, ease = 'step' } = {}) =>
    [{ el, kf: [{ opacity: 0, scale: from }, { opacity: 1, scale: 1 }], at, dur, ease, pace: 'move' }];

  // travel: a dot that runs along a connector, fading in over the first edge and out over the last.
  const travel = (el, { at = 0, dur = 800, dx = 0, dy = 0, edge = 0.2, ease = 'step' } = {}) =>
    [{ el, kf: [{ opacity: 0, x: 0, y: 0 }, { opacity: 1, offset: edge }, { opacity: 1, offset: 1 - edge }, { opacity: 0, x: dx, y: dy }], at, dur, ease, pace: 'multi' }];

  // dip: a part that already shows dims for a moment and comes back, to say "this one changed".
  const dip = (el, { at = 0, dur = 800, low = 0.45, lowAt = 0.35, ease = 'step' } = {}) =>
    [{ el, kf: [{ opacity: 1 }, { opacity: low, offset: lowAt }, { opacity: 1 }], at, dur, ease, pace: 'multi' }];

  // sweep: a scan band that reads a surface top to bottom. It eases in over the first edge, runs at an even
  // speed, and eases out over the last edge.
  const sweep = (el, { at = 0, dur = 2100, distance = 286, lead = 12, trail = 8, edge = 0.06, axis = 'y', ease = 'step' } = {}) => {
    const k = (o, v, extra) => { const r = { opacity: o, ...extra }; r[axis] = v; return r; };
    return [{ el, kf: [k(0, 0), k(1, lead, { offset: edge, ease: 'linear' }), k(1, distance - trail, { offset: 1 - edge }), k(0, distance)], at, dur, ease, pace: 'multi' }];
  };

  // swap: one part hands over to another in the same place (a hand built part replaced by the system one).
  const swap = (from, to, { at = 0, dur = 600, ease = 'step' } = {}) =>
    [...fade(from, { from: 1, to: 0, at, dur, ease }), ...fade(to, { from: 0, to: 1, at, dur, ease })];

  // draw: a line that draws itself in the direction of its arrow. Its duration follows its length unless given:
  // base + length x perPx, capped at max. head: an arrowhead that fades in just before the line arrives.
  const drawDur = (len, { base = 260, perPx = 0.55, max = 900 } = {}) => Math.min(max, base + len * perPx);
  const draw = (path, { at = 0, dur, len, ease = 'draw', head = null, headDur = 240, headLead = 60 } = {}) => {
    const L = len != null ? len : (path.getTotalLength ? path.getTotalLength() : 200);
    const d = dur != null ? dur : drawDur(L);
    path.setAttribute('pathLength', '1');
    path.style.strokeDasharray = '1 1';
    const out = [{ el: path, kf: [{ dash: 1 }, { dash: 0 }], at, dur: d, ease, pace: 'move' }];
    if (head) out.push({ el: head, kf: [{ opacity: 0 }, { opacity: 1 }], at: at + d - headLead, dur: headDur, ease: 'settle', pace: 'move' });
    return out;
  };

  // ---------- the step bar ----------
  // A track with even ticks, one per step (the bar shows order, never time), a fill that runs linearly through
  // the step being played, and "n / N" with the step name beside it.
  function stepBar(host, names) {
    const bar = document.createElement('div');
    bar.className = 'cm-bar';
    bar.setAttribute('aria-hidden', 'true');
    const N = names.length;
    bar.innerHTML = '<div class="cm-bar__track"></div><div class="cm-bar__fill"></div>' +
      names.slice(1).map((_, i) => `<div class="cm-bar__tick" style="left:${((i + 1) / N * 100).toFixed(3)}%"></div>`).join('') +
      '<div class="cm-bar__text"><span class="cm-bar__n"></span><span class="cm-bar__name"></span></div>';
    host.appendChild(bar);
    const fill = bar.querySelector('.cm-bar__fill'), n = bar.querySelector('.cm-bar__n'), nm = bar.querySelector('.cm-bar__name');
    return {
      el: bar,
      show(i, v) { n.textContent = `${i + 1} / ${N}`; nm.textContent = names[i]; fill.style.transform = `scaleX(${Math.max(0, Math.min(1, v)).toFixed(4)})`; },
      // marks: [[ms, name], ...]; returns the step and the fill at t
      at(marks, end, t) {
        let k = 0; marks.forEach((m, i) => { if (t >= m[0]) k = i; });
        const a = marks[k][0], b = k + 1 < marks.length ? marks[k + 1][0] : end;
        return [k, (k + Math.min(1, Math.max(0, (t - a) / (b - a || 1)))) / marks.length];
      },
    };
  }

  // ---------- the loop ----------
  // A diagram plays while at least half of it is on screen: the figure fades in, the timeline runs, the last
  // frame holds, the figure fades out and it starts again. Off screen it stops and shows the finished state.
  const LOOP = { hold: 2500, fadeIn: 300, fadeOut: 300, threshold: 0.5 };
  function loopFrame(dur, cycleT, o = LOOP) {
    const period = dur + o.hold + o.fadeOut;
    const c = ((cycleT % period) + period) % period;
    if (c < dur + o.hold) return { t: c, figOpacity: Math.min(1, c / o.fadeIn) };
    return { t: c, figOpacity: 1 - (c - dur - o.hold) / o.fadeOut };
  }

  // ---------- drift: dots that keep moving along a long rail ----------
  // spaced evenly in time over the period, distance px, visible between edge and 1 - edge, linear.
  function drift(dots, { period = 3000, distance = 540, edge = 0.08, axis = 'x' } = {}) {
    return t => dots.forEach((d, i) => {
      const p = (((t + i * period / dots.length) % period) + period) % period / period;
      const o = p < edge ? p / edge : p > 1 - edge ? (1 - p) / edge : 1;
      d.style.opacity = o.toFixed(4);
      d.style.transform = axis === 'x' ? `translate(${(p * distance).toFixed(2)}px, 0)` : `translate(0, ${(p * distance).toFixed(2)}px)`;
    });
  }

  // ---------- cover rise: a row of cards, one step at a time ----------
  // Lines into a step draw first; the card arrives once three quarters of the step's line time has passed; a step
  // lasts at least minStep. late lines draw after the card arrives.
  function coverPlan(steps, lines, o = {}) {
    const opt = { minStep: 1300, cardLead: 0.75, cardDur: 900, cardDistance: 8, after: 900, lateGap: 700, tailPad: 300, ...o };
    const ends = l => (l.at || 0) + l.dur;
    const lead = i => Math.max(0, ...lines.filter(l => l.step === i && !l.late).map(ends));
    const tail = i => Math.max(0, ...lines.filter(l => l.step === i && l.late).map(l => lead(i) * opt.cardLead + opt.lateGap + ends(l)));
    const stepMs = i => Math.max(opt.minStep, lead(i) * opt.cardLead + opt.after, tail(i) + opt.tailPad);
    let t = 0; const starts = [];
    steps.forEach((_, i) => { starts.push(t); t += stepMs(i); });
    return { starts, end: t, lead, tail, stepMs, opt };
  }

  const reduced = () => typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches;

  window.CM = { EASE, bezier, easeFn, timeline, startAs, fade, rise, pop, travel, dip, sweep, swap, draw, drawDur, stepBar, LOOP, loopFrame, drift, coverPlan, reduced, valueAt, paint };
})();
