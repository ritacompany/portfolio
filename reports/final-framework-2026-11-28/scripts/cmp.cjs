const {PNG}=require('/home/user/portfolio/node_modules/pngjs');const pm=require('/home/user/portfolio/node_modules/pixelmatch');const fs=require('fs');
const fig=PNG.sync.read(fs.readFileSync('figma/framework-1440-full.png'));const pg=PNG.sync.read(fs.readFileSync('page-1440.png'));
const F=[[0,811],[811,863],[1674,1027],[2701,1243],[3944,1240],[5184,1410],[6594,1742],[8336,834],[9170,1503],[10673,2057],[12730,1152],[13882,2025],[15907,1305],[22454,1471]];
const S=JSON.parse(fs.readFileSync('secs-1440.json'));S[0].top=0;S[0].h=811;
fs.mkdirSync('cmp',{recursive:true});
function crop(im,y,h){const o=new PNG({width:1440,height:h});for(let r=0;r<h;r++){const sy=y+r;if(sy>=im.height)break;im.data.copy(o.data,r*1440*4,sy*1440*4,(sy+1)*1440*4)}return o}
F.forEach(([fy,fh],i)=>{const s=S[i];const h=Math.min(fh,s.h);const a=crop(fig,fy,h),b=crop(pg,s.top,h);const d=new PNG({width:1440,height:h});const n=pm(a.data,b.data,d.data,1440,h,{threshold:0.15});
fs.writeFileSync(`cmp/${i}-diff.png`,PNG.sync.write(d));
// side by side
const sb=new PNG({width:2880,height:h});for(let r=0;r<h;r++){a.data.copy(sb.data,r*2880*4,r*1440*4,(r+1)*1440*4);b.data.copy(sb.data,(r*2880+1440)*4,r*1440*4,(r+1)*1440*4)}fs.writeFileSync(`cmp/${i}-sbs.png`,PNG.sync.write(sb));
console.log(i,s.label,'fig h',fh,'page h',s.h,'diff%',(100*n/(1440*h)).toFixed(2))});
