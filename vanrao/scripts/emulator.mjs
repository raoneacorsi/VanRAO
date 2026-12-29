import {spawnSync} from 'node:child_process';
import {mkdirSync} from 'node:fs';
import {resolve} from 'node:path';
const mode=process.argv[2];
if(!['start','test'].includes(mode)) throw Error('Use start ou test');
const config=resolve('.test-local/firebase-config');
mkdirSync(config,{recursive:true});
const env={...process.env,XDG_CONFIG_HOME:config,CI:'true',GCLOUD_PROJECT:'demo-vanrao',GOOGLE_CLOUD_PROJECT:'demo-vanrao',FIRESTORE_EMULATOR_HOST:'127.0.0.1:8085',FIREBASE_AUTH_EMULATOR_HOST:'127.0.0.1:9099'};
delete env.GOOGLE_APPLICATION_CREDENTIALS;
delete env.FIREBASE_TOKEN;
// Impedir que variáveis de ambiente externas redirecionem os testes.
env.FIREBASE_CONFIG=JSON.stringify({projectId:'demo-vanrao'});
const args=['emulators:'+ (mode==='start'?'start':'exec'),'--project','demo-vanrao','--config','firebase.test.json','--only','firestore,auth'];
if(mode==='test')args.push(process.platform==='win32'?'"node tests/emulator/rules.mjs"':'node tests/emulator/rules.mjs');
const result=spawnSync(process.platform==='win32'?'firebase.cmd':'firebase',args,{env,stdio:'inherit',shell:process.platform==='win32'});
if(result.error)throw result.error;
process.exitCode=result.status??1;
