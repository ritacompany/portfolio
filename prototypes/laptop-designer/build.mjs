#!/usr/bin/env node
// Builds page/index.html, one file with everything in it. Usage: node build.mjs   (fetches esbuild with npx the first time)
import { execFileSync } from 'node:child_process';
import { readFileSync, writeFileSync, mkdirSync, rmSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
const here = dirname(fileURLToPath(import.meta.url)), site = join(here, '../../site'), three = join(site, 'vendor/three-0.170'), tmp = join(here, 'page/.app.js'); mkdirSync(join(here, 'page'), { recursive: true });
const args = [join(here, 'src/app.js'), '--bundle', '--format=iife', '--charset=utf8', '--legal-comments=inline', '--log-level=error', '--loader:.webp=dataurl', `--alias:three=${three}/three.module.min.js`, `--alias:three/addons=${three}/addons`, `--outfile=${tmp}`];
const bin = process.env.ESBUILD; bin ? execFileSync(bin, args, { stdio: 'inherit' }) : execFileSync('npx', ['--yes', 'esbuild@0.25.0', ...args], { stdio: 'inherit' });
const app = readFileSync(tmp, 'utf8').replace(/<\/script/g, '<\\/script'); rmSync(tmp);
const font = 'data:font/woff2;base64,' + readFileSync(join(site, 'assets/fonts/satoshi-500.woff2')).toString('base64'), mid = join(here, 'vendor/kit/.page.html'), out = join(here, 'page/index.html');
writeFileSync(mid, readFileSync(join(here, 'src/page.html'), 'utf8').replace('SATOSHI', () => font).replace('APP', () => app)); execFileSync('node', [join(here, 'vendor/kit/inline.mjs'), mid, out], { stdio: 'inherit' }); rmSync(mid);
