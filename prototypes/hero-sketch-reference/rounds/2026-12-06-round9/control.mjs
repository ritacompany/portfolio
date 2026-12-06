// The new checks must fail round 8, which he marked down on 3 and 6 Dec (braid, plugs, too many kinds, straight on and side on heads).
import {spawnSync} from 'node:child_process';
const r=m=>spawnSync(process.execPath,['check.mjs',m,'../2026-12-03-round8/stats-','abc'],{encoding:'utf8'});
const out=['angles','spring','rules'].map(m=>{const x=r(m);return{m,failed:x.status===1,msg:(x.stdout+x.stderr).trim().slice(0,200)}});
out.forEach(o=>console.error(o.m,o.failed?'FAILS':'PASSES',o.msg));
console.log(out.every(o=>o.failed)?'CONTROL_FAILS_OK':'CONTROL_PASSED');process.exit(0);
