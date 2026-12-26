import assert from 'node:assert/strict';
import {prepareSnapshot,inventory,COLLECTIONS,OBJECTS} from '../public/js/core/backup-format.js';
const data=Object.fromEntries([...COLLECTIONS.map(k=>[k,[]]),...OBJECTS.map(k=>[k,{}])]);
data.students.push({id:'test'});data.vehicles.push({id:'v',tires:[{id:'t'}]});data.photos.test='synthetic';data._sync={pending:'excluded'};
const s=prepareSnapshot(data,new Date('2026-01-01T00:00:00Z'));
assert.equal(s.schema,1);assert.equal(inventory(s).students,1);assert.equal(inventory(s).photos,1);assert.equal(s.data.vehicles[0].tires[0].id,'t');assert.ok(!('_sync' in s.data));data.students[0].id='changed';assert.equal(s.data.students[0].id,'test');assert.throws(()=>prepareSnapshot({...data,unknown:[]}));assert.throws(()=>prepareSnapshot({...data,students:null}));assert.throws(()=>prepareSnapshot({...data,photos:[]}));assert.throws(()=>inventory({...s,schema:2}));console.log('backup-format: 10 assertions passed');
