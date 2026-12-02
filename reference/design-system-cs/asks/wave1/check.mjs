// Gates for wave 1 of the CS3 plan (asks/PLAN.md). node check.mjs <runloop|core|framing|judge|models>
import fs from 'node:fs'; import path from 'node:path';
const d = path.dirname(new URL(import.meta.url).pathname);
const r = f => { try { return fs.readFileSync(path.join(d, f), 'utf8'); } catch { return null; } };
const fail = m => { console.log('FAIL ' + m); process.exit(1); };
const need = (t, hs, f) => hs.forEach(h => { if (!t.includes(h)) fail(`${f} missing "${h}"`); });
const noDash = (t, f) => { if (/[—–]|\s--\s/.test(t)) fail(`${f} has a dash`); };
const w = process.argv[2];
if (w === 'models') { const t = r('MODELS.md'); if (!t) fail('no MODELS.md'); need(t, ['## What Fable is good at', '## Where it goes in this plan', '## Prompting notes'], 'MODELS.md'); noDash(t,'MODELS.md'); console.log('MODELS_OK'); }
else if (w === 'runloop') { const t = r('RUN-LOOP.md'); if (!t) fail('no RUN-LOOP.md'); need(t, ['## The loop', '## His checkpoints', '## Checks before each checkpoint', '## What stops the rewrite loop', '## Keeping every element in view', '## Harness: reused and adapted', '## Asks covered'], 'RUN-LOOP.md'); for (const a of ['A5','A6','A10','A11','A13','A16']) if (!t.includes(a)) fail('RUN-LOOP.md does not cover ' + a); noDash(t,'RUN-LOOP.md'); console.log('RUNLOOP_OK'); }
else if (w === 'core') { const t = r('CORE-2.md'); if (!t) fail('no CORE-2.md');
  need(t, ['## The core idea', '## Where the case study is going', '## The problems it answers', '## Asks covered'], 'CORE-2.md');
  if (/^##+ .*(decided|rejected|how his thinking|timeline)/im.test(t)) fail('CORE-2.md has a decided, rejected or timeline section');
  if (/session_0|mondaihistory|HIS-NOTES|realign\/CONTEXT\.md:\d|QUOTES/.test(t)) fail('CORE-2.md cites his chats or notes as support');
  if ((t.match(/[“"][^"”\n]{12,}[”"]/g) || []).length > 0) fail('CORE-2.md quotes someone');
  for (const a of ['A7','A8','A14']) if (!t.includes(a)) fail('CORE-2.md does not cover ' + a); noDash(t,'CORE-2.md'); console.log('CORE_OK'); }
else if (w === 'framing') { const t = r('FRAMING.md'); if (!t) fail('no FRAMING.md');
  need(t, ['## Presenting reasoning built with AI', '## Problems through the page', '## Showing judgment without narrating process', '## Examples', '## Asks covered'], 'FRAMING.md');
  if (/session_0|mondaihistory|HIS-NOTES/.test(t)) fail('FRAMING.md mines his notes');
  for (const a of ['A9','A14','A15']) if (!t.includes(a)) fail('FRAMING.md does not cover ' + a); noDash(t,'FRAMING.md'); console.log('FRAMING_OK'); }
else if (w === 'judge') { const t = r('JUDGE-1.md'); if (!t) fail('no JUDGE-1.md'); for (let i = 1; i <= 18; i++) if (!new RegExp(`\\bA${i}\\b`).test(t)) fail('JUDGE-1.md skips A' + i); need(t, ['## Verdict'], 'JUDGE-1.md'); noDash(t,'JUDGE-1.md'); console.log('JUDGE_OK'); }
else fail('unknown');
