import {mergeCompletedTrips} from './trip-sync.js';
// Conservative three-way merge: independent registry changes only.
const keys=['schools','guardians','students','turns','monthly','payments','receipts','expenses','issuers','vehicles','maintenance','routes'];
const canonical=x=>Array.isArray(x)?x.map(canonical):x&&typeof x==='object'?Object.fromEntries(Object.keys(x).sort().map(k=>[k,canonical(x[k])])):x;
const eq=(a,b)=>JSON.stringify(canonical(a))===JSON.stringify(canonical(b));
// Only pristine generated charges can be reconciled automatically. Existing
// charges, payment allocations and receipt history must never be rewritten.
function mergeGeneratedMonthly(base,local,remote,students,guardians){
 const maps=[base,local,remote].map(rows=>new Map(rows.map(row=>[row.id,row])));
 if(maps.some((m,i)=>m.size!==[base,local,remote][i].length||m.has(undefined)))throw Error('Mensalidades duplicadas');
 for(const row of base)if(!eq(row,maps[1].get(row.id))||!eq(row,maps[2].get(row.id)))throw Error('Mensalidade existente alterada');
 const fields=['id','month','studentId','studentName','guardianId','guardianName','cents','due','status','createdAt'];
 const pristine=row=>row&&Object.keys(row).length===fields.length&&fields.every(k=>Object.hasOwn(row,k))&&/^\d{4}-(0[1-9]|1[0-2])$/.test(row.month)&&row.id===`${row.month}:${row.studentId}`&&Number.isSafeInteger(row.cents)&&row.cents>=0&&row.status===(row.cents?'open':'exempt')&&typeof row.due==='string'&&row.due.startsWith(row.month+'-')&&Number.isFinite(Date.parse(row.createdAt))&&students.some(s=>s.id===row.studentId&&!s.deleted&&s.guardian===row.guardianId)&&guardians.some(g=>g.id===row.guardianId&&!g.deleted);
 const result=new Map(maps[2]);
 for(const row of [...remote,...local]){
  if(maps[0].has(row.id))continue;
  if(!pristine(row))throw Error('Mensalidade não conciliável');
  const previous=result.get(row.id);
  if(previous){const {createdAt:a,...left}=previous;const {createdAt:b,...right}=row;if(!eq(left,right))throw Error('Mensalidades divergentes');}
  else result.set(row.id,row);
 }
 return [...result.values()];
}
export function mergeRegistry(base,local,remote,choices=null,conflicts=[]){
 try{const [b,l,r]=[base,local,remote].map(JSON.parse);const out={};
 for(const k of keys){if(![b,l,r].every(x=>Array.isArray(x[k])))return null;
 if(k==='monthly'){out[k]=eq(b[k],l[k])&&eq(b[k],r[k])?r[k]:mergeGeneratedMonthly(b[k],l[k],r[k],out.students,out.guardians);continue;}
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
