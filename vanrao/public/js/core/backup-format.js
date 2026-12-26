// v0.10.0: in-memory snapshot contract only. Never download plaintext.
export const BACKUP_FORMAT='vanrao-backup';
export const BACKUP_SCHEMA=1;
export const COLLECTIONS=Object.freeze(['schools','guardians','students','turns','monthly','payments','receipts','expenses','issuers','vehicles','maintenance','routes','trips']);
export const OBJECTS=Object.freeze(['photos','vehiclePhotos','companyArt','receiptArt','geo','routeMaps']);
const plain=x=>x!==null&&typeof x==='object'&&!Array.isArray(x)&&[Object.prototype,null].includes(Object.getPrototypeOf(x));
export function prepareSnapshot(data,now=new Date()){
 if(!plain(data))throw Error('Dados locais inválidos.');
 const unknown=Object.keys(data).filter(k=>!COLLECTIONS.includes(k)&&!OBJECTS.includes(k)&&!['_sync','_photoSync','_photoCache','_photoStats'].includes(k));
 if(unknown.length)throw Error('Estrutura de dados não reconhecida; revisão necessária.');
 const payload={};
 for(const k of COLLECTIONS){if(!Array.isArray(data[k]))throw Error('Coleção ausente ou inválida: '+k);payload[k]=data[k];}
 for(const k of OBJECTS){const v=data[k]??{};if(!plain(v))throw Error('Estrutura inválida: '+k);payload[k]=v;}
 const snapshot=JSON.parse(JSON.stringify(payload));
 return {format:BACKUP_FORMAT,schema:BACKUP_SCHEMA,createdAt:now.toISOString(),data:snapshot};
}
export function inventory(snapshot){if(snapshot?.format!==BACKUP_FORMAT||snapshot.schema!==BACKUP_SCHEMA)throw Error('Formato não reconhecido.');return Object.fromEntries([...COLLECTIONS,...OBJECTS].map(k=>[k,Array.isArray(snapshot.data[k])?snapshot.data[k].length:Object.keys(snapshot.data[k]).length]));}
export function validateSnapshot(s){
 if(s?.format!==BACKUP_FORMAT||s.schema!==BACKUP_SCHEMA||!Number.isFinite(Date.parse(s.createdAt)))throw Error('Backup incompatível.');
 const clean=prepareSnapshot(s.data,new Date(s.createdAt));
 for(const k of COLLECTIONS){const ids=new Set();for(const r of clean.data[k]){if(!plain(r)||typeof r.id!=='string'||!r.id||ids.has(r.id))throw Error('Registro inválido ou duplicado: '+k);ids.add(r.id);}}
 if(s.ownerScope!==undefined){if(typeof s.ownerScope!=='string'||!s.ownerScope)throw Error('Origem inválida.');clean.ownerScope=s.ownerScope;}
 return clean;
}

// Account binding is inside the authenticated encrypted snapshot, never in its public header.
export function bindBackup(snapshot,scope){return {...snapshot,ownerScope:scope};}
export function checkBackupOwner(snapshot,scope){if(snapshot.ownerScope!==undefined&&snapshot.ownerScope!==scope)throw Error('Backup pertence a outra conta ou empresa.');return snapshot.ownerScope===scope;}
export function checkFinancialRestore(current,next){
 const money=n=>Number.isSafeInteger(n)&&n>=0;
 const monthly=new Map(next.monthly.map(r=>[r.id,r]));const payments=new Map(next.payments.map(p=>[p.id,p]));const numbers=new Set(),active=new Set();
 for(const p of next.payments){if(!money(p.amount)||!Array.isArray(p.allocations))throw Error('Pagamento inválido no backup.');const ids=new Set();for(const a of p.allocations){if(ids.has(a.id)||!money(a.paid)||!money(a.discount)||!monthly.has(a.id)||monthly.get(a.id).guardianId!==p.guardianId)throw Error('Vínculo financeiro inválido no backup.');ids.add(a.id);}}
 for(const r of next.receipts){if(!payments.has(r.paymentId)||!money(r.amount)||r.amount!==payments.get(r.paymentId).amount)throw Error('Recibo sem pagamento correspondente.');if(r.number){if(numbers.has(r.number))throw Error('Número de recibo duplicado.');numbers.add(r.number);}if(!r.cancelled){if(active.has(r.paymentId))throw Error('Recibos ativos duplicados.');active.add(r.paymentId);}}
 // A restore must not silently roll back issued receipts or their original artwork.
 const canonical=x=>Array.isArray(x)?x.map(canonical):x&&typeof x==='object'?Object.fromEntries(Object.keys(x).sort().map(k=>[k,canonical(x[k])])):x;
 const eq=(a,b)=>JSON.stringify(canonical(a))===JSON.stringify(canonical(b));
 for(const r of current.receipts){const n=next.receipts.find(x=>x.id===r.id);if(!n||!eq(r,n)||!eq(current.receiptArt?.[r.id],next.receiptArt?.[r.id]))throw Error('Restauração alteraria recibo histórico. Operação bloqueada.');}
 for(const p of current.payments){if(!payments.has(p.id)||!eq(p,payments.get(p.id)))throw Error('Restauração alteraria pagamento existente. Operação bloqueada.');}
}
