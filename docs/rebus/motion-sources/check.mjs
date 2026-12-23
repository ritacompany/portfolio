// node check.mjs data | page   (page needs PAGE_DIR: the folder with index.html, clips/ and refs/)
import {readFileSync,statSync,existsSync,readdirSync} from 'node:fs';import {dirname,join} from 'node:path';import {fileURLToPath,pathToFileURL} from 'node:url';import {execFileSync} from 'node:child_process';import {createRequire} from 'node:module';
const here=dirname(fileURLToPath(import.meta.url)),D=JSON.parse(readFileSync(join(here,'sources.json'),'utf8')),bad=[];
if(process.argv[2]==='data'){
 const titles=Object.values(JSON.parse(readFileSync(join(here,'../canvas/project/canvas.json'),'utf8')).boards).map(b=>b.title);
 const listed=new Map();for(const d of D)for(const b of d.boards)listed.set(b,[...(listed.get(b)||[]),d]);
 const key={rechabite:/Rechabite/,geoform:/Geoform/,gass:/GASS/,monuments:/Possible Monuments|Inverse of 52/,buena:/Buena Suerte/,corecore:/corecore02/,yosi:/Yosi/,newcompany:/new\.company/,ilovecreatives:/ilovecreatives/,seoul:/Seoul/,space:/Space Settlements/,holding:/Holding tools/,courageous:/Courageous/,bplus:/-B\+/,tanvacia:/Tan vac/};
 let named=0;
 for(const t of titles){const no=t.split(' ')[0];if(+no>=21&&+no<=30){if(listed.has(no))bad.push(no+' should have no reference');continue}
  if(no==='58.5'){if((listed.get(no)||[]).length!==2)bad.push('58.5');continue}
  const id=Object.keys(key).find(k=>key[k].test(t));named++;if(!id||!(listed.get(no)||[]).some(d=>d.id===id))bad.push('board '+t)}
 for(const id of ['replicate','editorial','videotext','uxerflow','rove'])if(!D.find(d=>d.id===id))bad.push('missing '+id);
 for(const d of D){if(!['confirmed','likely','not found'].includes(d.status)||!d.what)bad.push(d.id);if(d.status!=='not found'&&!(d.url&&d.maker&&d.evidence))bad.push(d.id+' lacks link, maker or evidence');if(d.trigger&&!(d.before&&d.after&&d.timing&&d.from&&d.suits))bad.push(d.id+' lacks a motion note')}
 console.log(bad.length?bad.join('\n'):`data ok: ${D.length} references, ${titles.length} boards, ${named} named`);
}else{
 const P=process.env.PAGE_DIR;
 for(const c of D.flatMap(d=>d.clips||[])){const f=join(P,'clips',c+'.mp4');if(!existsSync(f)||statSync(f).size>6e6){bad.push('clip '+c);continue}
  const o=execFileSync('sh',['-c',`ffmpeg -v error -i "${f}" -vf fps=4,scale=320:-2 -f framemd5 - | grep -v '^#' | awk '{print $NF}' | sort -u | wc -l`]).toString().trim();if(+o<5)bad.push(`clip ${c} has ${o} different frames`)}
 const {chromium}=createRequire(import.meta.url)('/opt/node22/lib/node_modules/playwright');const b=await chromium.launch({channel:undefined});
 for(const w of [390,1440]){const p=await b.newPage({viewport:{width:w,height:900}});await p.goto(process.env.PAGE_URL||pathToFileURL(join(P,'index.html')).href);
  const n=await p.locator('video').count();if(n!==D.flatMap(d=>d.clips||[]).length)bad.push('video count '+n);
  for(let i=0;i<n;i++){const v=p.locator('video').nth(i);await v.scrollIntoViewIfNeeded();await p.waitForTimeout(500);const a=await v.evaluate(e=>[e.currentTime,e.muted,e.loop,e.paused,e.error&&e.error.message,e.src.split('/').pop()]);await p.waitForTimeout(500);const t=await v.evaluate(e=>e.currentTime);if(!a[1]||!a[2]||a[3]||t===a[0])bad.push(w+' not playing '+JSON.stringify(a))}
  if(await p.evaluate(()=>document.scrollingElement.scrollWidth>innerWidth))bad.push('sideways '+w);
  const im=await p.evaluate(()=>[...document.images].filter(i=>!i.naturalWidth).map(i=>i.src));if(im.length)bad.push('images '+im);await p.close()}
 await b.close();console.log(bad.length?bad.join('\n'):'page ok');
}
process.exit(bad.length?1:0);
