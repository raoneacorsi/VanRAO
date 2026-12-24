import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
const src=await readFile(new URL('../public/js/core/access.js',import.meta.url),'utf8');
const {allowed}=await import('data:text/javascript;base64,'+Buffer.from(src).toString('base64'));
const user={email:'raoneacorsi@gmail.com',emailVerified:true,providerData:[{providerId:'google.com'}]};
assert.equal(allowed(user),true);assert.equal(allowed(null),false);assert.equal(allowed({...user,email:'other@example.com'}),false);assert.equal(allowed({...user,emailVerified:false}),false);assert.equal(allowed({...user,providerData:[]}),false);console.log('PASS access policy');
