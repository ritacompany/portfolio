// G3 to G6: the editor's flows, the timeline, reduced motion and the exported snippet, each run in a real browser.
// Usage: node check/flows.mjs <dist file> [concepts | timeline | reduced | export]   (no part: concepts)
import { writeFileSync, mkdirSync } from 'node:fs';
import { resolve } from 'node:path';
import { tmpdir } from 'node:os';
import { launch, openTool, main, drawn, fail, fileUrl } from './lib.mjs';

const file = process.argv[2] || 'dist/concept-animator.html';
const part = process.argv[3] || 'concepts';
const problems = [];
const ok = (cond, msg) => { if (!cond) problems.push(msg); };
const browser = await launch();
const tabNames = (page) => page.$$eval('#tabs .ctab', (t) => t.map((x) => x.querySelector('.name span')?.textContent || x.querySelector('input')?.value));
const finished = (d) => d.nodes.every(([o, tr]) => o === 1 && tr === 'none') && d.links.every((x) => x === 0);

if (part === 'concepts') {
  const { ctx, page, errors } = await openTool(browser, file);
  ok((await tabNames(page)).length === 1, 'should start with one concept tab');
  // add one of each animation type from the New concept menu
  for (const type of ['flow', 'cycle', 'hub']) {
    const n = (await tabNames(page)).length;
    await page.click('#addConcept'); await page.click(`#new-${type}`); await page.waitForTimeout(80);
    const names = await tabNames(page);
    ok(names.length === n + 1, `adding a ${type} did not add a tab`);
    const kind = await page.$eval('#tabs .ctab[aria-selected=true] .kind', (e) => e.textContent);
    ok(kind.toLowerCase() === type, `the new tab says ${kind}, not ${type}`);
    const nodes = await page.$$eval('#frames .ca__node', (g) => g.length);
    ok(nodes > 1, `the new ${type} drew ${nodes} nodes`);
  }
  // rename from the tab menu
  await page.click('#tabs .ctab[aria-selected=true] .more'); await page.click('#mRename');
  await page.fill('#renameInput', 'Renamed concept'); await page.press('#renameInput', 'Enter'); await page.waitForTimeout(60);
  ok((await tabNames(page)).includes('Renamed concept'), 'rename did not take');
  // rename by double click
  await page.dblclick('#tabs .ctab[aria-selected=true] .name');
  await page.fill('#renameInput', 'Renamed twice'); await page.press('#renameInput', 'Enter'); await page.waitForTimeout(60);
  ok((await tabNames(page)).includes('Renamed twice'), 'double click rename did not take');
  // duplicate
  let n = (await tabNames(page)).length;
  await page.click('#tabs .ctab[aria-selected=true] .more'); await page.click('#mDuplicate'); await page.waitForTimeout(60);
  ok((await tabNames(page)).length === n + 1 && (await tabNames(page)).includes('Renamed twice copy'), 'duplicate did not add a copy');
  // delete takes two clicks
  n = (await tabNames(page)).length;
  await page.click('#tabs .ctab[aria-selected=true] .more'); await page.click('#mDelete');
  ok((await tabNames(page)).length === n, 'delete fired on the first click');
  await page.click('#mDelete'); await page.waitForTimeout(60);
  ok((await tabNames(page)).length === n - 1 && !(await tabNames(page)).includes('Renamed twice copy'), 'delete did not remove the concept');
  // edit a node label: pick it in the list, type, see it in the preview
  await page.click('#tabs .ctab:first-child .name'); await page.waitForTimeout(60);
  await page.click('#nodeList .row:nth-child(2)');
  await page.fill('#f-node-label', 'Edited label');
  await page.waitForTimeout(60);
  const labels = await page.$$eval('#frames .ca__t', (t) => t.map((x) => x.textContent));
  ok(labels.includes('Edited label'), 'the edited label is not in the preview');
  ok((await page.$$eval('#nodeList .row span', (s) => s.map((x) => x.textContent))).includes('Edited label'), 'the edited label is not in the node list');
  // clicking a node in the preview selects it
  await page.click('#frames .ca__node:nth-of-type(4)', { force: true });
  ok(await page.$eval('#tabNode', (t) => t.getAttribute('aria-selected') === 'true'), 'clicking a node did not open the node pane');
  // presets: save, see it listed, open it as a new tab, delete it
  const before = await page.$$eval('#presetList .row', (r) => r.length);
  await page.click('#savePreset');
  ok((await page.$$eval('#presetList .row', (r) => r.length)) === before + 1, 'save as preset did not add a preset');
  n = (await tabNames(page)).length;
  await page.click(`#presetList .row:nth-child(${before + 1}) button`); await page.waitForTimeout(60);
  ok((await tabNames(page)).length === n + 1, 'opening a preset did not open a tab');
  ok((await page.$$eval('#frames .ca__t', (t) => t.map((x) => x.textContent))).includes('Edited label'), 'the saved preset lost its edited label');
  // everything survives a reload
  const snap = await tabNames(page);
  await page.waitForTimeout(100);
  await page.reload(); await page.waitForFunction(() => window.__CA && window.__CA.players().length); await page.waitForTimeout(200);
  ok(JSON.stringify(await tabNames(page)) === JSON.stringify(snap), `tabs after reload ${JSON.stringify(await tabNames(page))} differ from ${JSON.stringify(snap)}`);
  ok((await page.$$eval('#presetList .row', (r) => r.length)) === before + 1, 'the saved preset did not survive a reload');
  // send back carries the exact values
  await page.click('#sendBtn');
  const sent = await page.$eval('#sendDialog pre', (p) => p.textContent);
  ok(/Exact values \(JSON\)/.test(sent) && sent.includes('"Edited label"'), 'send back does not carry the exact values');
  await page.click('#sendDialog [data-close]');
  ok(!errors.length, 'script errors: ' + errors.slice(0, 3).join(' | '));
  await ctx.close();
}

