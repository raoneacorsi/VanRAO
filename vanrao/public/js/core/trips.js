export function onboard(t){const s=new Set();for(const e of t.log){if(e.result==='board')s.add(e.id);if(e.result==='drop')s.delete(e.id);}return s;}
// Preserve the original event sequence and index-aligned audit log.
export function advanceAbsent(t,at=new Date().toISOString()){
 const log=[...t.log], aboard=onboard(t);
 while(log.length<t.events.length){const e=t.events[log.length];
  if(e.action!=='drop'||aboard.has(e.id)||!log.some(x=>x.id===e.id&&x.action==='pick'&&x.result==='absent'))break;
  log.push({...e,result:'skip',automatic:true,at});
 }
 return log.length===t.log.length?t:{...t,log};
}
export function nextEvent(t){const a=advanceAbsent(t);return a.events[a.log.length];}
export function undoRecord(t){const log=[...t.log];while(log.at(-1)?.automatic)log.pop();log.pop();return {...t,log};}
export function record(t,result,at=new Date().toISOString()){t=advanceAbsent(t,at);const e=nextEvent(t);if(!e||t.finished)throw Error('Viagem encerrada.');const aboard=onboard(t);const allowed=e.action==='pick'?['board','absent']:e.action==='drop'?(aboard.has(e.id)?['drop']:['skip']):['visit'];if(!allowed.includes(result))throw Error('Ação inválida.');if(result==='board'&&aboard.size>=t.capacity)throw Error('Capacidade atingida.');return advanceAbsent({...t,log:[...t.log,{...e,result,at}]},at);}
export function finish(t,checked){t=advanceAbsent(t);if(nextEvent(t)||onboard(t).size||!checked)throw Error('Conclua as paradas e confira fisicamente a van.');return {...t,finished:new Date().toISOString()};}
export function makeTrip(route,vehicle,data,day){const events=[];for(const p of route.stops){if(!p.events.length){events.push({action:'visit',name:p.title,garage:p.garage||p.key?.split(':')[1],address:(p.garage||p.key?.startsWith('garage:'))?(data.issuers?.[0]?.garage||p.addr):p.addr});continue;}for(const e of p.events){const s=data.students.find(x=>x.id===e.id);if(!s?.active||s.deleted||!s.days?.includes(day))continue;events.push({...e,stopKey:p.key,schoolStop:p.key?.startsWith('school:'),name:s.name,address:p.addr,school:data.schools.find(x=>x.id===s.school)?.name||''});}}if(!events.some(e=>e.action==='pick'))throw Error('Nenhum embarque previsto para hoje.');const aboard=new Set();for(const e of events){if(e.action==='pick'){if(aboard.has(e.id))throw Error('Embarque duplicado.');aboard.add(e.id);if(aboard.size>vehicle.capacity)throw Error('Rota excede a capacidade.');}if(e.action==='drop'&&!aboard.delete(e.id))throw Error('Ordem inválida.');}if(aboard.size)throw Error('Há alunos sem desembarque.');return {name:route.name,routeId:route.id,vehicle:vehicle.name,capacity:vehicle.capacity,started:new Date().toISOString(),events,log:[],active:true};}

export function garageEvent(e){return e?.action==='visit'&&e.name==='Garagem';}
export function tripProgress(t){return {total:t.events.filter(e=>!garageEvent(e)).length,done:t.log.filter(e=>!garageEvent(e)).length};}
export function schoolEvent(e,data){return !!e&&(e.schoolStop??(e.action==='drop'&&data.schools.some(s=>s.name===e.school&&schoolAddress(s.address)===e.address)));}
function schoolAddress(a){if(typeof a==='string')return a;return [a?.street,a?.number,a?.complement,a?.district,a?.city,a?.uf].filter(Boolean).join(', ');}
export function itinerary(t,data){t=advanceAbsent(t);const groups=[];const aboard=onboard(t);for(const [i,e] of t.events.entries()){const school=schoolEvent(e,data),key=school?(e.stopKey||e.school+'|'+e.address+'|'+e.action):null;let g=groups.at(-1);if(!key||g?.key!==key){g={key,school,events:[],start:i,name:school?e.school:e.name,address:e.address};groups.push(g);}g.events.push({event:e,index:i});}return groups.map(g=>({...g,done:g.events.every(x=>x.index<t.log.length),current:g.events.some(x=>x.index===t.log.length),count:g.events.filter(({event,index})=>event.action==='drop'&&(index<t.log.length?t.log[index].result==='drop':aboard.has(event.id)||t.events.slice(t.log.length,index).some(x=>x.id===event.id&&x.action==='pick'))).length})).filter(g=>!(g.school&&g.events.every(x=>x.event.action==='drop')&&g.count===0));}
