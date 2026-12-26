import {mergeRegistry} from './registry-merge.js';
const modules={schools:'Escolas',guardians:'Responsáveis',students:'Alunos',turns:'Turnos',monthly:'Mensalidades',payments:'Pagamentos',receipts:'Recibos',expenses:'Despesas',issuers:'Empresa',vehicles:'Veículos',maintenance:'Manutenção',routes:'Rotas',trips:'Histórico'};
const fields=new Set('id month studentId studentName guardianId guardianName cents due status createdAt updatedAt rev name active deleted notes school guardian turn amount date method events allocations number paymentId plate capacity odometer'.split(' '));
const canonical=x=>Array.isArray(x)?x.map(canonical):x&&typeof x==='object'?Object.fromEntries(Object.keys(x).sort().map(k=>[k,canonical(x[k])])):x;
const eq=(a,b)=>JSON.stringify(canonical(a))===JSON.stringify(canonical(b));
// Only counts and allowlisted schema field names leave this function; never IDs or values.
export function describeConflict(base,local,remote){
 try{
  const states=[base,local,remote].map(JSON.parse), lines=[];
  for(const [key,label] of Object.entries(modules)){
   const rows=states.map(s=>key==='trips'?(s[key]??[]):s[key]);
   if(rows.some(a=>!Array.isArray(a))){lines.push(`${label}: formato incompatível`);continue;}
   const maps=rows.map(a=>new Map(a.map(x=>[x.id,x])));
   if(maps.some((m,i)=>m.size!==rows[i].length||m.has(undefined))){lines.push(`${label}: identificadores ausentes ou duplicados`);continue;}
   const counts=[[0,0,0],[0,0,0]], changedFields=new Set(), clashes=new Set();let overlap=0,equivalent=0,monthlyEquivalent=0;
   for(const id of new Set(maps.flatMap(m=>[...m.keys()]))){
    const [b,l,r]=maps.map(m=>m.get(id));
    for(const [i,v] of [l,r].entries())if(!eq(b,v)){counts[i][!b?0:!v||(!b.deleted&&v.deleted)?2:1]++;for(const f of Object.keys({...b,...v}))if(!eq(b?.[f],v?.[f]))changedFields.add(fields.has(f)?f:'outros campos');}
    if(!eq(b,l)&&!eq(b,r)){overlap++;if(eq(l,r))equivalent++;else {for(const f of Object.keys({...l,...r}))if(!eq(l?.[f],r?.[f]))clashes.add(fields.has(f)?f:'outros campos');if(key==='monthly'&&!b&&l&&r){const {createdAt:a,...left}=l,{createdAt:c,...right}=r;if(eq(left,right))monthlyEquivalent++;}}}
   }
   if(!counts.flat().some(Boolean))continue;
   lines.push(`${label}: celular +${counts[0][0]} / ~${counts[0][1]} / -${counts[0][2]}; remoto +${counts[1][0]} / ~${counts[1][1]} / -${counts[1][2]}. Coincidentes: ${overlap}; iguais: ${equivalent}.${key==='monthly'?` Novas iguais exceto criação: ${monthlyEquivalent}.`:''} Campos alterados: ${[...changedFields].sort().join(', ')||'—'}. Campos divergentes: ${[...clashes].sort().join(', ')||'—'}.`);
  }
  return ['Legenda: + criado, ~ alterado, - excluído.',...lines,`Conciliação automática simulada: ${mergeRegistry(base,local,remote)?'candidata disponível (não gravada)':'bloqueada'}.`].join('\n');
 }catch{return 'Comparação indisponível: formato inválido.';}
}