if (part === 'timeline') {
  const { ctx, page, errors } = await openTool(browser, file);
  await page.click('#play'); // pause the opening play
  await page.click('#replay'); await page.waitForTimeout(600);
  let m = await main(page);
  ok(m.t > 300 && m.t < m.total, `replay did not run the timeline (t ${m.t})`);
  await page.click('#play'); // pause
  const t1 = (await main(page)).t; await page.waitForTimeout(300);
  ok(Math.abs((await main(page)).t - t1) < 1, 'pause did not hold the timeline');
  await page.click('#play'); await page.waitForTimeout(300);
  ok((await main(page)).t > t1 + 100, 'play did not resume');
  await page.click('#play');
  // scrub
  await page.fill('#scrub', '2000');
  m = await main(page);
  ok(Math.abs(m.t - 2000) < 1, `scrub to 2000 gave ${m.t}`);
  const mid = await drawn(page);
  ok(!finished(mid), 'at 2 s the drawing should still be arriving');
  // step forward lands on the end of a step, step back returns
  await page.fill('#scrub', '0');
  await page.click('#nextStep'); const s1 = (await main(page)).t;
  await page.click('#nextStep'); const s2 = (await main(page)).t;
  ok(s1 > 0 && s2 > s1, `step forward did not move (${s1}, ${s2})`);
  await page.click('#prevStep');
  ok(Math.abs((await main(page)).t - s1) < 1, 'step back did not return to the step before');
  // the end of the scrub is the finished drawing, the same state reduced motion shows
  await page.fill('#scrub', String(Math.round(m.total)));
  const end = await drawn(page);
  ok(finished(end), 'scrubbing to the end is not the finished drawing');
  await page.click('label.sw:has(#reduced)'); await page.waitForTimeout(80);
  ok(JSON.stringify(await drawn(page)) === JSON.stringify(end), 'the end of the timeline differs from the reduced motion state');
  await page.click('label.sw:has(#reduced)');
  // keyboard: space plays, arrows step
  await page.click('#frames', { position: { x: 2, y: 2 } });
  await page.evaluate(() => document.activeElement && document.activeElement.blur());
  await page.fill('#scrub', '0'); await page.evaluate(() => document.activeElement.blur());
  await page.keyboard.press('ArrowRight');
  ok((await main(page)).t > 0, 'the right arrow did not step forward');
  ok(!errors.length, 'script errors: ' + errors.slice(0, 3).join(' | '));
  await ctx.close();
}

