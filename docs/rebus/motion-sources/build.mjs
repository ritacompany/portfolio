// node build.mjs <harness starter dir> <out.html>: puts sources.json and the starter kit into one page
import {readFileSync,writeFileSync} from 'node:fs';import {execFileSync} from 'node:child_process';import {dirname,join} from 'node:path';import {fileURLToPath} from 'node:url';
const [,,kit,out]=process.argv,here=dirname(fileURLToPath(import.meta.url));
const h=readFileSync(join(here,'page.html'),'utf8').replace('/*DATA*/[]',()=>JSON.stringify(JSON.parse(readFileSync(join(here,'sources.json'),'utf8'))));
writeFileSync(out,'<!DOCTYPE html>\n<html lang="en">\n<meta charset="utf-8">\n<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">\n'+h);console.log(execFileSync('node',[join(kit,'inline.mjs'),out,out]).toString().trim());
