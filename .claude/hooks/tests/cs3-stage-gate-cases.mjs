// Cases for cs3-stage-gate.mjs: each payload with the exit code it must give against the repo as it stands.
import { spawnSync } from 'node:child_process';
const root = process.cwd(), hook = `${root}/.claude/hooks/cs3-stage-gate.mjs`;
const cases = [
  ['write a structure file', { tool_name: 'Write', tool_input: { file_path: `${root}/reference/design-system-cs/asks/wave2/structure-a.md` } }, 2],
  ['write a section version file', { tool_name: 'Edit', tool_input: { file_path: `${root}/reference/design-system-cs/versions/hero.md` } }, 2],
  ['publish a structure board', { tool_name: 'Artifact', tool_input: { url: 'https://claude.ai/artifact/11rgFSRLntxeGJRgSxspHL', files: { 'project/structure-a.dc.html': 'x' } } }, 2],
  ['workflow that rewrites structures', { tool_name: 'Workflow', tool_input: { script: "agent(`rewrite /home/user/portfolio/reference/design-system-cs/asks/wave2/structure-${k}.md`)" } }, 2],
  ['bash writing a structure', { tool_name: 'Bash', tool_input: { command: 'cp x reference/design-system-cs/asks/wave2/structure-b.md' } }, 2],
  ['bash rendering boards', { tool_name: 'Bash', tool_input: { command: 'cd reference/design-system-cs/asks && node loop/render.mjs a b c' } }, 2],
  ['write the outline itself', { tool_name: 'Write', tool_input: { file_path: `${root}/reference/design-system-cs/asks/wave3/OUTLINE-CONNECTED.md` } }, 0],
  ['publish master only', { tool_name: 'Artifact', tool_input: { url: 'https://claude.ai/artifact/11rgFSRLntxeGJRgSxspHL', files: { 'project/Main.dc.html': 'x', 'project/canvas.json': 'y' } } }, 0],
  ['read a structure file with bash', { tool_name: 'Bash', tool_input: { command: 'cat reference/design-system-cs/asks/wave2/structure-a.md' } }, 0],
  ['write elsewhere', { tool_name: 'Write', tool_input: { file_path: `${root}/reference/cs2/draft/x.md` } }, 0],
];
let bad = 0;
for (const [label, p, want] of cases) {
  const r = spawnSync('node', [hook], { input: JSON.stringify({ ...p, cwd: root }), encoding: 'utf8', env: { ...process.env, CLAUDE_PROJECT_DIR: root } });
  const ok = r.status === want; if (!ok) bad++;
  console.log(`${ok ? 'ok  ' : 'MISS'} ${label}: exit ${r.status}, want ${want}`);
}
console.log(bad ? `CASES FAIL ${bad}` : 'CASES OK');
