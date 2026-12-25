import assert from 'node:assert/strict';
import {applyMonthlyCredit,financeTotals,monthlyExcess,balance} from '../public/js/core/payments.js';
import {recurringDue} from '../public/js/core/budget.js';
const d={monthly:[{id:'a',guardianId:'g',month:'2027-01',due:'2027-01-10',cents:30000}],payments:[{id:'p',guardianId:'g',date:'2026-12-25',amount:5000,allocations:[]}],expenses:[]};
assert.equal(applyMonthlyCredit(d,'2027-01','2026-12-25'),0);assert.equal(applyMonthlyCredit(d,'2027-01','2027-01-01'),1);assert.equal(balance(d,d.monthly[0]).due,25000);assert.equal(financeTotals(d,'2027-01','2027-01-01').paid,5000);assert.equal(financeTotals(d,'2027-01','2027-01-01').received,0);assert.equal(monthlyExcess(d,'2027-01'),0);assert.equal(applyMonthlyCredit(d,'2027-01','2027-01-01'),0);
const e={id:'e',date:'2027-01-30',recurringTemplate:true,cancelled:true,frequency:'Diária',endMode:'Quantidade',count:4};assert.equal(recurringDue({expenses:[e]},'2027-02').length,2);assert.equal(recurringDue({expenses:[{...e,frequency:'Mensal',endMode:'Sem término'}]},'2027-02')[0].due,'2027-02-28');console.log('9 novos testes aprovados');
