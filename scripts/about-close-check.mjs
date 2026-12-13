#!/usr/bin/env node
// Checks docs/about-source/closing-paragraph.md for the gates in
// docs/about-source/GATES-closing-paragraph.md. Prints a success marker only
// after every assertion for the named check passes; exits 1 otherwise.
import { readFileSync } from 'node:fs';

const ROOT = new URL('..', import.meta.url);
const doc = readFileSync(new URL('docs/about-source/closing-paragraph.md', ROOT), 'utf8');
const lines = doc.split('\n');
const line = (tag) => {
  const hit = lines.find((l) => l.startsWith(`${tag}: `));
  if (!hit) fail(`missing ${tag} line`);
  return hit.slice(tag.length + 2).trim();
};
const fail = (msg) => { console.log(`FAIL: ${msg}`); process.exit(1); };
const words = (s) => s.split(/\s+/).filter(Boolean).length;

const P1 = line('P1');
const P2 = line('P2');
const FIXED = line('FIXED');
const options = ['A', 'B', 'C'].map((id) => ({ id, text: line(id) }));

const PASTED_FIXED = "However, design work moves fast and not every problem is solved before the next one appears. I'm the guy that keeps that all together.";

const dash = /[—–]|\s--\s|\s-\s/;
const oxford = /\b[\w']+(?: [\w']+){0,3}, [\w']+(?: [\w']+){0,3}, (?:and|or) /i;
const REJECTED = [
  'refusal to make one thing better', 'willingness to kill my own good ideas',
  'no real attachment to my own ideas', 'always thinks he', 'plain word over the clever one',
  "i didn't think of that", 'only half explain', 'the number does not move',
  'the shape underneath it', 'a condition nobody wrote down', 'complicated things feel obvious',
];
const rejectedHit = (s) => REJECTED.find((p) => s.toLowerCase().includes(p));

const check = process.argv[2];
if (check === 'fixed') {
  if (FIXED !== PASTED_FIXED) fail('FIXED line differs from his pasted text');
  // B is labelled in the doc as the one that shortens his first sentence; it must still keep his guy line verbatim.
  const KEEPS_BOTH = ['A', 'C'];
  for (const o of options) {
    if (KEEPS_BOTH.includes(o.id) && !o.text.startsWith(PASTED_FIXED + ' ')) fail(`option ${o.id} does not open with his two sentences`);
    if (!o.text.includes(line('GUY'))) fail(`option ${o.id} lacks his guy line`);
  }
  if (!line('B').startsWith('However, design work moves fast')) fail('option B no longer opens from his first sentence');
  console.log('FIXED OK');
} else if (check === 'length') {
  const limit = Math.max(words(P1), words(P2));
  for (const o of options) {
    const n = words(o.text);
    console.log(`option ${o.id}: ${n} words, limit ${limit} (P1 ${words(P1)}, P2 ${words(P2)})`);
    if (n > limit) fail(`option ${o.id} is ${n} words, over ${limit}`);
  }
  console.log('LENGTH OK');
} else if (check === 'punctuation') {
  if (!dash.test('a — b') || !oxford.test('red, white, and blue ')) fail('detector missed a planted bad line');
  for (const o of options) {
    if (dash.test(o.text)) fail(`option ${o.id} has a dash`);
    if (oxford.test(o.text)) fail(`option ${o.id} has an Oxford comma`);
  }
  console.log('PUNCTUATION OK');
} else if (check === 'rejected') {
  if (!rejectedHit('It shows the shape underneath it.')) fail('detector missed a planted rejected phrase');
  for (const o of options) { const hit = rejectedHit(o.text); if (hit) fail(`option ${o.id} uses rejected copy: ${hit}`); }
  console.log('REJECTED OK');
} else if (check === 'superpowers') {
  const hasPattern = (t) => /\bpattern/i.test(t);
  const hasNeedle = (t) => /\bneedle\b/i.test(t) && /\bquiet/i.test(t);
  // Control: round one's option A carried neither superpower, so both detectors must reject it.
  const roundOneA = 'I know how the pieces affect each other and see trouble coming.';
  if (hasPattern(roundOneA) || hasNeedle(roundOneA)) fail('detector accepted a line with neither superpower');
  for (const o of options) {
    if (!hasPattern(o.text)) fail(`option ${o.id} drops pattern recognition`);
    if (!hasNeedle(o.text)) fail(`option ${o.id} drops quietly moving the needle`);
  }
  console.log('SUPERPOWERS OK');
} else if (check === 'rulings') {
  const skill = readFileSync(new URL('.claude/skills/about-page/SKILL.md', ROOT), 'utf8');
  const partOne = skill.split('## PART TWO')[0];
  for (const quote of ['"It stays where it is."', 'No longer"', "the first two paragraphs are fine", 'you still need to know what\'s going on with all the different aspects', 'cut the super hours power for the initial launch', 'the proclivity for pattern recognition']) {
    if (!partOne.includes(quote)) fail(`part one lacks: ${quote}`);
  }
  console.log('RULINGS OK');
} else {
  fail('usage: about-close-check.mjs fixed|length|punctuation|rejected|superpowers|rulings');
}