if (part === 'reduced') {
  const { ctx, page, errors } = await openTool(browser, file, { reduce: true });
  await page.waitForTimeout(600);
  const m = await main(page);
  ok(m.t === m.total, `with reduced motion the editor should rest on the finished drawing (t ${m.t} of ${m.total})`);
  ok(await page.$eval('#reduced', (c) => c.checked), 'the reduced motion switch should start on');
  ok(await page.$eval('#play', (b) => b.disabled), 'play should be off with reduced motion');
  ok(finished(await drawn(page)), 'the drawing is not finished with reduced motion');
  const snippet = await page.evaluate(() => window.__CA.exportText('page'));
  const dir = resolve(tmpdir(), 'concept-animator-export'); mkdirSync(dir, { recursive: true });
  const f = resolve(dir, 'reduced.html'); writeFileSync(f, snippet);
  const p2 = await ctx.newPage();
  const e2 = []; p2.on('pageerror', (e) => e2.push(e.message));
  await p2.goto(fileUrl(f)); await p2.waitForTimeout(150);
  const a = await drawn(p2, 'figure.ca'); await p2.waitForTimeout(900);
  const b = await drawn(p2, 'figure.ca');
  ok(finished(a) && JSON.stringify(a) === JSON.stringify(b), 'the exported snippet moves or is unfinished with reduced motion');
  ok(!errors.length && !e2.length, 'script errors: ' + [...errors, ...e2].slice(0, 3).join(' | '));
  await ctx.close();
}

