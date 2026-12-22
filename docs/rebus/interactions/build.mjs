// node build.mjs <harness starter dir> <out.html>
// Pulls the five boards straight from the canvas files, so the layouts are never redrawn here.
import {readFileSync,writeFileSync} from 'node:fs';import {execFileSync} from 'node:child_process';import {dirname,join} from 'node:path';import {fileURLToPath} from 'node:url';
const [,,kit,out]=process.argv,here=dirname(fileURLToPath(import.meta.url)),canvas=join(here,'../canvas/project');
const files={b51:'Bands',b52b:'NamesDark',b52:'Names',b58:'Things',b585:'Hybrid',b59:'Stamps'};
let css='';const boards={};
for(const [cls,f] of Object.entries(files)){
  const h=readFileSync(join(canvas,f+'.dc.html'),'utf8');
  const style=h.match(/<style>([\s\S]*?)<\/style>/)[1].replace(/@font-face\{[^}]*\}/g,'').replace(/body\{[^}]*\}/g,'');
  css+=style.replace(/([^{}]+)\{([^}]*)\}/g,(m,sel,body)=>sel.trim().split(',').map(s=>`.${cls} ${s.trim()}`).join(',')+`{${body}}\n`);
  const body=h.match(/<\/helmet>([\s\S]*?)<\/x-dc>/)[1].trim();
  const [,style0,inner]=body.match(/^<div style="([^"]*)">([\s\S]*)<\/div>$/);
  boards[cls]={style:style0,html:inner.trim()};
}
let h=readFileSync(join(here,'page.html'),'utf8');
h=h.replace('/*BOARDCSS*/',()=>css).replace('/*BOARDS*/{}',()=>JSON.stringify(boards)).replace('/*DATA*/[]',()=>JSON.stringify(JSON.parse(readFileSync(join(here,'alternatives.json'),'utf8')))).replace('/*MOVES*/',()=>readFileSync(join(here,'moves.js'),'utf8'));
const tmp=join(here,'.built.html');
writeFileSync(tmp,h);
console.log(execFileSync('node',[join(kit,'inline.mjs'),tmp,out]).toString().trim());
// The boards and the starter both use the class names row, nav, n and side. The page uses none of the starter's, so they go.
const page=readFileSync(out,'utf8'),at=page.indexOf('<style>'),to=page.indexOf('</style>',at);
const kitCss=page.slice(at,to).replace(/([^{}]+)\{([^{}]*)\}/g,(m,sel,body)=>{const keep=sel.replace(/\/\*[\s\S]*?\*\//g,'').split(',').filter(s=>!/\.(row|nav|n|side)(?![\w-])/.test(s));return keep.length?`${keep.join(',')}{${body}}`:''});
writeFileSync(out,page.slice(0,at)+kitCss+page.slice(to));
