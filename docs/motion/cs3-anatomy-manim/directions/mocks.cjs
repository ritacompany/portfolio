// node mocks.cjs HARNESS_A_HTML FONT_DIR STILLS OUT   the harness section as it stands on the canvas, with each idea placed in it.
const { chromium } = require('playwright'), fs = require('fs'), [, , src, fonts, st, out] = process.argv;
const b64 = (f) => fs.readFileSync(f).toString('base64');
(async () => { const b = await chromium.launch(), h = fs.readFileSync(src, 'utf8'), body = h.match(/<x-dc[^>]*>([\s\S]*)<\/x-dc>/)[1], img = (n) => 'data:image/png;base64,' + b64(`${st}/${n}.png`);
  const run = async (name, fn, args, clip) => { const p = await b.newPage({ viewport: { width: 1440, height: 1000 }, deviceScaleFactor: 1.5 });
    await p.setContent(`<style>${[400, 500].map((w) => `@font-face{font-family:Satoshi;font-weight:${w};src:url(data:font/woff2;base64,${b64(`${fonts}/satoshi-${w}.woff2`)})}`).join('')}body{margin:0;background:#000;font-family:Satoshi}</style>` + body);
    await p.evaluate(() => document.fonts.ready); await p.evaluate(() => document.getAnimations().forEach((a) => { a.pause(); a.currentTime = a.effect.getComputedTiming().duration * .82; }));
    await p.evaluate(fn, args); await p.waitForTimeout(150); const y = await p.evaluate((c) => { const s = window.__s.getBoundingClientRect(); return s.top + scrollY; }); await p.screenshot({ path: `${out}/${name}.png`, clip: { x: 0, y, width: 1440, height: clip }, fullPage: true }); await p.close(); };
  const find = `const fig=(k)=>document.querySelector('.hxfig.'+k), sec=(k)=>[...document.querySelectorAll('h2')].find(e=>e.textContent.startsWith(k));`;
  const F = (code) => new Function('a', find + code);
  // the block that holds an eyebrow and its picture
  const up = `const block=(h,f)=>{let e=h;while(!e.contains(f))e=e.parentElement;return e};const headRow=(h,B)=>{let e=h;while(e.parentElement!==B)e=e.parentElement;return e};`;
  await run('page-now', F(up + `const f=fig('hhub'),B=block(sec('The harness'),f);window.__s=B;`), null, 1000);
  await run('page-a', F(up + `const f=fig('hhub'),B=block(sec('The harness'),f);const i=new Image();i.src=a;i.style.cssText='width:1360px;display:block;margin:-20px auto 0';f.replaceWith(i);window.__s=B;`), img('hub-tip'), 1000);
  await run('page-b', F(up + `const f=fig('hhub'),B=block(sec('The harness'),f);const i=new Image();i.src=a;i.style.cssText='width:1200px;display:block;margin:-30px auto 0';f.replaceWith(i);window.__s=B;`), img('b-full'), 1000);
  const small = (w, css) => up + `const f=fig('h07'),h=sec('07. The checkpoint'),B=block(h,f),R=headRow(h,B);const i=new Image();i.src=a;i.style.cssText='${css}';const c=R.lastElementChild;c.style.gap='28px';c.prepend(i);R.style.alignItems='flex-end';window.__s=B;B.style.paddingTop='40px';`;
  await run('page-b2', F(small(420, 'width:473px;display:block;margin:0 0 -10px -20px')), img('b-up6'), 1000);
  await run('page-c', F(small(300, 'width:330px;display:block;margin:0 0 -10px -30px')), img('c-1'), 1000);
  console.log('mocks'); await b.close(); })();
