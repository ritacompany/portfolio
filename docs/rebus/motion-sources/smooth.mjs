// node smooth.mjs <clip.mp4>...: fails a clip that freezes for a frame or more in the middle of continuous movement
// Only a freeze followed by a catch-up jump counts: a 24 fps video inside a page repeats frames evenly at 30 fps, which is not a skip.
import {execFileSync} from 'node:child_process';import {basename} from 'node:path';
let bad=0;
for(const f of process.argv.slice(2)){
 const o=execFileSync('sh',['-c',`ffprobe -v error -f lavfi -i "movie='${f}',scale=320:-2,tblend=all_mode=difference,signalstats" -show_entries frame_tags=lavfi.signalstats.YAVG -of csv=p=0`],{maxBuffer:1e8}).toString().trim().split('\n').map(Number).filter(x=>!isNaN(x));
 const T=.35,Z=.03;let mv=0,st=0;
 for(let i=2;i<o.length-3;i++){if(o[i]>T)mv++;if(o[i]<Z){let a=i,b=i;while(a>0&&o[a-1]<Z)a--;while(b<o.length-1&&o[b+1]<Z)b++;if(b-a<8&&a>1&&b<o.length-2&&o[a-1]>T&&o[a-2]>T&&o[b+1]>T&&o[b+2]>T&&o[b+1]>1.3*Math.min(o[a-1],o[a-2]))st++}}
 const p=st/Math.max(1,mv+st),ok=p<.02;if(!ok)bad++;console.log(`${ok?'smooth':'SKIPS '} ${basename(f).padEnd(22)} frozen ${st} of ${mv+st} moving frames`);
}
console.log(bad?`FAIL: ${bad} clips skip`:'PASS: no clip skips');process.exit(bad?1:0);
