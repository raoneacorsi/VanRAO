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
 return clean;
}
