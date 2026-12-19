// G2: every control on the panel and in the node pane is used at 1440 and 390 wide, for each animation type.
// Each use must change the concept's drawing data (the scene, motion or tokens the player and the export read),
// and no script error may fire. Controls hidden because they would do nothing are visited once their condition holds.
import { launch, openTool, fail } from './lib.mjs';

const file = process.argv[2] || 'dist/concept-animator.html';
const problems = [];
const browser = await launch();
let used = 0;

const sig = (page) => page.evaluate(() => {
  const c = window.__CA.active();
  const d = CA.toData(c, 'sig');
  return JSON.stringify(d) + JSON.stringify(c.nodes);
});

async function openGroups(page, pane) {
  for (const s of await page.$$(`${pane} details.group:not([open]) > summary`)) await s.click();
}
const keys = (page, pane) => page.$$eval(`${pane} .ctl[data-k]`, (rows) => rows.map((r) => r.dataset.k));

let where = '', drags = new Set(), n = 0;
async function useControl(page, pane, k, seen, width) {
  const row = `${pane} .ctl[data-k="${k}"]`;
  if (!(await page.$(row))) return;
  seen.add(k);
  const kind = await page.$eval(row, (r) => (r.querySelector('input[type=color]') ? 'color' : r.querySelector('select') ? 'select' : r.querySelector('.seg') ? 'seg' : r.querySelector('input[type=checkbox]') ? 'switch' : r.querySelector('textarea') ? 'area' : r.querySelector('.tx') ? 'text' : r.querySelector('input[type=range]') ? 'num' : 'other'));
  const check = async (what, how = 'set') => {
    used++;
    if (process.env.VERBOSE > 1) console.log('  ', k, kind, Date.now() % 100000);
    const before = await sig(page);
    await openGroups(page, pane);
    const shownBefore = new Set(await keys(page, pane));
    await what();
    await page.waitForTimeout(30);
    const after = await sig(page);
    if (before === after) problems.push(`${width}px ${where}: "${k}" (${kind}, ${how}) changed nothing in the drawing`);
    await more(page, pane, seen, width, shownBefore);
  };
  if (kind === 'num') {
    const [min, max, val] = await page.$eval(`${row} input[type=range]`, (r) => [+r.min, +r.max, +r.value]);
    const target = val === max ? min : max;
    await check(() => page.fill(`${row} input[type=range]`, String(target)), 'slider');
    const mid = Math.round(((min + max) / 2) * 100) / 100;
    if (mid !== target && (await page.$(row))) await check(() => page.fill(`${row} input[type=number]`, String(mid)), 'typed');
    // the label scrubs the value when dragged
    const lab = await page.$(`${row} .cl`);
    if (lab && !drags.has(pane + where) && (await lab.isVisible())) {
      drags.add(pane + where);
      const b = await lab.boundingBox();
      await check(async () => {
        await page.mouse.move(b.x + 6, b.y + b.height / 2); await page.mouse.down();
        await page.mouse.move(b.x + 46, b.y + b.height / 2, { steps: 4 }); await page.mouse.up();
      }, 'dragged label');
    }
  } else if (kind === 'seg') {
    const n = await page.$$eval(`${row} .seg button`, (b) => b.length);
    for (let i = 0; i < n; i++) {
      const pressed = await page.$eval(`${row} .seg button:nth-child(${i + 1})`, (b) => b.getAttribute('aria-pressed') === 'true');
      if (pressed) continue;
      if (!(await page.$(row))) break;
      await check(() => page.click(`${row} .seg button:nth-child(${i + 1})`));
    }
  } else if (kind === 'select') {
    const opts = await page.$$eval(`${row} select option`, (o) => o.map((x) => x.value));
    for (const v of opts) {
      if (!(await page.$(row))) break;
      const cur = await page.$eval(`${row} select`, (s) => s.value);
      if (cur === v) continue;
      await check(() => page.selectOption(`${row} select`, v));
      if (v === 'custom') {
        for (let i = 1; i <= 4; i++) await check(() => page.fill(`${row} .cust label:nth-child(${i}) input`, String([0.3, 0.9, 0.5, 0.95][i - 1])));
      }
    }
  } else if (kind === 'switch') {
    await check(() => page.click(`${row} label.sw`));
    if (await page.$(row)) await check(() => page.click(`${row} label.sw`));
  } else if (kind === 'color') {
    n++;
    await check(() => page.fill(`${row} input[type=text]`, '#' + (0x3a5f00 + n).toString(16)), 'hex');
    if (await page.$(row)) await check(() => page.fill(`${row} input[type=color]`, '#' + (0x7d3a00 + n).toString(16)), 'swatch');
    // and a Mondai role picked by name
    if (await page.$(row)) await check(() => page.selectOption(`${row} select`, ['Surface/Selected', 'Calendar/Mondai event', 'Border/Selected'][n % 3]), 'role');
  } else if (kind === 'text') {
    await check(() => page.fill(`${row} .tx`, 'Edited title ' + ++n));
  } else if (kind === 'area') {
    await check(() => page.fill(`${row} textarea`, 'An edited line of detail ' + ++n));
  } else problems.push(`${width}px: "${k}" is a control the check does not know how to use`);
}
// each top level control starts from the concept as it was made, so earlier extremes cannot mask it
const reset = (page) => page.evaluate(() => {
  const S = window.__CA.st.get();
  const concepts = S.concepts.map((c) => (c.id === S.active ? { ...c, p: JSON.parse(JSON.stringify(c.origin.p)), nodes: JSON.parse(JSON.stringify(c.origin.nodes)) } : c));
  window.__CA.st.set({ concepts }); window.__CA.render('all');
});
// controls that appear once a condition holds are used straight away, under that condition
async function more(page, pane, seen, width, shownBefore) {
  await openGroups(page, pane);
  for (const k of await keys(page, pane)) if (!seen.has(k) && !shownBefore.has(k)) await useControl(page, pane, k, seen, width);
}

