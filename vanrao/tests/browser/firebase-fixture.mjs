// Servido apenas pelo servidor de testes local; nenhum SDK ou serviço externo.
import {saveRemoteKey} from '../core/remote-key-store.js';
import {defaultTurns} from '../core/registry.js';
const user={uid:'synthetic-user',displayName:'Operador Fictício',emailVerified:true,providerData:[{providerId:'google.com'}]};
const company='demo-vanrao',keyId='synthetic-key';
const empty={schools:[],guardians:[],students:[],turns:defaultTurns(),monthly:[],payments:[],receipts:[],expenses:[],issuers:[],vehicles:[],maintenance:[],routes:[]};
let head={revision:1,lastOp:'synthetic-initial',payload:JSON.stringify(empty),keyEnvelope:{keyId}};
export async function prepare(){}
export function observe(next){next(user);}
export async function readAccess(){return {grant:{active:true,companyId:company},company:{active:true}};}
export async function cryptoStatus(){const key=await crypto.subtle.generateKey({name:'AES-GCM',length:256},false,['encrypt','decrypt']);await saveRemoteKey(company,user.uid,keyId,key);return {ready:true,active:true,keyId};}
export async function readRegistry(){return head;}
export async function commitRegistry(_company,_uid,op){if(op.base!==head.revision)return 'conflict';head={revision:op.base+1,lastOp:op.id,payload:op.payload,keyEnvelope:{keyId}};return 'created';}
export async function readDemo(){return {revision:0,value:0};}
export async function logout(){}
