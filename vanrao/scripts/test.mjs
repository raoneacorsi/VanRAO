import {readdirSync} from 'node:fs';
import {spawnSync} from 'node:child_process';
const mode=process.argv[2]||'all';
if(!['all','unit','browser'].includes(mode))throw Error('Suite inválida');
const unit=readdirSync('tests').filter(x=>x.endsWith('.mjs')).sort().map(x=>'tests/'+x);
const browser=['tests/browser/smoke.mjs','tests/browser/preview-smoke.mjs'];
const files=mode==='unit'?unit:mode==='browser'?browser:[...unit,...browser];
let failed=0;
for(const file of files){
 const r=spawnSync(process.execPath,[file],{stdio:'inherit',timeout:120000});
 const ok=r.status===0; failed+=!ok;
 console.log(`${ok?'PASS':'FAIL'} ${file}`);
}
if(mode==='all'){
 const r=spawnSync(process.execPath,['scripts/emulator.mjs','test'],{stdio:'inherit'});
 console.log(`${r.status===0?'PASS':'FAIL'} Firebase Emulator Suite`);failed+=r.status!==0;
}
console.log(`${files.length+(mode==='all'?1:0)-failed} aprovados; ${failed} falhas`);
process.exitCode=failed?1:0;
