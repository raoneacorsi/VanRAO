import {validKey} from './vault.js';
function db(){return new Promise((resolve,reject)=>{const r=indexedDB.open('vanrao-remote-keys',1);r.onupgradeneeded=()=>r.result.createObjectStore('keys');r.onsuccess=()=>resolve(r.result);r.onerror=()=>reject(r.error);});}
async function op(mode,fn){const d=await db();try{return await new Promise((resolve,reject)=>{const t=d.transaction('keys',mode),r=fn(t.objectStore('keys'));t.oncomplete=()=>resolve(r.result);t.onabort=t.onerror=()=>reject(t.error||r.error);});}finally{d.close();}}
export async function getRemoteKey(c,u,k){const key=await op('readonly',s=>s.get(JSON.stringify([c,u,k])));if(key!==undefined&&!validKey(key))throw Error('Chave local inválida.');return key;}
export function saveRemoteKey(c,u,k,key){if(!validKey(key))throw Error('Chave local inválida.');return op('readwrite',s=>s.put(key,JSON.stringify([c,u,k])));}
