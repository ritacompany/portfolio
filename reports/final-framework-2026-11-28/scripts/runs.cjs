const {PNG}=require('/home/user/portfolio/node_modules/pngjs');const fs=require('fs');
const [file,y0,h,x0,x1]=process.argv.slice(2);const im=PNG.sync.read(fs.readFileSync(file));
let runs=[],cur=null;for(let y=+y0;y<+y0+ +h;y++){let ink=0;for(let x=+x0;x<+x1;x++){const i=(y*im.width+x)*4;if(im.data[i]>60)ink=1}
if(ink&&!cur)cur=[y-y0,y-y0];else if(ink)cur[1]=y-y0;else if(cur){runs.push(cur);cur=null}}if(cur)runs.push(cur);
console.log(runs.map(r=>`${r[0]}-${r[1]}`).join(' '));
