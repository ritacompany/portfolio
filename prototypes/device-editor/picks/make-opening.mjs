#!/usr/bin/env node
// Writes look/opening.json: the laptop of the works section (`under`) with Chadwick's last state of Laptop look put on it (`s`).
// Usage: node picks/make-opening.mjs, after reading the two stores again into laptop-look.json and works-section.json
import { readFileSync, writeFileSync } from 'node:fs'; import { join } from 'node:path'; import { here, box, load } from '../works.mjs';
const b = box(), read = (f) => JSON.parse(readFileSync(join(here, 'picks', f), 'utf8')), out = join(here, 'look/opening.json');
try {
  const W = load(join(b.works, 'src/settings.js'), join(b.at, 'works.cjs')), under = W.toWork(W.clean(read('works-section.json'))).laptop;
  writeFileSync(out, JSON.stringify({ under }) + '\n'); const L = load(join(here, 'look/laptop-settings.js'), join(b.at, 'laptop.cjs')), s = L.fromLook(read('laptop-look.json'), under); writeFileSync(out, JSON.stringify({ under, s }) + '\n'); console.log('look/opening.json', Object.keys(s).length, 'settings');
} finally { b.done(); }
