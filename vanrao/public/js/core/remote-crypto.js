import {encryptCompanyRecord,decryptCompanyRecord} from './company-crypto.js';
// Explicit opt-in adapter; never falls back to plaintext. Activation requires key lifecycle and rules.
export function encryptedRegistryCodec({key,company,uid,keyId}){
 if(!key||key.extractable||key.algorithm?.name!=='AES-GCM'||key.algorithm.length!==256||!company||!uid||!keyId)throw Error('Chave ou contexto indisponível');
 const record='registryDemo/'+uid;
 return {
 async encode(op){if(!Number.isSafeInteger(op.base)||op.base<0||typeof op.id!=='string'||typeof op.payload!=='string')throw Error('Operação inválida');const envelope=await encryptCompanyRecord(key,company,keyId,record,op.base+1,{id:op.id,payload:op.payload});const payload=JSON.stringify(envelope);if(new TextEncoder().encode(payload).length>600000)throw Error('Registro criptografado excede o limite; sincronização não realizada');return {...op,payload};},
 async decode(head){if(head.revision===0&&head.payload===undefined)return head;if(!Number.isSafeInteger(head.revision)||head.revision<1||typeof head.payload!=='string')throw Error('Registro inválido');const value=await decryptCompanyRecord(key,company,keyId,record,head.revision,JSON.parse(head.payload));if(value.id!==head.lastOp||typeof value.payload!=='string')throw Error('Registro adulterado');return {...head,payload:value.payload};}
 };
}
export function encryptedRegistryTransport(api,context){const codec=encryptedRegistryCodec(context);return {async readRegistry(company,uid){if(company!==context.company||uid!==context.uid)throw Error('Escopo inválido');return codec.decode(await api.readRegistry(company,uid));},async commitRegistry(company,uid,op){if(company!==context.company||uid!==context.uid)throw Error('Escopo inválido');const head=await api.readRegistry(company,uid);if(head.revision>0){const decoded=await codec.decode(head);if(decoded.lastOp===op.id&&decoded.revision===op.base+1&&decoded.payload===op.payload)return 'duplicate';}if(head.revision!==op.base)return 'conflict';return api.commitRegistry(company,uid,await codec.encode(op));}};}
