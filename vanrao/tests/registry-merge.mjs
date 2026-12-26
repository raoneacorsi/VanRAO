import assert from 'node:assert/strict';
import {mergeRegistry} from '../public/js/core/registry-merge.js';
const b=Object.fromEntries('schools guardians students turns monthly payments receipts expenses issuers vehicles maintenance routes'.split(' ').map(k=>[k,[]]));
const l=structuredClone(b),r=structuredClone(b);l.schools.push({id:'a',name:'A'});r.schools.push({id:'b',name:'B'});const m=()=>mergeRegistry(...[b,l,r].map(JSON.stringify));assert.equal(m().schools.length,2);r.schools=[{id:'a',name:'B'}];assert.equal(m(),null);r.schools=[{id:'b',name:'B'}];r.payments.push({id:'p'});assert.equal(m(),null);r.payments=[];l.schools[0].deleted=true;assert.equal(m(),null);console.log('4 tests passed');
