import assert from 'node:assert/strict';
import {webcrypto} from 'node:crypto';
if(!globalThis.crypto)globalThis.crypto=webcrypto;
import {registrySizing,encryptedRegistryCodec} from '../public/js/core/remote-crypto.js';
const key=await crypto.subtle.generateKey({name:'AES-GCM',length:256},false,['encrypt','decrypt']);
const codec=encryptedRegistryCodec({key,company:'demo',uid:'fake',keyId:crypto.randomUUID()});
for(const n of [2,15000]){const payload=JSON.stringify({students:Array.from({length:n},(_,i)=>({id:i,name:'Fictício'}))});const d=await registrySizing(payload);const op={base:0,id:crypto.randomUUID(),payload};const actual=await codec.encode(op);assert.equal(d.estimatedEncryptedBytes,new TextEncoder().encode(actual.payload).length);assert.equal(d.remainingBytes,600000-d.estimatedEncryptedBytes);assert.equal((await codec.decode({revision:1,lastOp:op.id,payload:actual.payload})).payload,payload);assert.ok(d.moduleSizes.includes('Cadastros:'));}console.log('8 verificações aprovadas');
