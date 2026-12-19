// node measure.cjs <fontSizePx> <letterSpacingEm> <weight> [family]  -> width of each tag in caps, and cap top/baseline offsets
const { chromium } = require('/opt/node-tools/node_modules/playwright');
const T=["Systems thinker","Collaborative","Occasional idiot","Future-minded","Cat dad","Impact-driven","People-focused","Nuance-led","Intentional design","Verbal processor","Pattern finder"];
(async()=>{const [fs,ls,w,fam]=process.argv.slice(2);const b=await chromium.launch();const p=await b.newPage();
await p.setContent(`<style>@font-face{font-family:S;src:url(file:///home/user/portfolio/site/assets/fonts/satoshi-500.woff2);font-weight:500}@font-face{font-family:S;src:url(file:///home/user/portfolio/site/assets/fonts/satoshi-700.woff2);font-weight:700}</style>`+(fam?`<link rel=stylesheet href="https://fonts.googleapis.com/css2?family=Instrument+Serif&display=swap">`:'')+T.map(t=>`<div><span style="font-family:${fam?"'Instrument Serif'":'S'};font-size:${fs}px;letter-spacing:${ls}em;font-weight:${w};text-transform:uppercase;white-space:nowrap;line-height:1">${t}</span></div>`).join(''));
await p.evaluate(()=>document.fonts.ready);await p.waitForTimeout(500);
const r=await p.evaluate(()=>[...document.querySelectorAll('span')].map(s=>[s.textContent,Math.round(s.getBoundingClientRect().width)]));
console.log(r.map(x=>x.join(': ')).join('\n'));await b.close();})();
