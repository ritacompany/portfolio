const { chromium } = require('/home/user/portfolio/node_modules/playwright');
const IMG='/home/user/portfolio/reports/final-framework-2026-11-28/img/';
(async()=>{const b=await chromium.launch();
for (const rm of ['reduce','no-preference']) for (const [k,u] of [['before','/mondai/framework/'],['after','/dev/final-framework/rescheduling/']]) for (const ls of ['normal','-0.03px']){
const p=await b.newPage({viewport:{width:1440,height:900}});await p.emulateMedia({reducedMotion:rm});
await p.goto('http://localhost:4403'+u,{waitUntil:'networkidle'});
const r=await p.evaluate((ls)=>{const e=document.querySelector('[data-figma-node="5812:20247"]');e.querySelectorAll('.para').forEach(s=>s.style.letterSpacing=ls);const er=e.getBoundingClientRect();const sp=e.querySelector('.para');const t=sp.firstChild;const tx=t.textContent;const i=tx.search(/on[\s ]its own/);const j=tx.indexOf('never moves');const f=(a,n)=>{const rg=document.createRange();rg.setStart(t,a);rg.setEnd(t,a+n);return Math.round(rg.getClientRects()[0].top-er.top)};return {on:f(i,2),never:f(j,5),w:er.width,ls:getComputedStyle(sp).letterSpacing}},ls);
console.log(rm,k,ls,JSON.stringify(r), r.on===r.never?'=> "time on / its own"':'=> "time / on its own"');
if(ls!=='normal'&&rm!=='reduce'){const e=await p.$('[data-figma-node="5812:20247"]');await e.scrollIntoViewIfNeeded();await p.waitForTimeout(2500);await p.evaluate(ls=>document.querySelectorAll('[data-figma-node="5812:20247"] .para').forEach(s=>s.style.letterSpacing=ls),ls);await p.waitForTimeout(200);await e.screenshot({path:IMG+`rescheduling-1440-${k}-mac-sim.png`});}
await p.close();}
await b.close();})();
