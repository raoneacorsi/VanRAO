import {seal,open} from './vault.js';
// Only synthetic counters; immutable operation IDs make retries idempotent.
export function decide(remote,op){if(remote)return remote.uid===op.uid&&remote.base===op.base&&remote.value===op.value?'duplicate':'conflict';return 'create';}
export function nextState(head,op){if(head!==op.base)return null;return {revision:head+1,value:op.value};}
function db(){return new Promise((ok,no)=>{const r=indexedDB.open('vanrao-sync-demo',1);r.onupgradeneeded=()=>r.result.createObjectStore('records');r.onsuccess=()=>ok(r.result);r.onerror=()=>no(r.error);});}
async function store(mode,fn){const d=await db();try{return await new Promise((ok,no)=>{const t=d.transaction('records',mode),r=fn(t.objectStore('records'));t.oncomplete=()=>ok(r.result);t.onabort=t.onerror=()=>no(t.error||r.error);});}finally{d.close();}}
const get=k=>store('readonly',s=>s.get(k)),put=(k,v)=>store('readwrite',s=>s.put(v,k));
export function createSync({scope,key,api,valid,notify}){
 const [uid,company]=JSON.parse(scope);let stopped=false;const active=()=>!stopped&&valid();
 const run=async fn=>{if(!navigator.locks)throw Error('Navegador sem bloqueio seguro entre abas');return navigator.locks.request('vanrao-sync:'+scope,async()=>{if(!active())return;return fn();});};
 const read=async()=>{const r=await get(scope);return r?open(key,scope,'sync-demo',r):{revision:0,value:0,queue:[],conflict:false};};
 const save=async s=>{if(!active())throw Error('Sessão encerrada');await put(scope,await seal(key,scope,'sync-demo',s));if(active())notify(s);};
 async function flush(s){if(!api||!navigator.onLine||!active()||s.conflict)return;while(s.queue.length&&active()){const op=s.queue[0];const result=await api.commitDemo(company,op);if(!active())return;if(result==='conflict'){s.conflict=true;await save(s);return;}s.queue.shift();await save(s);}if(active()){const h=await api.readDemo(company);if(active()){s.revision=h.revision;s.value=h.value;await save(s);}}}
 return {setApi(next){api=next;},stop(){stopped=true;},refresh:()=>run(async()=>{const s=await read();notify(s);await flush(s);}),add:()=>run(async()=>{const s=await read();if(s.conflict||s.queue.length>=100)throw Error('Fila cheia ou conflito');const op={id:crypto.randomUUID(),uid,base:s.revision,value:(s.value+1)%1000000};s.queue.push(op);s.revision++;s.value=op.value;await save(s);await flush(s);}),discard:()=>run(async()=>{if(!api||!navigator.onLine)throw Error('Conecte-se');const h=await api.readDemo(company);await save({...h,queue:[],conflict:false});})};
}
