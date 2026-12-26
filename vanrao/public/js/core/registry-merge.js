// Conservative three-way merge: only independent school/guardian changes.
const keys=['schools','guardians','students','turns','monthly','payments','receipts','expenses','issuers','vehicles','maintenance','routes'];
const canonical=x=>Array.isArray(x)?x.map(canonical):x&&typeof x==='object'?Object.fromEntries(Object.keys(x).sort().map(k=>[k,canonical(x[k])])):x;
const eq=(a,b)=>JSON.stringify(canonical(a))===JSON.stringify(canonical(b));
export function mergeRegistry(base,local,remote){
 try{const [b,l,r]=[base,local,remote].map(JSON.parse);const out={};
 for(const k of keys){if(![b,l,r].every(x=>Array.isArray(x[k])))return null;
 if(!['schools','guardians'].includes(k)){if(!eq(b[k],l[k])||!eq(b[k],r[k]))return null;out[k]=r[k];continue;}
 const maps=[b,l,r].map(x=>new Map(x[k].map(y=>[y.id,y])));if(maps.some((m,i)=>m.size!==[b,l,r][i][k].length||m.has(undefined)))return null;
 out[k]=[];for(const id of new Set([...maps[2].keys(),...maps[1].keys(),...maps[0].keys()])){const [a,c,d]=maps.map(m=>m.get(id));if(!eq(a,c)&&!eq(a,d)&&!eq(c,d))return null;const v=eq(a,c)?d:c;if(!eq(a,v)&&(!v||v.deleted||v.active===false))return null;if(v)out[k].push(v);}
 }
 return out;}catch{return null;}
}
