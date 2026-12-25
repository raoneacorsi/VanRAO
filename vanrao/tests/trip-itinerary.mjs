import assert from 'node:assert/strict';
import {makeTrip,record,finish,itinerary,tripProgress,nextEvent,undoRecord} from '../public/js/core/trips.js';
const data={students:['a','b'].map(id=>({id,name:id,active:true,days:[0],school:'s'})),schools:[{id:'s',name:'Escola',address:'Rua 1'}],issuers:[{garage:'Rua 0'}]};
const route={id:'r',name:'Rota',stops:[{key:'garage:start',title:'Garagem',events:[]},{key:'home:a',addr:'A',events:[{id:'a',action:'pick'}]},{key:'home:b',addr:'B',events:[{id:'b',action:'pick'}]},{key:'school:s:drop',addr:'Rua 1',events:[{id:'a',action:'drop'},{id:'b',action:'drop'}]},{key:'garage:end',title:'Garagem',events:[]}]};
let t=makeTrip(route,{name:'Van',capacity:2},data,0);assert.equal(itinerary(t,data).length,5);assert.equal(itinerary(t,data)[3].count,2);t=record(t,'visit');assert.deepEqual(tripProgress(t),{total:4,done:0});t=record(t,'board');t=record(t,'absent');assert.equal(itinerary(t,data)[3].count,1);assert.throws(()=>finish(t,true));t=record(t,'drop');assert.equal(t.log.at(-1).automatic,true);assert.equal(itinerary(t,data)[3].count,1);t=record(t,'visit');assert.deepEqual(tripProgress(t),{total:4,done:4});assert.throws(()=>finish(t,false));assert.ok(finish(t,true).finished);console.log('9 verificações de itinerário aprovadas');

let absent=makeTrip(route,{name:'Van',capacity:2},data,0);
absent=record(absent,'visit');absent=record(absent,'absent');assert.equal(itinerary(absent,data).find(g=>g.school).count,1);
absent=record(absent,'absent');assert.equal(itinerary(absent,data).some(g=>g.school),false);assert.equal(nextEvent(absent).garage,'end');assert.equal(absent.log.filter(x=>x.automatic).length,2);
absent=undoRecord(absent);assert.equal(nextEvent(absent).id,'b');assert.equal(itinerary(absent,data).find(g=>g.school).count,1);
absent=record(absent,'board');assert.equal(nextEvent(absent).id,'b');absent=record(absent,'drop');absent=record(absent,'visit');assert.throws(()=>finish(absent,false));assert.ok(finish(absent,true).finished);assert.equal(route.stops[3].events.length,2);console.log('Cenários de ausência e desfazer aprovados');
