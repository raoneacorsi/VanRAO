import assert from 'node:assert/strict';
import {fleetMetrics} from '../public/js/core/budget.js';
const e=(date,odometer,liters,fullTank,cents=10000)=>({date,odometer,liters,fullTank,cents,vehicleId:'v',category:'Combustível'});
const d={vehicles:[{id:'v',odometerHistory:[]}],expenses:[e('2026-12-01',1000,50,true),e('2026-12-10',1200,20,false),e('2026-12-20',1600,55,true),e('2027-01-01',99999,50,true)]};
let m=fleetMetrics(d,'2026-12','2026-12-26')[0];assert.equal(m.distance,600);assert.equal(m.kmPerLiter,8);assert.equal(m.costPerKm,50);
d.expenses.push(e('2026-12-21',900,10,false));m=fleetMetrics(d,'2026-12','2026-12-26')[0];assert.equal(m.distance,0);assert.equal(m.costPerKm,null);assert.equal(m.inconsistent,true);
console.log('6 assertions passed');
