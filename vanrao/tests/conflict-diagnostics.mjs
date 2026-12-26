import assert from 'node:assert/strict';
import {describeConflict} from '../public/js/core/conflict-diagnostics.js';
const b=Object.fromEntries('schools guardians students turns monthly payments receipts expenses issuers vehicles maintenance routes trips'.split(' ').map(k=>[k,[]]));
const l=structuredClone(b),r=structuredClone(b);l.monthly=[{id:'secret-id',cents:100,createdAt:'a',name:'secret-name'}];r.monthly=[{...l.monthly[0],createdAt:'b'}];r.payments=[{id:'private-payment'}];
const report=()=>describeConflict(...[b,l,r].map(JSON.stringify));
assert.match(report(),/Mensalidades: celular \+1/);assert.match(report(),/Novas iguais exceto criação: 1/);assert.match(report(),/Pagamentos: celular \+0/);assert.doesNotMatch(report(),/secret|private-payment/);assert.match(report(),/bloqueada/);l.monthly.push(l.monthly[0]);assert.match(report(),/duplicados/);assert.match(describeConflict('bad','{}','{}'),/indisponível/);console.log('7 diagnostic checks passed');
