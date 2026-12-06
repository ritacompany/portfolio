const sys={
 his:[12,14,16,20,24,40,64,96,212],
 jon:[10,20,24,40,44,60,72,80,201],
 metalab:[12,16,20,64,88,140],
};
const R={'minor second':1.067,'major second':1.125,'minor third':1.2,'major third':1.25,'perfect fourth':1.333,'augmented fourth':1.414,'perfect fifth':1.5,'golden ratio':1.618,'major sixth':1.667,'octave':2};
const fit=(sizes,r,base)=>{let e=0,steps=[];for(const s of sizes){const k=Math.round(Math.log(s/base)/Math.log(r));const v=base*r**k;steps.push(k);e+=Math.abs(Math.log(s/v));}return{err:e/sizes.length,steps}};
for(const [n,sizes] of Object.entries(sys)){
 const text=sizes.filter(s=>s<=24), disp=sizes.filter(s=>s>24);
 console.log('\n==',n,'steps:',sizes.slice(1).map((s,i)=>(s/sizes[i]).toFixed(2)).join(' '));
 for(const [label,set] of [['all',sizes],['text <=24',text],['display >24',disp]]){
  const rows=Object.entries(R).map(([rn,r])=>{let best={err:9};for(let b=10;b<=24;b+=0.5){const f=fit(set,r,b);if(f.err<best.err)best={...f,b}}return{rn,r,...best}}).sort((a,b)=>a.err-b.err);
  console.log(' ',label,rows.slice(0,3).map(x=>`${x.rn} ${x.r} base ${x.b} avg off ${(x.err*100).toFixed(1)}% steps[${x.steps}]`).join(' | '));
 }
}
// how far each of his sizes sits from a 16 base perfect fourth and major third
for(const r of [1.25,1.333,1.5]){console.log('\n16 base x',r,[-2,-1,0,1,2,3,4,5,6,7].map(k=>(16*r**k).toFixed(1)).join(' '))}
