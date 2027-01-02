// Cases for the hooks changed so a first attempt complies (19 Dec): unlazy-every-turn.mjs, the usage check in
// usage-checkpoint.mjs and the agent and process doc rules in cs2-cost-guard.mjs. Each rule keeps a planted
// violation that is still caught, and the compliant case passes without a block.
// Run: node .claude/hooks/tests/first-time-cases.mjs   Prints FIRST_TIME_CASES_PASS when every case holds.
import fs from 'node:fs'; import os from 'node:os'; import path from 'node:path'; import { spawnSync } from 'node:child_process';
const hooks = path.join(path.dirname(new URL(import.meta.url).pathname), '..');
const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'ft-'));
const user = t => ({ type: 'user', message: { content: t } });
let n = 0;
const tool = (name, input = {}) => ({ type: 'assistant', message: { content: [{ type: 'tool_use', name, input, id: 't' + (n++) }] } });
const result = () => ({ type: 'user', message: { content: [{ type: 'tool_result', tool_use_id: 'x', content: 'ok' }] } });
const compact = { type: 'system', subtype: 'compact_boundary' };
const transcript = rows => { const f = path.join(dir, Math.random().toString(36).slice(2) + '.jsonl'); fs.writeFileSync(f, rows.map(r => JSON.stringify(r)).join('\n')); return f; };
const run = (file, args, input, env = {}) => spawnSync('node', [path.join(hooks, file), ...args], { input: JSON.stringify(input), encoding: 'utf8', env: { ...process.env, CLAUDE_PROJECT_DIR: dir, ...env } });

let bad = 0;
const check = (name, ok, detail = '') => { console.log((ok ? 'ok   ' : 'FAIL ') + name + (ok || !detail ? '' : '  ' + detail)); if (!ok) bad++; };

// unlazy-every-turn.mjs
const stop = (rows, extra = {}) => run('unlazy-every-turn.mjs', [], { transcript_path: transcript(rows), session_id: 's' + Math.random(), ...extra });
const blocked = r => /"decision":"block"/.test(r.stdout);
const smallFix = [user('fix the typo in the hero'), tool('Read', { file_path: 'site/index.html' }), result(), tool('Edit', { file_path: 'site/index.html' }), result(), tool('Bash', { command: 'node test.mjs' }), result(), tool('Bash', { command: 'git commit -am fix && git push' }), result()];
check('unlazy: a small fix (one file, a test, a push) ends without a block', !blocked(stop(smallFix)));
check('unlazy: a turn that only ran shell commands ends without a block', !blocked(stop([user('what branch is this?'), tool('Bash', { command: 'git status' }), result()])));
check('unlazy: a quick question ends without a block', !blocked(stop([user('what is CS2?')])));
const threeFiles = [user('build the page'), ...['a.html', 'b.css', 'c.js'].flatMap(f => [tool('Write', { file_path: 'site/' + f }), result()])];
const r3 = stop(threeFiles);
check('unlazy: planted, three files written without unlazy is blocked', blocked(r3) && /3 files changed/.test(r3.stdout), r3.stdout);
check('unlazy: planted, an agent started without unlazy is blocked', blocked(stop([user('research it'), tool('Agent', { model: 'sonnet', prompt: 'x' }), result()])));
check('unlazy: planted, a process file changed without unlazy is blocked', blocked(stop([user('tweak the rule'), tool('Edit', { file_path: '.claude/portfolio-rules.md' }), result()])));
check('unlazy: planted, twenty tool calls without unlazy is blocked', blocked(stop([user('audit the site'), ...Array.from({ length: 20 }, () => [tool('Grep', { pattern: 'x' }), result()]).flat()])));
check('unlazy: planted, his message asking for unlazy is blocked until it loads', blocked(stop([user('do it properly /unlazy'), tool('Bash', { command: 'ls' }), result()])));
check('unlazy: substantial work with unlazy loaded ends without a block', !blocked(stop([threeFiles[0], tool('Skill', { skill: 'unlazy' }), result(), ...threeFiles.slice(1)])));
check('unlazy: compaction after loading needs it again', blocked(stop([user('start'), tool('Skill', { skill: 'unlazy' }), compact, ...threeFiles])));
check('unlazy: never blocks twice in a row', !blocked(stop(threeFiles, { stop_hook_active: true })));
check('unlazy: a sub-agent hand-back does not start a new turn', blocked(stop([...threeFiles, user('[SYSTEM NOTIFICATION - NOT USER INPUT] agent done')])));
const blockLen = stop(threeFiles).stdout.length;
check('unlazy: the block message stays short (under 300 characters)', blockLen < 300, String(blockLen));
// post mode: tells once, the moment the turn becomes substantial
const sid = 'post-' + Math.random();
const tr = transcript(threeFiles);
const p1 = run('unlazy-every-turn.mjs', ['post'], { transcript_path: tr, session_id: sid });
const p2 = run('unlazy-every-turn.mjs', ['post'], { transcript_path: tr, session_id: sid });
check('unlazy post: the turn turning substantial says so before the stop', /additionalContext/.test(p1.stdout) && /Load the unlazy skill/.test(p1.stdout), p1.stdout);
check('unlazy post: says it once per turn', p2.stdout === '');
check('unlazy post: a small fix hears nothing', run('unlazy-every-turn.mjs', ['post'], { transcript_path: transcript(smallFix), session_id: 'post2' }).stdout === '');
check('unlazy post: never blocks', !blocked(p1));

