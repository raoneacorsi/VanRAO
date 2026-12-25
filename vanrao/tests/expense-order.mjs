import assert from 'node:assert/strict';
import {sortExpenses} from '../public/js/core/budget.js';
const rows=[{id:'a',date:'2026-12-25'},{id:'b',date:'2026-12-01',createdAt:'2026-12-26'},{id:'c',date:'2026-12-25',createdAt:'2026-12-25'},{id:'d',date:'2026-12-25',createdAt:'2026-12-26'}];
assert.deepEqual(sortExpenses(rows).map(x=>x.id),['d','c','a','b']);assert.equal(rows[0].id,'a');rows[1].date='2026-12-27';assert.equal(sortExpenses(rows)[0].id,'b');console.log('Ordenação de despesas aprovada');
