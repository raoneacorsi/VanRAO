// Local demonstration vault. No Firebase writes or persistent plaintext records.
const enc=new TextEncoder(),dec=new TextDecoder();
export const LEASE_MS=7*24*60*60*1000;
export const validLease=(issued,now=Date.now())=>Number.isSafeInteger(issued)&&now>=issued&&now-issued<LEASE_MS;
export const scopeOf=(uid,company)=>JSON.stringify([uid,company]);
export async function seal(key,scope,id,value){const iv=crypto.getRandomValues(new Uint8Array(12));const data=await crypto.subtle.encrypt({name:'AES-GCM',iv,additionalData:enc.encode(JSON.stringify([1,scope,id]))},key,enc.encode(JSON.stringify(value)));return {v:1,iv,data};}
export async function open(key,scope,id,record){if(record?.v!==1)throw Error('Formato inválido');return JSON.parse(dec.decode(await crypto.subtle.decrypt({name:'AES-GCM',iv:record.iv,additionalData:enc.encode(JSON.stringify([1,scope,id]))},key,record.data)));}
function db(){return new Promise((resolve,reject)=>{const r=indexedDB.open('vanrao-local-v1',1);r.onupgradeneeded=()=>{r.result.createObjectStore('vaults');r.result.createObjectStore('state');};r.onsuccess=()=>resolve(r.result);r.onerror=()=>reject(r.error);r.onblocked=()=>reject(Error('Banco ocupado'));});}
async function op(store,mode,fn){const d=await db();try{return await new Promise((resolve,reject)=>{const t=d.transaction(store,mode),r=fn(t.objectStore(store));t.oncomplete=()=>resolve(r.result);t.onabort=t.onerror=()=>reject(t.error||r.error);});}finally{d.close();}}
const get=(s,k)=>op(s,'readonly',o=>o.get(k));const put=(s,k,v)=>op(s,'readwrite',o=>o.put(v,k));
export const clearOffline=()=>op('state','readwrite',o=>o.delete('lease'));
export function validKey(key){return typeof CryptoKey!=='undefined' && key instanceof CryptoKey && key.type==='secret' && key.algorithm.name==='AES-GCM' && key.algorithm.length===256 && !key.extractable && key.usages.includes('encrypt') && key.usages.includes('decrypt');}
export function legacyVault(value){return !!value && value.salt instanceof Uint8Array && value.wrapped?.v===1 && value.wrapped.iv instanceof Uint8Array && value.wrapped.data instanceof ArrayBuffer;}
async function stableKey(scope){
 const candidate=await crypto.subtle.generateKey({name:'AES-GCM',length:256},false,['encrypt','decrypt']);
 const d=await db();try{return await new Promise((resolve,reject)=>{const t=d.transaction('vaults','readwrite'),o=t.objectStore('vaults'),r=o.get(scope);let key;r.onsuccess=()=>{const old=r.result;if(validKey(old)){key=old;return;}if(old!==undefined&&!legacyVault(old)){t.abort();return;}key=candidate;if(old!==undefined)o.add(old,JSON.stringify(['legacy-password-vault',scope]));o.put(key,scope);};t.oncomplete=()=>resolve(key);t.onabort=t.onerror=()=>reject(t.error||r.error);});}finally{d.close();}
}
export async function enableOffline(uid,company,displayName="",remoteKeyId){const scope=scopeOf(uid,company);const key=await stableKey(scope);const issued=Date.now();await put('state','lease',{scope,key,record:await seal(key,scope,'lease',{issued,remoteKeyId,displayName:String(displayName).slice(0,150)})});}
export async function unlockOffline(){const lease=await get('state','lease');if(!validKey(lease?.key))throw Error('Sem autorização automática válida');const {issued,displayName,remoteKeyId}=await open(lease.key,lease.scope,'lease',lease.record);if(!validLease(issued))throw Error('Autorização expirada');return {issued,displayName,remoteKeyId,scope:lease.scope,key:lease.key};}
