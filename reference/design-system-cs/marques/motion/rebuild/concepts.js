/* The reference page's four concept animations, written as data for our primitives (window.CM).
   Times are authored milliseconds; the timeline's pace stretches them (see ANALYSIS.md, "Pace").
   Element names are ours. Labels are neutral placeholders. Needs primitives.js first. */
(function () {
  'use strict';
  const C = window.CM;
  const PACE = { pace: 1.9, moveCap: 1.4 };

  // 1. Check: a scan reads a screen, flags one part, the part is swapped for the system one, the rules tick off
  //    one by one and a result bar lands.
  const check = {
    name: 'check', dur: 5600, ...PACE,
    marks: [[300, 'A scan reads the surface'], [900, 'One part is flagged'], [2600, 'The flagged part is swapped'], [3600, 'The other rules tick off'], [4600, 'The result lands']],
    build: q => [
      C.startAs(q('before'), { opacity: 1, until: 2800 }), C.startAs(q('after'), { opacity: 0, until: 2800 }), C.startAs(q('flag'), { opacity: 0, until: 900 }),
      C.startAs(q('tick1'), { opacity: 0, until: 2600 }), C.startAs(q('tick2'), { opacity: 0, until: 3600 }), C.startAs(q('tick3'), { opacity: 0, until: 4000 }),
      C.startAs(q('rule1'), { opacity: 0.35, until: 2600 }), C.startAs(q('rule2'), { opacity: 0.35, until: 3600 }), C.startAs(q('rule3'), { opacity: 0.35, until: 4000 }),
      C.fade(q('rule1'), { from: 0.35, to: 1, at: 2600, dur: 400 }), C.fade(q('rule2'), { from: 0.35, to: 1, at: 3600, dur: 400 }), C.fade(q('rule3'), { from: 0.35, to: 1, at: 4000, dur: 400 }),
      C.startAs(q('result'), { opacity: 0, distance: 4, until: 4600 }),
      C.sweep(q('scan'), { at: 300, dur: 2100, distance: 286, lead: 12, trail: 8, edge: 0.06 }),
      C.rise(q('flag'), { at: 900, dur: 400, distance: -3 }),
      C.fade(q('tick1'), { at: 2600, dur: 400 }),
      C.fade(q('flag'), { from: 1, to: 0, at: 2800, dur: 500 }), C.swap(q('before'), q('after'), { at: 2800, dur: 600 }),
      C.fade(q('tick2'), { at: 3600, dur: 400 }), C.fade(q('tick3'), { at: 4000, dur: 400 }),
      C.rise(q('result'), { at: 4600, dur: 500, distance: 4 }),
    ],
  };

  // 2. Flow: parts there but dim at 0.25 light up in order, connectors appear, dots travel them, a badge pops,
  //    the outcome card dips to say it changed.
  const flow = {
    name: 'flow', dur: 9400, ...PACE,
    marks: [[300, 'The source lights up'], [1500, 'Work moves to the second stage'], [3300, 'The second stage passes'], [4300, 'New items move to the list'], [5900, 'The owner decides'], [7100, 'The decision goes back to the source']],
    build: q => [
      ['source', 'stageB', 'list'].map(n => C.startAs(q(n), { opacity: 0.25, until: 1 })),
      ['arrowDown', 'passed', 'arrowLeft', 'badge', 'ownerLine', 'arrowUp'].map(n => C.startAs(q(n), { opacity: 0, until: 1 })),
      C.fade(q('source'), { from: 0.25, to: 1, at: 300, dur: 600 }),
      C.fade(q('arrowDown'), { at: 1500, dur: 500 }),
      C.travel(q('dotDown'), { at: 1600, dur: 900, dy: 84 }),
      C.fade(q('stageB'), { from: 0.25, to: 1, at: 2400, dur: 600 }),
      C.fade(q('passed'), { at: 3300, dur: 500 }),
      C.fade(q('arrowLeft'), { at: 4300, dur: 500 }),
      C.travel(q('dotLeft'), { at: 4400, dur: 800, dx: -80 }),
      C.fade(q('list'), { from: 0.25, to: 1, at: 5100, dur: 600 }),
      C.pop(q('badge'), { at: 5900, dur: 500 }),
      C.fade(q('ownerLine'), { at: 6100, dur: 500 }),
      C.fade(q('arrowUp'), { at: 7100, dur: 500 }),
      C.travel(q('dotUp'), { at: 7200, dur: 900, dy: -84 }),
      C.dip(q('source'), { at: 8200, dur: 800 }),
    ],
  };

  // 3. Branch: a lane and two cards light up, a dot crosses, a badge pops, a split line appears and four outcomes
  //    rise one by one, the last waits dashed, then the joins and the final cards rise.
  const branch = {
    name: 'branch', dur: 11400, ...PACE,
    marks: [[300, 'The first card checks the work'], [1500, 'Everything passes and the lane opens'], [2700, 'New items reach the second card'], [3800, 'First outcome'], [4900, 'Second outcome'], [6000, 'Third outcome'], [7100, 'Fourth outcome waits'], [8900, 'Every outcome joins back']],
    build: q => [
      ['lane', 'card1', 'link1', 'card2'].map(n => C.startAs(q(n), { opacity: 0.25, until: 1 })),
      ['badge', 'split', 'drop1', 'out1', 'drop2', 'out2', 'drop3', 'out3', 'drop4', 'out4', 'back', 'join', 'final1', 'link3', 'final2'].map(n => C.startAs(q(n), { opacity: 0, until: 1 })),
      C.fade(q('card1'), { from: 0.25, to: 1, at: 300, dur: 500 }), C.fade(q('lane'), { from: 0.25, to: 1, at: 1500, dur: 700 }),
      C.travel(q('dot'), { at: 2000, dur: 800, dx: 40 }),
      C.fade(q('link1'), { from: 0.25, to: 1, at: 2000, dur: 800 }), C.fade(q('card2'), { from: 0.25, to: 1, at: 2700, dur: 500 }),
      C.pop(q('badge'), { at: 2900, dur: 500 }),
      C.fade(q('split'), { at: 3800, dur: 500 }), C.fade(q('drop1'), { at: 4000, dur: 300 }),
      C.rise(q('out1'), { at: 4100, dur: 600 }),
      C.fade(q('drop2'), { at: 4900, dur: 300 }),
      C.rise(q('out2'), { at: 5000, dur: 600 }),
      C.fade(q('drop3'), { at: 6000, dur: 300 }),
      C.rise(q('out3'), { at: 6100, dur: 600 }),
      C.fade(q('drop4'), { at: 7100, dur: 400 }), C.fade(q('out4'), { at: 7200, dur: 500 }),
      C.rise(q('back'), { at: 7600, dur: 500, axis: 'x' }),
      C.dip(q('out3'), { at: 7900, dur: 800 }),
      C.fade(q('join'), { at: 8900, dur: 400 }),
      C.rise(q('final1'), { at: 9100, dur: 600 }),
      C.fade(q('link3'), { at: 9600, dur: 300 }),
      C.rise(q('final2'), { at: 9700, dur: 600 }),
    ],
  };

  // 4. Cover: five stages in a row. Lines into a stage draw first, then the stage card rises 8 px.
  //    Lines are in the drawing's own units (twice the layout size), lengths measured.
  const cover = {
    name: 'cover',
    W: 1040, H: 419, VB: [2080, 838],
    steps: ['First stage', 'Second stage', 'Third stage', 'Fourth stage', 'Fifth stage'],
    cards: [[90, 214], [274, 398], [458, 582], [642, 766], [826, 950]],
    lines: [
      { step: 1, d: 'M428 145H489V409' }, { step: 1, d: 'M428 673H489V409' }, { step: 1, d: 'M428 409H548', at: 380 },
      { step: 2, d: 'M796 409H916' }, { step: 3, d: 'M1164 409H1284' },
      { step: 4, d: 'M1532 409H1593V217H1652' }, { step: 4, d: 'M1593 409V601H1652', at: 120 },
    ],
  };
  // straight lines only, so length is exact without a DOM
  cover.lines.forEach(l => {
    let x = 0, y = 0, L = 0;
    l.d.match(/[MHV][^MHV]*/g).forEach(s => { const v = +s.slice(1); if (s[0] === 'M') { const [a, b] = s.slice(1).trim().split(/\s+/).map(Number); x = a; y = b; } else if (s[0] === 'H') { L += Math.abs(v - x); x = v; } else { L += Math.abs(v - y); y = v; } });
    l.len = L; l.dur = C.drawDur(L);
  });
  cover.plan = C.coverPlan(cover.steps, cover.lines);
  // tracks for a cover: q('card' + i), q('line' + k)
  cover.build = q => {
    const p = cover.plan, out = [];
    cover.steps.forEach((_, i) => {
      out.push(C.rise(q('card' + i), { at: p.starts[i] + p.lead(i) * p.opt.cardLead, dur: p.opt.cardDur, distance: p.opt.cardDistance, ease: 'settle', hold: true }));
    });
    cover.lines.forEach((l, k) => {
      const at = p.starts[l.step] + (l.at || 0) + (l.late ? p.lead(l.step) * p.opt.cardLead + p.opt.lateGap : 0);
      out.push({ el: q('line' + k), kf: [{ dash: 1 }, { dash: 1 }], at: 0, dur: 1, ease: 'linear', pace: 'hold' }, C.draw(q('line' + k), { at, dur: l.dur, len: l.len }));
    });
    return out;
  };

  window.CONCEPTS = { check, flow, branch, cover };
})();
