import { cpSync, readFileSync, writeFileSync, readdirSync, statSync } from "node:fs";
import { join, relative } from "node:path";
const [ov, out] = process.argv.slice(2);
for (const d of ["css","js","assets"]) cpSync(join(ov,d), join(out,d), { recursive: true });
(function rel(d){ for (const f of readdirSync(d)) { const p = join(d,f); if (statSync(p).isDirectory()) rel(p); else if (f.endsWith(".css")) writeFileSync(p, readFileSync(p,"utf8").replace(/url\((["']?)\/(assets|css|js|vendor)\//g,"url($1../$2/")); } })(join(out,"css"));
let html = readFileSync(join(ov,"index.html"),"utf8")
  .replace(/(src|href)="\/(assets|css|js|vendor|dev)\//g,'$1="$2/')
  .replace(/href="\/[^"]*"/g,'href="#"');
writeFileSync(join(out,"page.html"), html);
const files=[]; (function walk(d){ for (const f of readdirSync(d)) { const p=join(d,f); statSync(p).isDirectory()?walk(p):files.push(relative(out,p)); } })(out);
writeFileSync(join(out,"files.json"), JSON.stringify(files.filter(f=>f!=="index.html"&&f!=="files.json").map(path=>({path}))));
console.log("OVERLAID", files.length);