// usage-checkpoint.mjs prompt mode
const fresh = () => { const d = path.join(dir, '.claude/state'); fs.rmSync(d, { recursive: true, force: true }); };
const prompts = (env, k = 5) => { fresh(); let all = ''; for (let i = 0; i < k; i++) all += run('usage-checkpoint.mjs', ['prompt'], { session_id: 'u' }, env).stdout; return all; };
check('usage: in a cloud session with no usage tool, the ask is skipped', prompts({ CLAUDE_CODE_REMOTE: 'true', USAGE_TOOL_AVAILABLE: '' }) === '');
check('usage: where the usage tool exists, it still asks for numbers', /Usage check: no fresh usage numbers/.test(prompts({ CLAUDE_CODE_REMOTE: '', USAGE_TOOL_AVAILABLE: '' }, 1)));
fresh(); spawnSync('node', [path.join(hooks, 'usage-checkpoint.mjs'), 'record', '80', '40'], { encoding: 'utf8', env: { ...process.env, CLAUDE_PROJECT_DIR: dir } });
const hot = run('usage-checkpoint.mjs', ['prompt'], { session_id: 'u' }, { CLAUDE_CODE_REMOTE: 'true', USAGE_TOOL_AVAILABLE: '' }).stdout;
check('usage: planted, high usage in a cloud session still forces the checkpoint', /USAGE CHECKPOINT/.test(hot), hot);

