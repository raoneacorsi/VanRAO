import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const source=readFileSync(new URL('../public/js/core/session.js',import.meta.url),'utf8').replace( /^import .*\r?\n/gm,'').replace("await import('../services/firebase.js')",'globalThis.mockApi');
const tick=()=>new Promise(r=>setImmediate(r));
for(const mode of ['authorized','anonymous','denied','offline','offline-invalid','startup-error']){
 const nodes=new Map(), events={}; let opened=false, observe, resolveAccess;
 globalThis.document={querySelector:k=>{if(!nodes.has(k))nodes.set(k,{hidden:false});return nodes.get(k)},addEventListener(){}};
 Object.defineProperty(globalThis,'navigator',{configurable:true,value:{onLine:!mode.startsWith('offline')}});
 globalThis.window={addEventListener:(k,v)=>events[k]=v};globalThis.localStorage={getItem:()=>null};
 globalThis.getRemoteKey=async()=>({});globalThis.mockApi={cryptoStatus:async()=>({ready:true,keyId:'synthetic-key'}),prepare:async()=>{if(mode==='startup-error')throw Error()},observe:f=>observe=f,readAccess:()=>new Promise(r=>resolveAccess=r)};
 globalThis.clearOffline=async()=>{};globalThis.enableOffline=async()=>{};globalThis.unlockOffline=async()=>{if(mode==='offline-invalid')throw Error();return {scope:'["u","demo"]',remoteKeyId:'synthetic-key',issued:Date.now()}};globalThis.LEASE_MS=100000;globalThis.allowed=()=>mode!=='denied';
 const originalTimer=globalThis.setTimeout;globalThis.setTimeout=(...args)=>{const t=originalTimer(...args);t.unref();return t};
 const {startSession}=await import('data:text/javascript;base64,'+Buffer.from(source+'\n//'+mode).toString('base64'));
 const gate=()=>document.querySelector('#authGate'), loading=()=>document.querySelector('#sessionLoading');
 await startSession({lock:()=>{opened=false;gate().hidden=false},unlock:()=>{opened=true;gate().hidden=true}});
 if(observe){assert.equal(gate().hidden,true);assert.equal(loading().hidden,false);observe(mode==='anonymous'?null:{uid:'u'});await tick();if(resolveAccess){assert.equal(gate().hidden,true);assert.equal(opened,false);resolveAccess({grant:{companyId:'demo'},company:{}});await tick();}}
 const success=['authorized','offline'].includes(mode);assert.equal(opened,success,mode);assert.equal(gate().hidden,success,mode);assert.equal(loading().hidden,true,mode);globalThis.setTimeout=originalTimer;
}
console.log('PASS: 6 session display scenarios (mocked Firebase/DOM)');
