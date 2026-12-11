#!/usr/bin/env node
// Gate probes for docs/tactics/GATES.md. Each mode prints one OK token or the reason it failed, and exits 1 on failure.
//   loop       the CS3 loop check selftest passes
//   enforce    the current CS3 outline fails for want of a walk, and the stage gate hook blocks page copy on it
//   untouched  OUTLINE.md and his notes are unchanged from the base branch; no new file has a dash
//   pushed     the branch is pushed and the summary exists
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const BASE = 'origin/claude/busy-hawking-pf14c4';
const run = (cmd, args, opts = {}) => spawnSync(cmd, args, { encoding: 'utf8', cwd: ROOT, ...opts });
const fail = (m) => { console.log('FAIL ' + m); process.exit(1); };
const mode = process.argv[2];

if (mode === 'loop') {
  const r = run('node', ['reference/design-system-cs/asks/loop/check.mjs', '--selftest']);
  if (r.status !== 0 || !/SELFTEST OK/.test(r.stdout)) fail(r.stdout.trim().split('\n').slice(-4).join(' | '));
  console.log('SELFTEST OK');
} else if (mode === 'enforce') {
  const o = 'reference/design-system-cs/asks/wave4/OUTLINE.md';
  const c = run('node', ['reference/design-system-cs/asks/loop/check.mjs', 'outline', o]);
  if (c.status === 0 || !/no tactics walk/.test(c.stdout)) fail(`the outline check did not fail for want of a walk: ${c.stdout.trim()}`);
  // The hook in a copy of the repo where the outline is marked approved: page copy must be blocked for want of the walk.
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'tactics-enforce-'));
  for (const d of ['reference/design-system-cs/asks', 'docs/tactics', 'docs/about-source', '.claude/hooks']) {
    fs.mkdirSync(path.join(tmp, path.dirname(d)), { recursive: true });
    fs.cpSync(path.join(ROOT, d), path.join(tmp, d), { recursive: true });
  }
  fs.appendFileSync(path.join(tmp, 'reference/design-system-cs/asks/APPROVED.md'), '\n## A9 Outline: wave4/OUTLINE.md (probe)\n\nProbe only.\n');
  const payload = JSON.stringify({ tool_name: 'Write', cwd: tmp, tool_input: { file_path: path.join(tmp, 'reference/design-system-cs/asks/wave4/PAGE.md'), content: 'x' } });
  const h = run('node', [path.join(tmp, '.claude/hooks/cs3-stage-gate.mjs')], { input: payload, env: { ...process.env, CLAUDE_PROJECT_DIR: tmp } });
  fs.rmSync(tmp, { recursive: true, force: true });
  if (h.status !== 2 || !/no tactics walk/.test(h.stderr)) fail(`the stage gate did not block on the missing walk (exit ${h.status}): ${h.stderr.trim().slice(0, 300)}`);
  console.log('outline check: ' + c.stdout.trim());
  console.log('stage gate: blocked, exit 2, names the missing walk');
  console.log('ENFORCED OK');
} else if (mode === 'untouched') {
  const d = run('git', ['diff', '--name-only', BASE, '--', 'reference/design-system-cs/asks/wave4/OUTLINE.md', 'reference/design-system-cs/asks/wave4/review/NOTES-r1.md']);
  if (d.status !== 0) fail(d.stderr.trim());
  if (d.stdout.trim()) fail(`changed: ${d.stdout.trim()}`);
  const files = run('git', ['diff', '--name-only', BASE, '--', 'docs/tactics', 'reference/design-system-cs/asks/wave4/tactics-dryrun']).stdout.trim().split('\n').filter(Boolean);
  const untracked = run('git', ['ls-files', '--others', '--exclude-standard', 'docs/tactics', 'reference/design-system-cs/asks/wave4/tactics-dryrun']).stdout.trim().split('\n').filter(Boolean);
  const DASH = /[–—]|(?:^|[^-])--(?:[^-]|$)/m;
  for (const f of new Set([...files, ...untracked])) {
    if (!/\.(md|html|txt)$/.test(f) || !fs.existsSync(path.join(ROOT, f))) continue;
    if (DASH.test(fs.readFileSync(path.join(ROOT, f), 'utf8').replace(/`[^`\n]*`/g, ''))) fail(`${f} has a dash`);
  }
  console.log('UNTOUCHED OK');
} else if (mode === 'pushed') {
  if (!fs.existsSync(path.join(ROOT, 'docs/tactics/SUMMARY.md'))) fail('docs/tactics/SUMMARY.md is missing');
  const br = run('git', ['rev-parse', '--abbrev-ref', 'HEAD']).stdout.trim();
  run('git', ['fetch', 'origin', br]);
  const local = run('git', ['rev-parse', 'HEAD']).stdout.trim(), remote = run('git', ['rev-parse', `origin/${br}`]).stdout.trim();
  if (local !== remote) fail(`HEAD ${local.slice(0, 7)} is not origin/${br} ${remote.slice(0, 7)}`);
  if (run('git', ['status', '--porcelain', 'docs/tactics', 'reference/design-system-cs']).stdout.trim()) fail('uncommitted changes in the owned paths');
  console.log('PUSHED OK');
} else fail('usage: node docs/tactics/gates.mjs loop | enforce | untouched | pushed');