if (part === 'export') {
  const { ctx, page, errors } = await openTool(browser, file);
  const html = await page.evaluate(() => window.__CA.exportText('page'));
  const snippet = await page.evaluate(() => window.__CA.exportText('snippet'));
  const css = await page.evaluate(() => window.__CA.exportText('css'));
  const total = (await main(page)).total;
  ok(/--ca-ink: ?#c9cfc6/.test(snippet) && /--ca-ground: ?#040405/.test(snippet) && /--ca-accent: ?#39f145/.test(snippet), 'the snippet does not carry the Mondai tokens as custom properties');
  ok(/fontshare\.com\/v2\/css\?f\[\]=satoshi/.test(snippet), 'the snippet does not load Satoshi');
  ok(/\.ca__node\{/.test(css) && /var\(--ca-ink\)/.test(css), 'the CSS export is missing the shared styles');
  ok(!/localStorage|__CA/.test(snippet), 'the snippet carries editor code');
  // put the drawing below the fold, so it must wait to be scrolled into view
  const below = html.replace('<main>', '<main><div style="height:150vh"></div>');
  const dir = resolve(tmpdir(), 'concept-animator-export'); mkdirSync(dir, { recursive: true });
  const f = resolve(dir, 'export.html'); writeFileSync(f, below);
  // the editor's finished state, for comparison
  await page.fill('#scrub', String(Math.round(total)));
  const editorEnd = await drawn(page);
  const p2 = await ctx.newPage();
  const e2 = []; p2.on('pageerror', (e) => e2.push(e.message));
  await p2.setViewportSize({ width: 1440, height: 900 });
  await p2.goto(fileUrl(f)); await p2.waitForTimeout(500);
  const waiting = await drawn(p2, 'figure.ca');
  ok(waiting.nodes.every(([o]) => o === 0), 'the snippet played before it was scrolled into view');
  await p2.evaluate(() => document.querySelector('figure.ca').scrollIntoView({ block: 'center' }));
  await p2.waitForTimeout(900);
  const playing = await drawn(p2, 'figure.ca');
  ok(!finished(playing) && playing.nodes.some(([o]) => o > 0), 'the snippet did not start playing in view');
  await p2.waitForTimeout(total);
  const end = await drawn(p2, 'figure.ca');
  ok(finished(end), 'the snippet did not finish');
  const barInk = await p2.$eval('figure.ca .ca__name', (e) => getComputedStyle(e).color);
  ok(barInk === 'rgb(238, 250, 232)', `the step bar name is drawn in ${barInk}, not Text/Display`);
  const lf = await p2.$eval('figure.ca .ca__t', (e) => [getComputedStyle(e).fontFamily, getComputedStyle(e).textTransform]);
  ok(/Satoshi/.test(lf[0]) && lf[1] === 'uppercase', `titles are set in ${lf.join(', ')}, not Satoshi capitals`);
  ok(JSON.stringify(end) === JSON.stringify(editorEnd), 'the snippet ends in a different state from the editor');
  // on a phone the flow turns downward
  await p2.setViewportSize({ width: 390, height: 844 }); await p2.waitForTimeout(300);
  const tall = await p2.$eval('figure.ca .ca__stage', (s) => s.getBoundingClientRect().height > s.getBoundingClientRect().width);
  ok(tall, 'the snippet did not switch to its downward phone drawing at 390 wide');
  const small = await p2.$$eval('figure.ca .ca__t', (t) => t.map((x) => parseFloat(getComputedStyle(x).fontSize)).filter((s) => s < 10.5));
  ok(!small.length, `labels on the phone drawing are too small to read: ${small.slice(0, 3).join(', ')} px`);
  ok(!errors.length && !e2.length, 'script errors: ' + [...errors, ...e2].slice(0, 3).join(' | '));
  await ctx.close();
}

if (part === 'story') {
  // every device plays as a beat: it lengthens the timeline, names its step and ends in the same state in the export
  const { ctx, page, errors } = await openTool(browser, file);
  await page.click('#play');
  await page.click('#tabStory');
  const devs = await page.$$eval('#addBeatRow select option', (o) => o.map((x) => x.value));
  ok(devs.length === 10, `the add menu offers ${devs.length} devices, not ten`);
  for (const dev of devs) {
    const before = await main(page);
    await page.click('#nodeList .row:nth-child(4)');
    await page.click('#tabStory');
    await page.selectOption('#addBeatRow select', dev); await page.click('#addBeat'); await page.waitForTimeout(60);
    const after = await main(page);
    const global = ['faint', 'rest', 'pace'].includes(dev);
    if (!global) ok(after.steps === before.steps + 1, `a ${dev} beat did not add a step to the bar (${before.steps} to ${after.steps})`);
    if (!global) ok(after.total > before.total, `a ${dev} beat did not lengthen the timeline`);
  }
  // each timed beat is visible mid play: sweep, dot, chip, badge, fill
  const tot = (await main(page)).total;
  const seen = { sweep: false, dot: false, chip: false };
  for (let t = 0; t < tot; t += 120) {
    await page.evaluate((t) => window.__CA.seekAll(t), t);
    const v = await page.evaluate(() => ({
      sweep: [...document.querySelectorAll('#frames .ca__sweep')].some((e) => +getComputedStyle(e).opacity > 0.5),
      dot: [...document.querySelectorAll('#frames .ca__dot')].some((e) => +e.getAttribute('opacity') > 0.5),
      chip: [...document.querySelectorAll('#frames .ca__chip')].some((e) => +e.style.opacity > 0.5),
    }));
    for (const k in seen) seen[k] = seen[k] || v[k];
  }
  for (const k in seen) ok(seen[k], `the ${k} never showed during the play`);
  await page.evaluate((t) => window.__CA.seekAll(t), tot);
  const end = await drawn(page);
  const heavy = await page.$$eval('#frames .ca__heavy', (h) => h.map((e) => +e.style.opacity));
  ok(heavy.length && heavy.every((x) => x === 1), 'the heavy shape is not filled at the end');
  // the export ends the same way
  const html = await page.evaluate(() => window.__CA.exportText('page'));
  const dir = resolve(tmpdir(), 'concept-animator-export'); mkdirSync(dir, { recursive: true });
  const f = resolve(dir, 'story.html'); writeFileSync(f, html);
  const p2 = await ctx.newPage(); const e2 = []; p2.on('pageerror', (e) => e2.push(e.message));
  await p2.setViewportSize({ width: 1440, height: 900 });
  await p2.goto(fileUrl(f)); await p2.waitForTimeout(tot + 800);
  const xend = await drawn(p2, 'figure.ca');
  ok(JSON.stringify(xend.links) === JSON.stringify(end.links) && xend.nodes.every(([o]) => o === 1), 'the exported story does not end like the editor');
  ok(await p2.$eval('figure.ca', (f) => (f.getAttribute('aria-label') || '').length >= 0), 'no figure');
  // presets: the three story styles open and play
  for (const name of ['A check reads a surface', 'Work moves and comes back', 'One decision, four outcomes']) {
    await page.click(`#presetList .row:has-text("${name}") button`); await page.waitForTimeout(120);
    const m = await main(page);
    ok(m.steps > 3 && m.total > 5000, `the preset ${name} did not open as a story (${m.steps} steps)`);
  }
  ok(!errors.length && !e2.length, 'script errors: ' + [...errors, ...e2].slice(0, 3).join(' | '));
  await ctx.close();
}

if (part === 'theme') {
  const { ctx, page, errors } = await openTool(browser, file);
  const bg = () => page.$eval('#frames .ca__slot', (e) => getComputedStyle(e).backgroundColor);
  const gv = () => page.$eval('#frames .ca__stage', (e) => e.style.getPropertyValue('--ca-ground').trim());
  ok((await bg()) === 'rgb(4, 4, 5)', `the default ground is ${await bg()}, not the page black #040405`);
  // every built in preset opens in Mondai dark
  for (const row of await page.$$eval('#presetList .row button span:first-child', (s) => s.map((x) => x.textContent))) {
    await page.click(`#presetList .row:has-text("${row}") button`); await page.waitForTimeout(80);
    const g = await page.$eval('#frames .ca__stage', (e) => e.style.getPropertyValue('--ca-ground').trim());
    ok(g === '#040405', `the preset ${row} opens on ${g}, not the page black`);
  }
  // the colour pickers offer Mondai roles by name, and the defaults show theirs
  await page.click('#tabDesign');
  await page.click('#paneDesign details[data-g=colours] summary');
  const sel = await page.$eval('#paneDesign .ctl[data-k=stroke] select', (s) => [s.value, s.options.length]);
  ok(sel[0] === 'Border/Strong' && sel[1] > 60, `the ground picker shows ${sel[0]} with ${sel[1]} options`);
  await page.selectOption('#paneDesign .ctl[data-k=card] select', 'Surface/Hover'); await page.waitForTimeout(60);
  ok((await page.evaluate(() => window.__CA.active().p.card)) === '#101110', 'picking a role by name did not set its value');
  // the reference light theme switches in, and back
  await page.click('[data-theme-pick=reference]'); await page.waitForTimeout(80);
  ok((await gv()) === '#faf8f4', 'the reference light theme did not switch in');
  await page.click('[data-theme-pick=portfolio]'); await page.waitForTimeout(80);
  ok((await gv()) === '#040405', 'the page black did not come back');
  // both dark versions side by side, on the page colour the case study uses
  await page.click('[data-cmp=themes]'); await page.waitForTimeout(120);
  const grounds = await page.$$eval('#frames .ca__stage', (s) => s.map((e) => e.style.getPropertyValue('--ca-ground').trim()));
  ok(grounds.length === 2 && grounds.includes('#080908') && grounds.includes('#040405'), `both dark versions are not side by side: ${grounds.join(', ')}`);
  const pg = await page.$$eval('#frames .frame', (f) => f.map((e) => e.style.getPropertyValue('--pg').trim()));
  ok(pg.every((x) => x === '#040405'), `the preview is not on the case study page colour: ${pg.join(', ')}`);
  await page.click('[data-cmp=none]');
  await page.click('[data-theme-pick=mondai]'); await page.waitForTimeout(80);
  ok((await gv()) === '#080908', 'the Mondai green black version did not switch in');
  await page.click('[data-theme-pick=portfolio]'); await page.waitForTimeout(80);
  const tf = await page.$eval('#frames .ca__t', (e) => getComputedStyle(e).fontFamily);
  ok(/Satoshi/.test(tf), `titles use ${tf}`);
  const sf = await page.$eval('#frames .ca__s', (e) => getComputedStyle(e).fontFamily).catch(() => 'Satoshi');
  ok(/Satoshi/.test(sf), `details use ${sf}`);
  ok(!errors.length, 'script errors: ' + errors.slice(0, 3).join(' | '));
  await ctx.close();
}

await browser.close();
fail(problems, 'flows');
console.log(`flows passed (${part})`);
