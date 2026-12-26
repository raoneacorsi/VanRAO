import {mergeCompletedTrips} from './trip-sync.js';
// Conservative three-way merge: independent registry changes only.
const keys=['schools','guardians','students','turns','monthly','payments','receipts','expenses','issuers','vehicles','maintenance','routes'];
const canonical=x=>Array.isArray(x)?x.map(canonical):x&&typeof x==='object'?Object.fromEntries(Object.keys(x).sort().map(k=>[k,canonical(x[k])])):x;
const eq=(a,b)=>JSON.stringify(canonical(a))===JSON.stringify(canonical(b));
export function mergeRegistry(base,local,remote,choices=null,conflicts=[]){
 try{const [b,l,r]=[base,local,remote].map(JSON.parse);const out={};
 for(const k of keys){if(![b,l,r].every(x=>Array.isArray(x[k])))return null;
 if(!['schools','guardians','students','turns','vehicles'].includes(k)){if(!eq(b[k],l[k])||!eq(b[k],r[k]))return null;out[k]=r[k];continue;}
 const maps=[b,l,r].map(x=>new Map(x[k].map(y=>[y.id,y])));if(maps.some((m,i)=>m.size!==[b,l,r][i][k].length||m.has(undefined)))return null;
 out[k]=[];for(const id of new Set([...maps[2].keys(),...maps[1].keys(),...maps[0].keys()])){const [a,c,d]=maps.map(m=>m.get(id));const clash=!eq(a,c)&&!eq(a,d)&&!eq(c,d);if(clash&&!['schools','guardians'].includes(k))return null;const token=JSON.stringify([k,id]);let v=eq(a,c)?d:c;if(clash){conflicts.push({token,kind:k,local:c??null,remote:d??null});if(!choices||!['local','remote'].includes(choices[token]))return null;v=choices[token]==='local'?c:d;}if(!eq(a,v)&&(!v||v.deleted||v.active===false))return null;if(!eq(a,v)&&k==='students'&&a&&Object.keys({...a,...v}).some(f=>!['name','rev','notes'].includes(f)&&!eq(a[f],v[f])))return null;if(!eq(a,v)&&k==='vehicles'&&a&&Object.keys({...a,...v}).some(f=>!['name','model','year','plate','capacity','rev'].includes(f)&&!eq(a[f],v[f])))return null;if(v)out[k].push(v);}
 }
 const ids=(k,id)=>out[k].some(x=>x.id===id&&!x.deleted);
 for(const s of out.students)if(!s.deleted&&(!ids('schools',s.school)||!ids('guardians',s.guardian)||!ids('turns',s.turn)))return null;
 for(const k of ['vehicles','turns']){const field=k==='vehicles'?'plate':'name';const vals=out[k].map(x=>String(x[field]??'').trim().toUpperCase());if(vals.some(x=>!x)||new Set(vals).size!==vals.length)return null;}
 for(const v of out.vehicles)if(!v.name?.trim()||!Number.isInteger(v.capacity)||v.capacity<1||!Number.isFinite(v.odometer)||v.odometer<0)return null;
 const trips=mergeCompletedTrips(b.trips??[],l.trips??[],r.trips??[]);if(trips.length)out.trips=trips;return out;}catch{return null;}
}

export function conflictPreview(base,local,remote){const conflicts=[];const choices=new Proxy({}, {get:()=> 'local'});const candidate=mergeRegistry(base,local,remote,choices,conflicts);return candidate&&conflicts.length?conflicts:null;}
