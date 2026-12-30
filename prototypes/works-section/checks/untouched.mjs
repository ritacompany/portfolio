// Nothing under site/, the laptop designer or the tools before this one changed since the three branches were brought together, and no private shapes are in the repo.
import { execSync } from 'node:child_process'; import { fileURLToPath } from 'node:url';
const cwd = fileURLToPath(new URL('../../..', import.meta.url)), sh = (c) => execSync(c, { cwd }).toString().trim(), start = 'd6682f0b5', mine = /^(prototypes\/works-section|docs\/motion\/card-text|docs\/motion\/works-laptop-screen|docs\/motion\/work-section\/picks|reports\/work-section-2026-12-30|fixes)\//;
const out = sh(`git diff --name-only ${start}; git ls-files -o --exclude-standard`).split('\n').filter((f) => f && !mine.test(f)), files = sh('git ls-files -co --exclude-standard prototypes/works-section').split('\n'), secret = files.filter((f) => /pack\.js|abstract|branding/.test(f));
if (out.length || secret.length) { console.log('changed:', out.join(' '), secret.join(' ')); process.exit(1); } console.log('untouched passed');