for (const width of [1440, 390]) {
  const { ctx, page, errors } = await openTool(browser, file, { width, height: width < 600 ? 844 : 900 });
  page.setDefaultTimeout(4000);
  const t0 = Date.now();
  for (const type of ['flow', 'cycle', 'hub']) {
    if (type !== 'flow') { await page.click('#addConcept'); await page.click(`#new-${type}`); await page.waitForTimeout(100); }
    if (process.env.VERBOSE) console.log(width, type, ((Date.now() - t0) / 1000).toFixed(1) + ' s');
    where = type;
    for (const [tab, pane] of [['#tabDesign', '#paneDesign'], ['#tabMotion', '#paneMotion']]) {
      await page.click(tab);
      await openGroups(page, pane);
      const seen = new Set();
      for (const k of await keys(page, pane)) if (!seen.has(k)) { await reset(page); await openGroups(page, pane); await useControl(page, pane, k, seen, width); }
      if (seen.size < 5) problems.push(`${width}px ${type}: only ${seen.size} controls found on ${pane}`);
    }
    // story pane: add one beat of every device, then use every control each beat shows
    await page.click('#tabStory');
    for (;;) {
      const opts = await page.$$eval('#addBeatRow select option', (o) => o.map((x) => x.value));
      const have = await page.evaluate(() => (window.__CA.active().beats || []).map((b) => b.dev));
      const next = opts.find((v) => !have.includes(v));
      if (!next) break;
      const before = await sig(page);
      await page.selectOption('#addBeatRow select', next); await page.click('#addBeat'); await page.waitForTimeout(40);
      used++;
      if (before === (await sig(page))) problems.push(`${width}px ${type}: adding a ${next} beat changed nothing`);
    }
    {
      where = `${type} story`;
      const s3 = new Set();
      for (const k of await keys(page, '#paneStory')) if (!s3.has(k)) await useControl(page, '#paneStory', k, s3, width);
      const devs = await page.evaluate(() => (window.__CA.active().beats || []).map((b) => b.dev));
      if (new Set(devs).size !== 10) problems.push(`${width}px ${type}: ${new Set(devs).size} of the ten devices could be added`);
      for (const a of ['up', 'down', 'del']) {
        const before = await sig(page);
        // the second timed beat can move both ways
        const j = await page.evaluate(() => { const bs = window.__CA.active().beats; const t = bs.map((b, i) => [b, i]).filter(([b]) => !['faint', 'rest', 'pace'].includes(b.dev)); return t[1][1]; });
        await page.click(`#paneStory details[data-beat="${j}"] [data-b=${a}]`); await page.waitForTimeout(40);
        if (before === (await sig(page))) problems.push(`${width}px ${type}: beat button "${a}" changed nothing`);
        used++;
      }
    }
    // node pane: pick each kind of node from the list and use every field it shows
    await page.click('#tabNode');
    const count = await page.$$eval('#nodeList .row', (r) => r.length);
    const seen = new Set();
    for (const i of [0, 1, count - 1]) {
      await page.click(`#nodeList .row:nth-child(${i + 1})`);
      await page.waitForTimeout(50);
      where = `${type} node ${i + 1}`;
      const s2 = new Set();
      for (const k of await keys(page, '#paneNode')) if (!s2.has(k)) await useControl(page, '#paneNode', k, s2, width);
    }
    for (const a of ['up', 'down', 'dup', 'del']) {
      const before = await sig(page);
      await page.click(`#paneNode [data-a=${a}]`);
      await page.waitForTimeout(40);
      if (before === (await sig(page))) problems.push(`${width}px ${type}: node button "${a}" changed nothing`);
      used++;
    }
  }
  // view controls
  for (const w of ['mid', 'phone', 'wide']) { await page.click(`[data-w=${w}]`); used++; }
  for (const k of ['start', 'themes']) {
    await page.click(`[data-cmp=${k}]`); used++;
    if ((await page.$$('#frames .fwrap')).length !== 2) problems.push(`${width}px: compare ${k} did not show two drawings`);
  }
  await page.click('[data-cmp=none]'); used++;
  await page.click('label.sw:has(#reduced)'); used++;
  await page.click('label.sw:has(#reduced)'); used++;
  for (const id of ['#play', '#replay', '#prevStep', '#nextStep']) { await page.click(id); used++; }
  if (errors.length) problems.push(`${width}px: script errors: ${errors.slice(0, 3).join(' | ')}`);
  await ctx.close();
}
await browser.close();
fail(problems, 'click-all');
console.log(`${used} control uses checked`);
console.log('click-all passed');
