import assert from 'node:assert/strict';
import {updateFutureCharges} from '../public/js/core/monthly.js';
import {credit} from '../public/js/core/payments.js';
const old={id:'s',cents:15000,due:10},next={...old,cents:18000,due:31};
const d={monthly:['2026-12','2027-01','2027-02'].map(month=>({id:month,month,studentId:'s',cents:15000,due:month+'-10'})),payments:[]};
updateFutureCharges(d,old,next,'2026-12');assert.equal(d.monthly[0].cents,15000);assert.equal(d.monthly[1].cents,18000);assert.equal(d.monthly[2].due,'2027-02-28');
d.payments.push({guardianId:'g',amount:20000,allocations:[{id:'2027-01',paid:18000}]});assert.equal(credit(d,'g'),2000);assert.throws(()=>updateFutureCharges(d,next,{...next,cents:10000},'2026-12',true));assert.throws(()=>updateFutureCharges(d,next,{...next,cents:20000},'2026-12'));updateFutureCharges(d,next,{...next,cents:20000},'2026-12',true);assert.equal(d.monthly[1].cents,20000);
console.log('7 assertions passed');
