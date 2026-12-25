import assert from 'node:assert/strict';
import {futureReceipts} from '../public/js/core/payments.js';
import {render,renderCompany,renderOperation} from '../public/js/modules/settings.js';
const d={monthly:[{id:'a',month:'2026-12'},{id:'b',month:'2027-01'},{id:'c',month:'2027-02'}],payments:[{date:'2026-12-25',amount:300,allocations:[{id:'a',paid:100},{id:'b',paid:150},{id:'c',paid:100}]},{date:'2026-12-25',amount:100,voided:true,allocations:[{id:'b',paid:100}]},{date:'2026-12-25',amount:0,allocations:[{id:'c',paid:100}]}]};
assert.deepEqual(futureReceipts(d,'2026-12'),[['2027-01',150],['2027-02',50]]);
assert.deepEqual(futureReceipts(d,'2027-01'),[]);
assert(!render().includes('issuerForm'));assert(!render().includes('turnRegistry'));assert(render().includes('settingsLogout'));assert(renderCompany().includes('issuerForm'));assert(renderOperation().includes('turnRegistry'));
console.log('PASS: antecipações e separação de configurações');
