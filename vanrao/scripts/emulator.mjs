import {spawnSync} from 'node:child_process';
import {mkdirSync} from 'node:fs';
import {resolve} from 'node:path';
import {createServer} from 'node:net';
const mode=process.argv[2];
if(!['start','test'].includes(mode)) throw Error('Use start ou test');
for(const port of [8281,9399,4403,4503,9252]){
 const server=createServer();
 await new Promise((ok,no)=>{server.once('error',()=>no(Error(`Porta de teste ${port} ocupada; nenhum serviço será encerrado.`)));server.listen({host:'127.0.0.1',port,exclusive:true},()=>server.close(ok));});
}
const config=resolve('.test-local/firebase-config');
mkdirSync(config,{recursive:true});
const env={...process.env,XDG_CONFIG_HOME:config,CI:'true',GCLOUD_PROJECT:'demo-vanrao-test',GOOGLE_CLOUD_PROJECT:'demo-vanrao-test',FIRESTORE_EMULATOR_HOST:'127.0.0.1:8281',FIREBASE_AUTH_EMULATOR_HOST:'127.0.0.1:9399'};
delete env.GOOGLE_APPLICATION_CREDENTIALS;
delete env.FIREBASE_TOKEN;
// Impedir que variáveis de ambiente externas redirecionem os testes.
env.FIREBASE_CONFIG=JSON.stringify({projectId:'demo-vanrao-test'});
const args=['emulators:'+ (mode==='start'?'start':'exec'),'--project','demo-vanrao-test','--config','firebase.test.json','--only','firestore,auth'];
if(mode==='test')args.push(process.platform==='win32'?'"node tests/emulator/rules.mjs"':'node tests/emulator/rules.mjs');
const result=spawnSync(process.platform==='win32'?'firebase.cmd':'firebase',args,{env,stdio:'inherit',shell:process.platform==='win32'});
if(result.error)throw result.error;
process.exitCode=result.status??1;
