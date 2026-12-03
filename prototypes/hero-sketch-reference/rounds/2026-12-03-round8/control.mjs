// The checks must fail the 27 Nov cartoon round he called robotic. Reads control-a/b/c.json (that round's stats).
import {spawnSync} from 'node:child_process';
const r=m=>spawnSync(process.execPath,['check.mjs',m,'control-'],{encoding:'utf8'});
const out=['natural','variety','fusion'].map(m=>{const x=r(m);return{m,failed:x.status===1,msg:x.stdout.trim().slice(0,160)}});
out.forEach(o=>console.error(o.m,o.failed?'FAILS':'PASSES',o.msg));
console.log(out.every(o=>o.failed)?'CONTROL_FAILS_OK':'CONTROL_PASSED');process.exit(0);
