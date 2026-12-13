const {PNG}=require('/home/user/portfolio/node_modules/pngjs');const fs=require('fs');
for (const w of [390,768,1200,1440]){const im=PNG.sync.read(fs.readFileSync(`/home/user/portfolio/reports/final-framework-2026-11-28/img/test-stats-${w}-before.png`));
// first stat column: x 0..min(300,width)
const X=Math.min(300,im.width);let rows=[];for(let y=0;y<im.height;y++){let any=0,bright=0;for(let x=0;x<X;x++){const i=(y*im.width+x)*4;const v=im.data[i];if(v>70)any=1;if(v>200)bright=1}rows.push(bright?2:any?1:0)}
// label ink: first run of rows==1 after border; digit: first row with 2
let lb=-1,lt=-1;for(let y=3;y<rows.length;y++){if(rows[y]===1&&lt<0)lt=y;if(lt>=0&&rows[y]===0&&lb<0){lb=y;break}}
let dt=rows.findIndex((v,y)=>y>lb&&v===2);console.log(w,'label ink',lt,'to',lb,'digit ink top',dt,'clear gap',dt-lb,'px')}
