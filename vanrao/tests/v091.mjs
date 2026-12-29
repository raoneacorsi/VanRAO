import {fleet} from './browser/fleet.mjs';
import assert from 'node:assert/strict';
import {bindVehicles,kmHistory} from '../public/js/modules/vehicles.js';
const v={id:'v',name:'Teste',plate:'ABC1D23',model:'Modelo',year:2020,capacity:15,odometer:100,active:true};const d={vehicles:[v],expenses:[{id:'e',vehicleId:'v',category:'Combustível',name:'Diesel',date:'2026-12-01',cents:10000,liters:20,odometer:100,fuelType:'Diesel S10',station:'Posto teste'}],maintenance:[],trips:[{vehicleId:'v',finished:'2026-12-01',started:'2026-12-01',gpsMeters:2000}]};
const html=await fleet(d,true);assert.equal((html.match(/data-fleet-tab=/g)||[]).length,8);assert.match(html,/<span>ABC<\/span><span>1D23<\/span>/);assert.match(html,/Total filtrado/);assert.match(html,/Diesel S10/);assert.match(html,/Posto teste/);assert.match(kmHistory(d,v,d.expenses,'2026-12'),/mês: 2 km/);assert.equal(d.expenses.length,1);console.log('v0.9.1: renderização e quilometragem aprovadas');
