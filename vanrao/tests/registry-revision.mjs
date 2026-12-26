import assert from 'node:assert/strict';
import {reconcileEncryptedRevision as fix} from '../public/js/core/registry-revision.js';
const base=()=>({revision:244,baseline:'old',pending:{base:244,id:'old-id',payload:'new'}});
const head={revision:245,payload:'old',keyEnvelope:{keyId:'key'},lastOp:'migration'};
let m=base();assert.equal(fix(m,head,()=> 'new-id'),true);assert.deepEqual(m,{revision:245,baseline:'old',pending:{base:245,id:'new-id',payload:'new'}});
for(const h of [{...head,payload:'other'},{...head,revision:246},{...head,keyEnvelope:undefined},{...head,lastOp:'old-id'},{...head,revision:244}]){m=base();assert.equal(fix(m,h,()=>{throw Error('unexpected');}),false);assert.deepEqual(m,base());}
m=base();m.pending=null;assert.equal(fix(m,head,()=>{throw Error('unexpected');}),true);assert.equal(m.revision,245);assert.equal(m.pending,null);
m=base();m.pending.base=243;assert.equal(fix(m,head,()=> 'x'),false);
console.log('8 cenários de reconciliação aprovados');
