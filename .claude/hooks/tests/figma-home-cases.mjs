// Cases for figma-home.mjs. Each runs in a throwaway project copy with its own state, pipes tool calls
// to the hook and checks allow (exit 0) or block (exit 2). Prints FIGMA_HOME_OK n/n only when all pass.
import { spawnSync } from 'node:child_process';
import { mkdtempSync, writeFileSync, mkdirSync, copyFileSync, readFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';

const here = resolve(new URL('.', import.meta.url).pathname);
const hook = resolve(here, '../figma-home.mjs');
const mapFile = resolve(here, '../../figma-home.json');
const MVP = '5RO0m4bYYrTvbiaOgaU3tI', PD = 'IarvWaqjIwrZ2afQmMxKm6', OTHER = 'AbCdEfGhIjKlMnOpQrStUv';
const S = 'mcp__36e2e966-70e3-4617-80ef-11cc0afdcdab';

function project() {
  const dir = mkdtempSync(join(tmpdir(), 'figma-home-'));
  mkdirSync(join(dir, '.claude'), { recursive: true });
  copyFileSync(mapFile, join(dir, '.claude/figma-home.json'));
  return dir;
}
function run(dir, mode, payload, said = []) {
  const t = join(dir, 'transcript.jsonl');
  writeFileSync(t, said.map(s => JSON.stringify({ type: 'user', message: { role: 'user', content: s } })).join('\n') + '\n');
  const r = spawnSync('node', [hook, mode], { input: JSON.stringify({ session_id: 's1', transcript_path: t, cwd: dir, ...payload }), env: { ...process.env, CLAUDE_PROJECT_DIR: dir }, encoding: 'utf8' });
  return r;
}
const whoami = (dir, handle) => run(dir, 'post', { tool_name: `${S}__whoami`, tool_response: [{ type: 'text', text: JSON.stringify({ whoami: { handle, plans: [] } }) }] });
const call = (dir, fileKey, said, tool = 'get_metadata') => run(dir, 'pre', { tool_name: `${S}__${tool}`, tool_input: { fileKey } }, said);

const results = [];
const check = (name, got, want) => results.push([name, got === want, got, want]);

// No account known yet.
{ const d = project();
  check('no whoami: Desktop 1 call blocked', call(d, MVP, ['the new work section']).status, 2);
  check('no whoami: create_session blocked', call(d, PD, ['x'], 'create_session').status, 2);
  check('no fileKey (whoami itself) open', run(d, 'pre', { tool_name: `${S}__whoami`, tool_input: {} }).status, 0);
  check('non Figma tool open', run(d, 'pre', { tool_name: 'Bash', tool_input: { command: 'ls' } }).status, 0);
}
// This account: Rita Dev.
{ const d = project();
  const w = whoami(d, 'Rita Dev');
  check('whoami post names Desktop 1 home', /Desktop 1 \(MVP\).*5RO0m4bYYrTvbiaOgaU3tI.*CS 5658:1061/.test(w.stdout) ? 'yes' : w.stdout, 'yes');
  check('Rita Dev: home file open', call(d, MVP, ['the new work section in Desktop 1 MVP, CS page']).status, 0);
  check('Rita Dev: create_session on home open', call(d, MVP, ['the new work section'], 'create_session').status, 0);
  const b = call(d, PD, ['the new work section in Desktop 1 MVP, CS page']);
  check('Rita Dev: Portfolio Design blocked', b.status, 2);
  check('Rita Dev: block names the home file', /5RO0m4bYYrTvbiaOgaU3tI/.test(b.stderr) ? 'yes' : b.stderr, 'yes');
  check('Rita Dev: Portfolio Design blocked when only a system note names it', call(d, PD, ['<system-reminder>file IarvWaqjIwrZ2afQmMxKm6</system-reminder> do the hero']).status, 2);
  check('Rita Dev: Portfolio Design open when he pastes its link', call(d, PD, [`https://www.figma.com/design/${PD}/Portfolio-Design?node-id=1-2`]).status, 0);
  check('Rita Dev: Portfolio Design open when he names it', call(d, PD, ['grab the hero from Portfolio Design']).status, 0);
  check('Rita Dev: an unrelated file open', call(d, OTHER, ['look at this']).status, 0);
  check('other connector in the same session still needs whoami', run(d, 'pre', { tool_name: 'mcp__figma-mondai__get_metadata', tool_input: { fileKey: MVP } }).status, 2);
}
// The other account: any other handle.
{ const d = project();
  whoami(d, 'Chadwick Personal');
  check('other account: Portfolio Design open', call(d, PD, ['the hero section']).status, 0);
  check('other account: Desktop 1 blocked when not named', call(d, MVP, ['the hero section']).status, 2);
  check('other account: Desktop 1 open when he names it', call(d, MVP, ['the new work section in Desktop 1 MVP']).status, 0);
}
// A session on the other account editing the map adds its own row; this account's answer holds.
{ const d = project();
  const m = JSON.parse(readFileSync(join(d, '.claude/figma-home.json'), 'utf8'));
  m.accounts['Chadwick Personal'] = { ...m.anyOtherAccount };
  writeFileSync(join(d, '.claude/figma-home.json'), JSON.stringify(m));
  whoami(d, 'Rita Dev');
  check('after the other account adds its row: Rita Dev still sent away from Portfolio Design', call(d, PD, ['the hero']).status, 2);
}
// The real map still sends this account to Desktop 1.
{ const m = JSON.parse(readFileSync(mapFile, 'utf8'));
  check('map: Rita Dev home is Desktop 1 CS', `${m.accounts['Rita Dev'].file} ${m.accounts['Rita Dev'].page}`, `${MVP} 5658:1061`);
  check('map: other accounts home is Portfolio Design', m.anyOtherAccount.file, PD);
}

let ok = 0;
for (const [n, pass, got, want] of results) { if (pass) ok++; else console.log(`FAIL ${n}: got ${got}, want ${want}`); }
console.log(ok === results.length ? `FIGMA_HOME_OK ${ok}/${results.length}` : `FIGMA_HOME_FAIL ${ok}/${results.length}`);
process.exit(ok === results.length ? 0 : 1);
