// G7: the five step preset lines up with the reference diagram.
// The reference boxes below were measured from the reference cover picture's pixels (its 2x picture, halved to its
// own 1040 wide scale) on 18 Dec 2026: outer card edges, the centre line and the drawing's size. Only numbers are kept.
// This check lays the preset out with our code and compares.
import { launch, openTool, fail } from './lib.mjs';

const REF = {
  size: [1040, 419],
  centre: 204,
  cards: [[90, 32, 214, 112], [90, 164, 214, 244], [90, 296, 214, 376], [274, 148, 398, 260], [458, 140, 582, 268], [642, 148, 766, 260], [826, 48, 950, 168], [826, 252, 950, 348]],
  // where the lines turn: the split between steps 1 and 2 and between steps 4 and 5
  splits: [244.5, 796.5],
  // the cover's measured timing for step 2: its lines lead in for 706 ms, so the step lasts 1430 ms
  step2: 1430,
};
const TOL = 4;
const file = process.argv[2] || 'dist/concept-animator.html';
const problems = [];
const browser = await launch();
const { ctx, page, errors } = await openTool(browser, file);
const r = await page.evaluate(() => {
  const pr = CA.PRESETS.find((x) => x.id === 'five-step');
  // compared in the reference light theme, the look the measurements come from
  const d = CA.toData({ type: pr.type, p: { ...pr.p, ...CA.THEMES.reference.p }, nodes: pr.nodes }, 'm');
  const sc = d.scenes.wide;
  const P = ConceptPlayer.plan(sc, d.motion);
  const xs = sc.links.flatMap((l) => [...l.d.matchAll(/(-?[\d.]+) (-?[\d.]+)/g)].map((m) => +m[1]));
  return { w: sc.w, h: sc.h, cards: sc.nodes.map((n) => [n.x, n.y, n.x + n.w, n.y + n.h]), ys: sc.links.map((l) => l.d), xs, step2: P.steps[1].dur };
});
if (Math.abs(r.w - REF.size[0]) > TOL || Math.abs(r.h - REF.size[1]) > TOL) problems.push(`drawing is ${r.w} by ${r.h}, the reference is ${REF.size.join(' by ')}`);
REF.cards.forEach((c, i) => {
  const m = r.cards[i];
  if (!m) { problems.push(`card ${i + 1} is missing`); return; }
  const worst = Math.max(...c.map((v, k) => Math.abs(v - m[k])));
  if (worst > TOL) problems.push(`card ${i + 1} is off by ${worst.toFixed(1)} px: ours ${m.map((v) => v.toFixed(1)).join(', ')}, reference ${c.join(', ')}`);
});
for (const s of REF.splits) if (!r.xs.some((x) => Math.abs(x - s) <= TOL)) problems.push(`no line turns near x ${s}`);
if (!r.ys.some((d) => d.includes(` ${REF.centre}.00`))) problems.push(`no line runs along the centre line at y ${REF.centre}`);
if (Math.abs(r.step2 - REF.step2) > 40) problems.push(`step 2 lasts ${Math.round(r.step2)} ms, the reference ${REF.step2} ms`);
if (errors.length) problems.push('script errors: ' + errors.slice(0, 3).join(' | '));
await ctx.close(); await browser.close();
fail(problems, 'measure');
console.log(`8 cards within ${TOL} px, drawing ${r.w} by ${r.h}, step 2 ${Math.round(r.step2)} ms`);
console.log('measure passed');
