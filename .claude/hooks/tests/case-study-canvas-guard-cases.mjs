#!/usr/bin/env node
// Cases for case-study-canvas-guard.mjs. Prints CASES_OK when every case gets the expected verdict.
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';

const here = path.dirname(new URL(import.meta.url).pathname);
const guard = path.join(here, '..', 'case-study-canvas-guard.mjs');
const project = path.resolve(here, '..', '..', '..');

const art = (eyebrowStyle, eyebrow, headline, width = 800) => `<!doctype html><html lang="en"><head><meta charset="utf-8"><title>x</title><script src="./support.js"></script></head><body><x-dc><helmet><style>body{margin:0}</style></helmet>
<div style="width: 1440px; height: 900px; background: #000000">
<h2 style="margin: 0; ${eyebrowStyle}">${eyebrow}</h2>
<p style="margin: 0; font-size: 40px; line-height: 46px; width: ${width}px">${headline}</p>
<p style="margin: 0; font-size: 16px">The page is built from a small set of plain containers the AI fills.</p>
</div></x-dc><script type="text/x-dc" data-dc-script data-props='{}'>class Component extends DCLogic { renderVals(){ return {}; } }</script></body></html>`;
const OK_HEAD = 'Every Action Item is a piece of work the AI writes for one user, and when I designed its page the AI was still being built.';
const EYE = 'font-size: 20px; color: #90909d';

function canvas(title, boards, files) {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'csg-'));
  fs.mkdirSync(path.join(dir, 'project'));
  const b = {}; for (const [f, t] of boards) b[f] = { x: 0, y: 0, w: 1440, h: 900, title: t };
  fs.writeFileSync(path.join(dir, 'project', 'canvas.json'), JSON.stringify({ v: 3, title, boards: b, order: boards.map(x => x[0]) }));
  for (const [f, html] of Object.entries(files)) fs.writeFileSync(path.join(dir, 'project', f), html);
  return dir;
}
function transcript(withSkill) {
  const hum = { type: 'assistant', message: { content: [{ type: 'tool_use', name: 'Skill', input: { skill: 'humanizer' } }] } };
  if (withSkill === 'read') { const f = path.join(fs.mkdtempSync(path.join(os.tmpdir(), 'csgt-')), 't.jsonl'); fs.writeFileSync(f, [{ type: 'user', message: { content: 'go' } }, { type: 'assistant', message: { content: [{ type: 'tool_use', name: 'Read', input: { file_path: '/repo/.claude/skills/case-study-canvas/SKILL.md' } }] } }, hum].map(r => JSON.stringify(r)).join('\n')); return f; }
  const f = path.join(fs.mkdtempSync(path.join(os.tmpdir(), 'csgt-')), 't.jsonl');
  const rows = [{ type: 'user', message: { content: 'start the next block' } }];
  if (withSkill) rows.push({ type: 'assistant', message: { content: [{ type: 'tool_use', name: 'Skill', input: { skill: 'case-study-canvas' } }] } }, hum);
  fs.writeFileSync(f, rows.map(r => JSON.stringify(r)).join('\n'));
  return f;
}
function run(dir, file, withSkill) {
  const input = { tool_name: 'Artifact', tool_input: { url: 'https://claude.ai/artifact/x', root: dir, file_path: path.join(dir, 'project', file) }, transcript_path: transcript(withSkill), cwd: project };
  const r = spawnSync('node', [guard], { input: JSON.stringify(input), encoding: 'utf8', env: { ...process.env, CLAUDE_PROJECT_DIR: project } });
  return { code: r.status, err: r.stderr };
}

const good = canvas('CS3 design system case study', [['Main.dc.html', 'Master'], ['sys-a.dc.html', 'The system · A'], ['sys-b.dc.html', 'The system · B'], ['sys-c.dc.html', 'The system · C']],
  { 'Main.dc.html': art(EYE, 'The system', OK_HEAD), 'sys-a.dc.html': art(EYE, 'The system', OK_HEAD) });
// The 1 Dec canvas in miniature: blocks laid out at once, capital eyebrows, no Master.
const bad = canvas('CS3 design system case study', [['Main.dc.html', 'Hero'], ['grid.dc.html', 'The grid'], ['colour.dc.html', 'Colour']],
  { 'grid.dc.html': art('font-size: 14px; letter-spacing: 0.06em; text-transform: uppercase', 'The grid', 'Page margins land on the edge of a column, so a layout lines up at every margin the product uses.') });
const long = canvas('CS3 design system case study', [['Main.dc.html', 'Master'], ['sys-a.dc.html', 'The system · A']],
  { 'sys-a.dc.html': art(EYE, 'The system', OK_HEAD + ' ' + OK_HEAD + ' It keeps going for a fourth and a fifth line here.') });
const two = canvas('CS3 design system case study', [['Main.dc.html', 'Master'], ['a.dc.html', 'The system · A'], ['b.dc.html', 'How it works · A']],
  { 'a.dc.html': art(EYE, 'The system', OK_HEAD) });
const other = canvas('Mentor hero, ten layouts', [['Main.dc.html', 'Hero'], ['b.dc.html', 'Layout 2']], { 'b.dc.html': art('text-transform: uppercase', 'LAYOUT', 'x') });

const LBL = '<p style="margin: 0; font-size: 14px; letter-spacing: 0.06em; text-transform: uppercase">Buttons and chips</p>';
const withLabel = canvas('CS3 design system case study', [['Main.dc.html', 'Master'], ['l-a.dc.html', 'The system · A']], { 'l-a.dc.html': art(EYE, 'Where it started', OK_HEAD).replace('</div></x-dc>', LBL + '</div></x-dc>') });
const capsEyebrow = canvas('CS3 design system case study', [['Main.dc.html', 'Master'], ['e-a.dc.html', 'The system · A']], { 'e-a.dc.html': art(EYE + '; text-transform: uppercase', 'Where it started', OK_HEAD) });
const stroke = canvas('CS3 design system case study', [['Main.dc.html', 'Master'], ['s-a.dc.html', 'The system · A']], { 's-a.dc.html': art(EYE, 'Where it started', OK_HEAD).replace('</div></x-dc>', '<div style="border-top: 1px solid #2c2c33"><p style="margin: 0">x</p></div></div></x-dc>') });
const cases = [
  ['caps on a 14px label (his Label/14 C)', run(withLabel, 'l-a.dc.html', true), 0],
  ['caps on a 20px eyebrow', run(capsEyebrow, 'e-a.dc.html', true), 2],
  ['solid hairline stroke on a version', run(stroke, 's-a.dc.html', true), 2],
  ['good: master plus one block, skill loaded', run(good, 'sys-a.dc.html', true), 0],
  ['bad 1 Dec canvas', run(bad, 'grid.dc.html', true), 2],
  ['good canvas but skill not loaded', run(good, 'sys-a.dc.html', false), 2],
  ['good canvas, skill file read instead of loaded', run(good, 'sys-a.dc.html', 'read'), 0],
  ['headline over three lines', run(long, 'sys-a.dc.html', true), 2],
  ['versions of two blocks', run(two, 'a.dc.html', true), 2],
  ['not a case study canvas', run(other, 'b.dc.html', false), 0],
];
let ok = true;
for (const [name, r, want] of cases) {
  const pass = r.code === want;
  if (!pass) ok = false;
  console.log(`${pass ? 'ok  ' : 'FAIL'} ${name}: exit ${r.code}, want ${want}${r.err ? '\n     ' + r.err.trim().split('\n').join('\n     ') : ''}`);
}
console.log(ok ? 'CASES_OK' : 'CASES_FAILED');
process.exit(ok ? 0 : 1);
