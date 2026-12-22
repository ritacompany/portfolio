#!/usr/bin/env node
// Reruns the checks that existed before this pickup and fails if any result differs from the one recorded in EXISTING-CHECKS.md.
import fs from 'node:fs'; import path from 'node:path'; import os from 'node:os'; import { spawnSync } from 'node:child_process';
const h = path.dirname(new URL(import.meta.url).pathname), root = path.resolve(h, '../../..'), CS = 'reference/design-system-cs';
const run = (...a) => { const r = spawnSync('node', a, { cwd: root, encoding: 'utf8' }); return r.status === 0 && !/_FAIL|^FAIL/m.test(r.stdout) ? 'PASS' : 'FAIL'; };
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'cs3-')); const dec = s => s.replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#39;|&apos;/g, "'").replace(/&nbsp;/g, ' ');
const copy = f => { const t = dec(fs.readFileSync(path.join(h, 'live-canvas', f + '.dc.html'), 'utf8').replace(/<(script|helmet|style)[\s\S]*?<\/\1>/g, '').replace(/\s+/g, ' ').replace(/<[^>]+>/g, '\n')).split('\n').map(x => x.trim()).filter(Boolean).join('\n'); const p = path.join(tmp, f + '.txt'); fs.writeFileSync(p, t + '\n'); return run('reference/cs2/check-copy.mjs', p, '--fragments'); };
const got = { 'handoff transcripts': run(`${CS}/handoff-2026-12-19/check-handoff.mjs`, 'transcripts'), 'handoff brief': run(`${CS}/handoff-2026-12-19/check-handoff.mjs`, 'brief'), 'handoff approved': run(`${CS}/handoff-2026-12-19/check-handoff.mjs`, 'approved'), 'tactics already-built': run('docs/tactics/tactics.mjs', 'check', `${CS}/versions/tactics-already-built.md`), 'tactics the-system-i-designed': run('docs/tactics/tactics.mjs', 'check', `${CS}/versions/tactics-the-system-i-designed.md`), 'copy Main': copy('Main'), 'copy built-c': copy('built-c'), 'guard cases': run('.claude/hooks/tests/case-study-canvas-guard-cases.mjs') };
fs.rmSync(tmp, { recursive: true });
const rec = new Map([...fs.readFileSync(path.join(h, 'EXISTING-CHECKS.md'), 'utf8').matchAll(/^\| ([^|]+) \| (PASS|FAIL) \|/gm)].map(m => [m[1].trim(), m[2]]));
const bad = Object.entries(got).filter(([k, v]) => rec.get(k) !== v).map(([k, v]) => `${k}: ran ${v}, recorded ${rec.get(k) || 'nothing'}`);
console.log(bad.length ? 'EXISTING_FAIL\n' + bad.join('\n') : 'EXISTING_RECORDED ' + Object.entries(got).map(([k, v]) => `${k} ${v}`).join(', ')); process.exit(bad.length ? 1 : 0);
