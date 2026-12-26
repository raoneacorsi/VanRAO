function db(){return new Promise((resolve,reject)=>{const r=indexedDB.open('vanrao-remote-keys',1);r.onupgradeneeded=()=>r.result.createObjectStore('keys');r.onsuccess=()=>resolve(r.result);r.onerror=()=>reject(r.error);});}
async function op(mode,fn){const d=await db();try{return await new Promise((resolve,reject)=>{const t=d.transaction('keys',mode),r=fn(t.objectStore('keys'));t.oncomplete=()=>resolve(r.result);t.onabort=t.onerror=()=>reject(t.error||r.error);});}finally{d.close();}}
export const getRemoteKey=(c,u,k)=>op('readonly',s=>s.get(JSON.stringify([c,u,k])));
export const saveRemoteKey=(c,u,k,key)=>op('readwrite',s=>s.put(key,JSON.stringify([c,u,k])));
