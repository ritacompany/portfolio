#!/usr/bin/env node
// Cases for case-study-canvas-guard.mjs. Prints CASES_OK when every case gets the expected verdict.
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';

const here = path.dirname(new URL(import.meta.url).pathname);
const guard = path.join(here, '..', 'case-study-canvas-guard.mjs');
const repo = path.resolve(here, '..', '..', '..');
// A small project with one brief in it. `how` plants the ways a brief can fail.
function projectWith(how = 'pass') {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'csgp-')), v = path.join(dir, 'reference/test-cs/versions');
  fs.mkdirSync(v, { recursive: true }); fs.mkdirSync(path.join(dir, 'reference/test-cs/asks/source'), { recursive: true });
  for (const x of ['reference/cs2', 'site']) fs.symlinkSync(path.join(repo, x), path.join(dir, x));
  if (how !== 'nolog') fs.writeFileSync(path.join(dir, 'reference/test-cs/asks/source/brief.md'), '> this one should say what the system is before the parts');
  const quote = { chatbrief: 'start the next block', fakebrief: 'make it sing for everyone who reads it' }[how] || 'say what the system is before the parts';
  if (how !== 'nobrief') fs.writeFileSync(path.join(v, 'the-system.md'), `# The system\n\n## Brief: ${how === 'otherbrief' ? 'The hero' : 'The system'}\n- What he wants: "${quote}"\n- A stranger can say: ${how === 'thinbrief' ? '' : 'what the system is, why it exists and what he did'}\n- Already turned down: a list of parts with no reason\n- Read for the sound: the Action Hub on the framework page\n\n## Points\n`);
  return dir;
}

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
  if (withSkill === 'read') { const f = path.join(fs.mkdtempSync(path.join(os.tmpdir(), 'csgt-')), 't.jsonl'); fs.writeFileSync(f, JSON.stringify({ type: 'assistant', message: { content: [{ type: 'tool_use', name: 'Read', input: { file_path: '/repo/.claude/skills/case-study-canvas/SKILL.md' } }] } })); return f; }
  const f = path.join(fs.mkdtempSync(path.join(os.tmpdir(), 'csgt-')), 't.jsonl');
  const rows = [{ type: 'user', message: { content: 'start the next block' } }];
  if (withSkill) rows.push({ type: 'assistant', message: { content: [{ type: 'tool_use', name: 'Skill', input: { skill: 'case-study-canvas' } }] } });
  fs.writeFileSync(f, rows.map(r => JSON.stringify(r)).join('\n'));
  return f;
}
function run(dir, file, withSkill, how, tool) {
  const project = projectWith(how);
  const input = { tool_name: 'Artifact', tool_input: { url: 'https://claude.ai/artifact/x', root: dir, file_path: path.join(dir, 'project', file) }, transcript_path: transcript(withSkill), cwd: project };
  if (tool) { input.tool_name = 'mcp__claude-artifacts__' + tool; input.tool_input = { slug: 'x', files: [{ as: 'project/' + file, path: path.join(dir, 'project', file) }] }; }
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

const cases = [
  ['good: master plus one block, skill loaded', run(good, 'sys-a.dc.html', true), 0],
  ['bad 1 Dec canvas', run(bad, 'grid.dc.html', true), 2],
  ['good canvas but skill not loaded', run(good, 'sys-a.dc.html', false), 2],
  ['good canvas, skill file read instead of loaded', run(good, 'sys-a.dc.html', 'read'), 0],
  ['headline over three lines', run(long, 'sys-a.dc.html', true), 2],
  ['versions of two blocks', run(two, 'a.dc.html', true), 2],
  ['brief: none written', run(good, 'sys-a.dc.html', true, 'nobrief'), 2],
  ['brief: written for another block', run(good, 'sys-a.dc.html', true, 'otherbrief'), 2],
  ['brief: a line left empty', run(good, 'sys-a.dc.html', true, 'thinbrief'), 2],
  ['brief: quotes something he never said', run(good, 'sys-a.dc.html', true, 'fakebrief'), 2],
  ['brief: quotes what he typed in this chat', run(good, 'sys-a.dc.html', true, 'chatbrief'), 0],
  ['brief: no word record in the repo, a quote is enough', run(good, 'sys-a.dc.html', true, 'nolog'), 0],
  ['publish_files: no brief is refused too', run(good, 'sys-a.dc.html', true, 'nobrief', 'publish_files'), 2],
  ['publish_files: a version with its brief goes through', run(good, 'sys-a.dc.html', true, 'pass', 'publish_files'), 0],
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