// cs2-cost-guard.mjs
const agent = (rows, model) => run('cs2-cost-guard.mjs', ['pre'], { transcript_path: transcript(rows), tool_name: 'Agent', tool_input: { model, prompt: 'x' }, tool_use_id: 'new' });
const denied = r => /"deny"/.test(r.stdout);
check('cost guard: planted, an agent with no model is still refused', denied(agent([user('look into it')], undefined)));
check('cost guard: an agent on sonnet goes through', !denied(agent([user('look into it')], 'sonnet')));
const agentK = (model, prompt, description) => run('cs2-cost-guard.mjs', ['pre'], { transcript_path: transcript([user('look into it')]), tool_name: 'Agent', tool_input: { model, prompt, description }, tool_use_id: 'new' });
check('cost guard: planted, a mechanical agent on Opus is still refused', denied(agentK('opus', 'Kind: mechanical\nExtract the quotes.')));
check('cost guard: planted, an unmarked agent on Opus is still refused', denied(agentK('opus', 'Extract the quotes.')));
check('cost guard: planted, a judgment line does not excuse a missing model', denied(agentK(undefined, 'Kind: judgment\nReview the draft.')));
check('cost guard: planted, the word judgment inside a sentence does not count', denied(agentK('opus', 'Use your judgment on the quotes.')));
check('cost guard: a judgment agent on the main model goes through', !denied(agentK('opus', 'Kind: judgment\nCritique the outline.')));
check('cost guard: a building agent marked in its description goes through', !denied(agentK('opus', 'Build the page.', 'Kind: building')));
check('cost guard: a critique agent goes through', !denied(agentK('opus', 'Kind: critique\nReview it.')));
// The Kind label is checked against the brief (21 Dec), with real briefs from this repo's history.
const FX = JSON.parse(fs.readFileSync(path.join(hooks, 'tests/fixtures/agent-briefs.json'), 'utf8'));
const logFile = path.join(dir, '.claude/logs/agent-models.jsonl');
const reasonOf = r => { try { return JSON.parse(r.stdout).hookSpecificOutput.permissionDecisionReason; } catch { return ''; } };
const shots = agentK('opus', 'Kind: judgment\n' + FX.screenshot_descriptions.text, 'Describe visuals');
check('label check: planted, the visual library screenshot describe brief labelled judgment is refused as mechanical', denied(shots) && /Labelled Kind: judgment, but the brief asks for mechanical work/.test(reasonOf(shots)), reasonOf(shots));
const claims = agentK('opus', 'Kind: critique\n' + FX.claim_check.text);
check('label check: planted, the claim check brief labelled critique is refused', denied(claims) && /mechanical work/.test(reasonOf(claims)), reasonOf(claims));
check('label check: the independent scorer brief labelled critique passes', !denied(agentK('opus', 'Kind: critique\n' + FX.independent_scorer.text)));
check('label check: the CS2 calendar build brief labelled building passes', !denied(agentK('opus', 'Kind: building\n' + FX.calendar_build.text)));
const mixed = agentK('opus', 'Kind: judgment\n' + FX.independent_scorer.text + '\n\n' + FX.claim_check.text);
check('label check: planted, a mixed brief is refused with the split message', denied(mixed) && /Split the mechanical part into a Sonnet agent/.test(reasonOf(mixed)), reasonOf(mixed));
check('label check: a refusal is one line', !/\n/.test(reasonOf(mixed)) && reasonOf(mixed).length < 300);
check('label check: planted, a judgment label on a brief naming no such work is refused', denied(agentK('opus', 'Kind: judgment\nHave a look at the folder.')));
check('label check: the same mechanical brief on Sonnet goes through', !denied(agentK('sonnet', 'Kind: judgment\n' + FX.screenshot_descriptions.text)));
// 21 Dec live test: honest verbs with an object count; the description never carries judgment.
check('label check: an honest build brief that says make passes', !denied(agentK('opus', 'Kind: building\nMake the story tab for the concept editor with a slider per beat.', 'Story tab')));
check('label check: planted, make sure is not a request for work', denied(agentK('opus', 'Kind: building\nMake sure the folder is tidy.', 'Tidy')));
const gamed = agentK('opus', 'Kind: building\nThe story tab for the concept editor, one slider per beat.', 'Story tab build');
check('label check: planted, a judgment word in the description does not carry the brief', denied(gamed) && /names no building/.test(reasonOf(gamed)), reasonOf(gamed));
check('label check: planted, a mechanical word in the description still catches a mislabel', denied(agentK('opus', 'Kind: critique\nReview the hero copy.', 'Screenshot each page')));
// 2 Jan: his fresh tester step runs on the main model and takes screenshots to judge; the guard passes it.
check('label check: the harness fresh tester prompt on the main model passes, with no Kind line', !denied(agentK('opus', FX.fresh_tester.text, 'Fresh tester')));
check('label check: planted, the fresh tester prompt with no model is still refused', denied(agentK(undefined, FX.fresh_tester.text, 'Fresh tester')));
check('label check: planted, the fresh tester line buried inside another brief does not excuse it', denied(agentK('opus', 'Kind: judgment\nScreenshot each page.\n' + FX.fresh_tester.text.split('\n')[0])));
const logRows = fs.existsSync(logFile) ? fs.readFileSync(logFile, 'utf8').trim().split('\n').map(l => JSON.parse(l)) : [];
const shotRow = logRows.find(r => (r.mechanical || []).includes('describe every visual') && r.outcome === 'refuse');
check('label check: every main model call is logged with time, model, Kind line, words matched and outcome', shotRow && shotRow.at && shotRow.model === 'opus' && shotRow.kind === 'Kind: judgment');
check('label check: the public log holds no description, brief text or session id', logRows.length && logRows.every(r => !('description' in r) && !('session' in r) && !('prompt' in r)) && !fs.readFileSync(logFile, 'utf8').includes('Describe visuals'));
check('label check: Sonnet calls are not logged', !logRows.some(r => r.model === 'sonnet'));
check('label check: passes are logged too', logRows.some(r => r.outcome === 'pass' && r.judgment.length));
check('cost guard: planted, a fourth agent in a turn is still refused', denied(agent([user('go'), tool('Agent', { model: 'sonnet' }), tool('Agent', { model: 'sonnet' }), tool('Agent', { model: 'sonnet' })], 'sonnet')));
const psid = 'pr-' + Math.random();
const ptr = transcript([user('hello')]);
const pr1 = run('cs2-cost-guard.mjs', ['prompt'], { transcript_path: ptr, session_id: psid });
const pr2 = run('cs2-cost-guard.mjs', ['prompt'], { transcript_path: ptr, session_id: psid });
check('cost guard prompt: the agent rules reach the model before any Agent call', /additionalContext/.test(pr1.stdout) && /model: \\"sonnet\\"|\\"sonnet\\"/.test(pr1.stdout) && /Kind: building/.test(pr1.stdout), pr1.stdout);
check('cost guard prompt: once per session', !/additionalContext/.test(pr2.stdout));
const rsid = 'rd-' + Math.random();
const read = (file, rows = [user('change the loop')], s = rsid) => run('cs2-cost-guard.mjs', ['read'], { transcript_path: transcript(rows), session_id: s, tool_name: 'Read', tool_input: { file_path: path.join(dir, file) } });
const rd1 = read('reference/cs2/WORKING_LOOP.md');
check('cost guard read: reading a process doc says fix-the-process comes first', /fix-the-process/.test(rd1.stdout) && /additionalContext/.test(rd1.stdout), rd1.stdout);
check('cost guard read: once per file', read('reference/cs2/WORKING_LOOP.md').stdout === '');
check('cost guard read: other files hear nothing', read('site/index.html').stdout === '');
check('cost guard read: nothing when the skill is loaded', read('CLAUDE.md', [user('x'), tool('Skill', { skill: 'fix-the-process' })], 'rd2').stdout === '');
const edit = rows => run('cs2-cost-guard.mjs', ['pre'], { transcript_path: transcript(rows), tool_name: 'Edit', tool_input: { file_path: path.join(dir, 'reference/cs2/WORKING_LOOP.md') } });
check('cost guard: planted, a process doc edit without fix-the-process is still refused', denied(edit([user('change the loop')])));
check('cost guard: the same edit with the skill loaded goes through', !denied(edit([user('change the loop'), tool('Skill', { skill: 'fix-the-process' })])));

fs.rmSync(dir, { recursive: true, force: true });
console.log(bad ? `${bad} FAILED\nFIRST_TIME_CASES_FAIL` : 'FIRST_TIME_CASES_PASS');
