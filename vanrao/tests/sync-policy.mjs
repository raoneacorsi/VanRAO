import assert from 'node:assert/strict';
import {decide,nextState} from '../public/js/core/sync.js';
const op={uid:'a',base:0,value:1};
assert.equal(decide(null,op),'create');assert.equal(decide(op,op),'duplicate');assert.equal(decide({...op,uid:'b'},op),'conflict');assert.deepEqual(nextState(0,op),{revision:1,value:1});assert.equal(nextState(1,op),null);console.log('5 policy checks passed');
