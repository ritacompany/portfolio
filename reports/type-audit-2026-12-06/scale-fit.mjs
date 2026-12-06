const named={'major second':1.125,'minor third':1.2,'major third':1.25,'perfect fourth':1.333,'aug fourth':1.414,'perfect fifth':1.5,'golden':1.618,'major sixth':1.667};
const fit=(s)=>{const n=s.length,x=[...s.keys()],y=s.map(Math.log);const mx=x.reduce((a,b)=>a+b)/n,my=y.reduce((a,b)=>a+b)/n;let num=0,den=0;x.forEach((xi,i)=>{num+=(xi-mx)*(y[i]-my);den+=(xi-mx)**2});const b=num/den,a=my-b*mx;const pred=x.map(i=>Math.exp(a+b*i));const off=s.map((v,i)=>(v/pred[i]-1)*100);return{r:Math.exp(b),pred:pred.map(p=>+p.toFixed(1)),avg:off.reduce((t,o)=>t+Math.abs(o),0)/n,max:Math.max(...off.map(Math.abs))}};
const ramps={
'his text 12 14 16 20 24':[12,14,16,20,24],
'his text without 14':[12,16,20,24],
'his display 24 40 64 96':[24,40,64,96],
'his display + 212':[24,40,64,96,212],
'metalab text 12 16 20':[12,16,20],
'metalab display 20 64 88 140':[20,64,88,140],
'metalab display 64 88 140':[64,88,140],
'jon text 20 24':[20,24],
'jon display 24 40 44 60 72 80':[24,40,44,60,72,80],
};
for(const [k,s] of Object.entries(ramps)){const f=fit(s);const nn=Object.entries(named).sort((a,b)=>Math.abs(a[1]-f.r)-Math.abs(b[1]-f.r))[0];console.log(k.padEnd(32),'ratio',f.r.toFixed(3),'nearest',nn[0],nn[1],'avg off',f.avg.toFixed(1)+'%','worst',f.max.toFixed(1)+'%','ideal',f.pred.join(' '))}
// his sizes snapped to golden from 24 and perfect fifth
for(const r of [1.5,1.6,1.618]){console.log('from 24 x',r,[0,1,2,3,4,5].map(k=>(24*r**k).toFixed(0)).join(' '))}
for(const r of [1.2,1.25]){console.log('from 16 x',r,[-2,-1,0,1,2].map(k=>(16*r**k).toFixed(1)).join(' '))}
