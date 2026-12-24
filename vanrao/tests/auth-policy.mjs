import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
const src=await readFile(new URL('../public/js/core/access.js',import.meta.url),'utf8');
const {allowed}=await import('data:text/javascript;base64,'+Buffer.from(src).toString('base64'));
const u={emailVerified:true,providerData:[{providerId:'google.com'}]},g={active:true,companyId:'demo'},c={active:true};
assert.equal(allowed(u,g,c),true);
for(const args of [[null,g,c],[u,undefined,c],[u,{...g,active:false},c],[u,g,undefined],[u,g,{active:false}],[u,{...g,companyId:'a/b'},c],[{...u,emailVerified:false},g,c],[{...u,providerData:[]},g,c]])assert.equal(allowed(...args),false);
console.log('PASS: 9 access cases');
