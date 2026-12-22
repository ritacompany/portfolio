#!/usr/bin/env node
// Scores QUIZ-ANSWERS.json against QUIZ-KEY.json. Prints the numbers missed, never the right answers. Usage: score-quiz.mjs [answers]
import fs from 'node:fs'; import path from 'node:path';
const h = path.dirname(new URL(import.meta.url).pathname), J = f => JSON.parse(fs.readFileSync(f, 'utf8'));
const key = J(path.join(h, 'QUIZ-KEY.json')), ans = J(process.argv[2] || path.join(h, 'QUIZ-ANSWERS.json')), q = J(path.join(h, 'QUIZ.json'));
if (key.length !== 15 || q.length !== 15) { console.log('QUIZ_FAIL the quiz does not have 15 questions'); process.exit(1); }
const miss = key.filter(k => ans[k.n]?.answer !== k.answer || !/D\d+|\.md|live-canvas/.test(ans[k.n]?.from || '')).map(k => k.n);
console.log(miss.length ? `QUIZ_FAIL ${15 - miss.length}/15, missed ${miss.join(', ')}` : 'QUIZ_PASS 15/15'); process.exit(miss.length ? 1 : 0);
