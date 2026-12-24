// Local demonstration vault. No Firebase writes or persistent plaintext records.
const enc=new TextEncoder(),dec=new TextDecoder();
export const LEASE_MS=12*60*60*1000;
export const validLease=(issued,now=Date.now())=>Number.isSafeInteger(issued)&&now>=issued&&now-issued<LEASE_MS;
export const scopeOf=(uid,company)=>JSON.stringify([uid,company]);
async function derive(pass,salt){if(typeof pass!=='string'||pass.length<12)throw Error('Use uma senha de pelo menos 12 caracteres.');const base=await crypto.subtle.importKey('raw',enc.encode(pass),'PBKDF2',false,['deriveKey']);return crypto.subtle.deriveKey({name:'PBKDF2',salt,iterations:600000,hash:'SHA-256'},base,{name:'AES-GCM',length:256},false,['encrypt','decrypt']);}
export async function seal(key,scope,id,value){const iv=crypto.getRandomValues(new Uint8Array(12));const data=await crypto.subtle.encrypt({name:'AES-GCM',iv,additionalData:enc.encode(JSON.stringify([1,scope,id]))},key,enc.encode(JSON.stringify(value)));return {v:1,iv,data};}
export async function open(key,scope,id,record){if(record?.v!==1)throw Error('Formato inválido');return JSON.parse(dec.decode(await crypto.subtle.decrypt({name:'AES-GCM',iv:record.iv,additionalData:enc.encode(JSON.stringify([1,scope,id]))},key,record.data)));}
function db(){return new Promise((resolve,reject)=>{const r=indexedDB.open('vanrao-local-v1',1);r.onupgradeneeded=()=>{r.result.createObjectStore('vaults');r.result.createObjectStore('state');};r.onsuccess=()=>resolve(r.result);r.onerror=()=>reject(r.error);r.onblocked=()=>reject(Error('Banco ocupado'));});}
async function op(store,mode,fn){const d=await db();try{return await new Promise((resolve,reject)=>{const t=d.transaction(store,mode),r=fn(t.objectStore(store));t.oncomplete=()=>resolve(r.result);t.onabort=t.onerror=()=>reject(t.error||r.error);});}finally{d.close();}}
const get=(s,k)=>op(s,'readonly',o=>o.get(k));const put=(s,k,v)=>op(s,'readwrite',o=>o.put(v,k));
export const clearOffline=()=>op('state','readwrite',o=>o.delete('lease'));
export async function enableOffline(uid,company,pass){const scope=scopeOf(uid,company);await clearOffline();let vault=await get('vaults',scope);if(!vault){const salt=crypto.getRandomValues(new Uint8Array(16)),wrap=await derive(pass,salt),raw=crypto.getRandomValues(new Uint8Array(32));try{vault={salt,wrapped:await seal(wrap,scope,'key',Array.from(raw))};await put('vaults',scope,vault);}finally{raw.fill(0);}}const key=await loadKey(scope,pass,vault);const issued=Date.now();await put('state','lease',{scope,record:await seal(key,scope,'lease',{issued})});}
async function loadKey(scope,pass,vault){const wrap=await derive(pass,vault.salt),raw=new Uint8Array(await open(wrap,scope,'key',vault.wrapped));try{return await crypto.subtle.importKey('raw',raw,{name:'AES-GCM'},false,['encrypt','decrypt']);}finally{raw.fill(0);}}
export async function unlockOffline(pass){const lease=await get('state','lease');if(!lease)throw Error('Sem autorização offline');const vault=await get('vaults',lease.scope);const key=await loadKey(lease.scope,pass,vault);const {issued}=await open(key,lease.scope,'lease',lease.record);if(!validLease(issued))throw Error('Autorização expirada');return {issued,scope:lease.scope};}

export async function retainScope(uid,company){const lease=await get("state","lease");if(lease&&lease.scope!==scopeOf(uid,company))await clearOffline();}
