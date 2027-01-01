#!/usr/bin/env node
// Cases for case-study-canvas-guard.mjs. Prints CASES_OK when every case gets the expected verdict.
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';

const here = path.dirname(new URL(import.meta.url).pathname);
const guard = path.join(here, '..', 'case-study-canvas-guard.mjs');
const repo = path.resolve(here, '..', '..', '..');
// A small project with one reader run in it. `how` plants the ways a run can fail to cover what is being sent.
function projectWith(how = 'pass') {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'csgp-')), rc = path.join(dir, 'reference/test-cs/reader-check/r1');
  fs.mkdirSync(rc, { recursive: true }); fs.mkdirSync(path.join(dir, 'reference/test-cs/asks/source'), { recursive: true });
  fs.symlinkSync(path.join(repo, 'reference/cs2'), path.join(dir, 'reference/cs2')); fs.symlinkSync(path.join(repo, 'site'), path.join(dir, 'site'));
  fs.mkdirSync(path.join(dir, 'reference/test-cs/versions'), { recursive: true });
  fs.writeFileSync(path.join(dir, 'reference/test-cs/asks/source/brief.md'), '> this one should say what the system is before the parts');
  const quote = how === 'chatbrief' ? 'start the next block' : how === 'fakebrief' ? 'make it sing for everyone who reads it' : 'say what the system is before the parts', stranger = how === 'thinbrief' ? '' : 'what the system is, why it exists and what he did';
  if (how !== 'nobrief') fs.writeFileSync(path.join(dir, 'reference/test-cs/versions/the-system.md'), `# The system\n\n## Brief: ${how === 'otherbrief' ? 'The hero' : 'The system'}\n- What he wants: "${quote}"\n- A stranger can say: ${stranger}\n- Already turned down: a list of parts with no reason\n- Read for the sound: the Action Hub on the framework page\n\n## Points\n`);
  if (how === 'none') return dir;
  const L = ['The system', OK_HEAD, how === 'reworded' ? 'The page is built from containers the AI fills.' : BODY];
  fs.writeFileSync(path.join(rc, 'copy_num.txt'), L.map((x, i) => `V1.S${i + 1} ${x}`).join('\n'));
  const flag = ['flagged', 'kept', 'fakekept'].includes(how);
  for (const n of [1, 2, 3]) {
    if (how === 'tworuns' && n === 3) continue;
    fs.writeFileSync(path.join(rc, `run${n}.txt`), 'V1 Q1 yes | S2\n' + L.map((_, i) => (how === 'halfread' && i === 2 ? '' : [2, 3, 4, 5].map(q => `V1.S${i + 1} Q${q} ${flag && i === 2 && q === 5 ? 'yes | stops' : 'no'}`).join('\n'))).join('\n'));
    fs.writeFileSync(path.join(rc, `extra${n}.txt`), how === 'ai' ? 'V1.S3 | A | reads as AI' : 'NONE');
  }
  if (how === 'kept' || how === 'fakekept') fs.writeFileSync(path.join(rc, 'kept.txt'), 'V1.S3 | small set of plain containers');
  if (how === 'kept') fs.writeFileSync(path.join(dir, 'reference/test-cs/asks/source/m.md'), '> its a small set of plain containers right');
  return dir;
}

const BODY = 'The page is built from a small set of plain containers the AI fills.';
const art = (eyebrowStyle, eyebrow, headline, width = 800) => `<!doctype html><html lang="en"><head><meta charset="utf-8"><title>x</title><script src="./support.js"></script></head><body><x-dc><helmet><style>body{margin:0}</style></helmet>
<div style="width: 1440px; height: 900px; background: #000000">
<h2 style="margin: 0; ${eyebrowStyle}">${eyebrow}</h2>
<p style="margin: 0; font-size: 40px; line-height: 46px; width: ${width}px">${headline}</p>
<p style="margin: 0; font-size: 16px">${BODY}</p>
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
function run(dir, file, withSkill, how, tool) {
  const project = projectWith(how);
  const input = { tool_name: 'Artifact', tool_input: { url: 'https://claude.ai/artifact/x', root: dir, file_path: path.join(dir, 'project', file) }, transcript_path: transcript(withSkill), cwd: project };
  if (tool) { input.tool_name = 'mcp__claude-artifacts__' + tool; input.tool_input = tool === 'edit_version' ? { slug: 'b1fadeff-cc5d-411c-8ade-93b7bacb5342', path: 'project/' + file, edits: [] } : { slug: 'x', files: [{ as: 'project/' + file, path: path.join(dir, 'project', file) }] }; }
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
  ['reader check: never run', run(good, 'sys-a.dc.html', true, 'none'), 2],
  ['reader check: a line reworded after the run', run(good, 'sys-a.dc.html', true, 'reworded'), 2],
  ['reader check: only two runs', run(good, 'sys-a.dc.html', true, 'tworuns'), 2],
  ['reader check: a run that skipped a sentence', run(good, 'sys-a.dc.html', true, 'halfread'), 2],
  ['reader check: a standing flag', run(good, 'sys-a.dc.html', true, 'flagged'), 2],
  ['reader check: all three say it reads like AI', run(good, 'sys-a.dc.html', true, 'ai'), 2],
  ['reader check: flagged line is in his own words', run(good, 'sys-a.dc.html', true, 'kept'), 0],
  ['reader check: kept line with no such words on record', run(good, 'sys-a.dc.html', true, 'fakekept'), 2],
  ['publish_files: skipped reader check is refused too', run(good, 'sys-a.dc.html', true, 'none', 'publish_files'), 2],
  ['publish_files: a passing version goes through', run(good, 'sys-a.dc.html', true, 'pass', 'publish_files'), 0],
  ['edit_version: copy edited in place', run(good, 'sys-a.dc.html', true, 'pass', 'edit_version'), 2],
  ['brief: none written', run(good, 'sys-a.dc.html', true, 'nobrief'), 2],
  ['brief: written for another block', run(good, 'sys-a.dc.html', true, 'otherbrief'), 2],
  ['brief: a line left empty', run(good, 'sys-a.dc.html', true, 'thinbrief'), 2],
  ['brief: quotes something he never said', run(good, 'sys-a.dc.html', true, 'fakebrief'), 2],
  ['brief: quotes what he typed in this chat', run(good, 'sys-a.dc.html', true, 'chatbrief'), 0],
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
