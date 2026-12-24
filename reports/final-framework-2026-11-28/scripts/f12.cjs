const { chromium } = require('/home/user/portfolio/node_modules/playwright');
const IMG='/home/user/portfolio/reports/final-framework-2026-11-28/img/';
(async()=>{const b=await chromium.launch();
for (const [k,u] of [['before','/mondai/framework/'],['after','/dev/final-framework/phone-margin/'],['haven','/haven/']]){const p=await b.newPage({viewport:{width:390,height:844}});await p.emulateMedia({reducedMotion:'reduce'});await p.goto('http://localhost:4403'+u,{waitUntil:'networkidle'});await p.waitForTimeout(400);
await p.screenshot({path:IMG+`phone-margin-390-top-${k}.png`});
if(k!=='haven'){for(const [n,sel] of [['action-hub','[data-figma-node="5812:16782"]'],['the-test','.fw-end-sec']]){const e=await p.$(sel);await e.scrollIntoViewIfNeeded();await p.waitForTimeout(400);const bb=await e.boundingBox();await p.screenshot({path:IMG+`phone-margin-390-${n}-${k}.png`,clip:{x:0,y:bb.y,width:390,height:Math.min(bb.height,900)},fullPage:true});}}
await p.close();}
await b.close();console.log('ok')})();
