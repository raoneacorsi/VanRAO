import {createCompanyKey,recoverCompanyKey} from '../core/company-crypto.js';
import {encryptedRegistryCodec} from '../core/remote-crypto.js';
import {getRemoteKey,saveRemoteKey} from '../core/remote-key-store.js';
import { initializeApp } from "https://www.gstatic.com/firebasejs/11.10.0/firebase-app.js";
import { getAuth, GoogleAuthProvider, signInWithPopup, onAuthStateChanged, setPersistence, browserLocalPersistence, signOut } from "https://www.gstatic.com/firebasejs/11.10.0/firebase-auth.js";
const app = initializeApp({apiKey:"AIzaSyDwzJY7_2DIIu-lpk_DmytsYYN0r72RnQM",authDomain:"vanrao-52c19.firebaseapp.com",projectId:"vanrao-52c19",storageBucket:"vanrao-52c19.firebasestorage.app",messagingSenderId:"480307658978",appId:"1:480307658978:web:3007ff3713a2e954009ebb"});
const auth = getAuth(app);
export const prepare = () => setPersistence(auth,browserLocalPersistence);
export const observe = (next,error) => onAuthStateChanged(auth,next,error);
export const login = () => signInWithPopup(auth,new GoogleAuthProvider());
export const logout = () => signOut(auth);
export async function readAccess(uid) {
 const {getFirestore,doc,getDocFromServer}=await import('https://www.gstatic.com/firebasejs/11.10.0/firebase-firestore.js');
 const db=getFirestore(app);
 const grant=(await getDocFromServer(doc(db,'access',uid))).data();
 if(grant?.active!==true || typeof grant.companyId!=='string' || !/^[A-Za-z0-9_-]{1,80}$/.test(grant.companyId)) return {grant};
 const company=(await getDocFromServer(doc(db,'companies',grant.companyId))).data();
 return {grant,company};
}
const firestore=()=>import('https://www.gstatic.com/firebasejs/11.10.0/firebase-firestore.js');
export async function readDemo(company){const f=await firestore(),db=f.getFirestore(app);return (await f.getDocFromServer(f.doc(db,'companies',company,'syncDemo','counter'))).data()||{revision:0,value:0};}
export async function commitDemo(company,op){const f=await firestore(),db=f.getFirestore(app),head=f.doc(db,'companies',company,'syncDemo','counter'),receipt=f.doc(db,'companies',company,'syncOps',op.id);return f.runTransaction(db,async t=>{const old=await t.get(receipt);if(old.exists()){const r=old.data();return r.uid===op.uid&&r.base===op.base&&r.value===op.value?'duplicate':'conflict';}const h=(await t.get(head)).data()||{revision:0,value:0};if(h.revision!==op.base)return 'conflict';t.set(head,{revision:op.base+1,value:op.value,lastOp:op.id});t.set(receipt,{uid:op.uid,base:op.base,value:op.value});return 'created';});}

function sameEnvelope(a,b){if(a===b)return true;if(!a||!b)return false;const keys=Object.keys(a);return keys.length===Object.keys(b).length&&keys.every(k=>Object.hasOwn(b,k)&&a[k]===b[k]);}
function syncFailure(code){const e=Error('Conflito entre dispositivos. Dados locais preservados.');e.code=code;return e;}
async function registryRef(company,uid){if(auth.currentUser?.uid!==uid)throw Error('Sessão inválida');const f=await firestore(),db=f.getFirestore(app);return {f,db,ref:f.doc(db,'companies',company,'registryDemo',uid)};}
async function rawRegistry(company,uid){const {f,ref}=await registryRef(company,uid);return (await f.getDocFromServer(ref)).data()||{revision:0};}
async function codecFor(company,uid,h){const key=await getRemoteKey(company,uid,h.keyEnvelope.keyId);if(!key)throw Error('Criptografia ativa. Recupere a chave em Configurações → Dados → Segurança.');return encryptedRegistryCodec({key,company,uid,keyId:h.keyEnvelope.keyId});}
export async function cryptoStatus(company,uid){const h=await rawRegistry(company,uid);return {keyId:h.keyEnvelope?.keyId,active:!!h.keyEnvelope,ready:!!h.keyEnvelope&&!!await getRemoteKey(company,uid,h.keyEnvelope.keyId)};}
export async function recoverRegistry(company,uid,password){const h=await rawRegistry(company,uid);if(!h.keyEnvelope)throw Error('Criptografia não ativada');const key=await recoverCompanyKey(company,password,h.keyEnvelope);await encryptedRegistryCodec({key,company,uid,keyId:h.keyEnvelope.keyId}).decode(h);await saveRemoteKey(company,uid,h.keyEnvelope.keyId,key);}
export async function activateRegistry(company,uid,password){const {f,db,ref}=await registryRef(company,uid);const h=await rawRegistry(company,uid);if(h.keyEnvelope)throw Error('Já ativada. Recupere a chave.');const source=h.revision?h.payload:JSON.stringify({schools:[],guardians:[],students:[],turns:[['manha','Manhã'],['tarde','Tarde'],['noite','Noite'],['integral','Integral']].map(([id,name])=>({id,name,active:true,rev:1})),monthly:[],payments:[],receipts:[],expenses:[],issuers:[],vehicles:[],maintenance:[],routes:[]});const {key,envelope}=await createCompanyKey(company,password);const recovered=await recoverCompanyKey(company,password,envelope);const codec=encryptedRegistryCodec({key,company,uid,keyId:envelope.keyId});const op={base:h.revision,id:crypto.randomUUID(),payload:source};const encoded=await codec.encode(op);const next={revision:h.revision+1,lastOp:op.id,payload:encoded.payload,keyEnvelope:envelope};const verified=await encryptedRegistryCodec({key:recovered,company,uid,keyId:envelope.keyId}).decode(next);if(verified.payload!==source)throw Error('Verificação falhou');await saveRemoteKey(company,uid,envelope.keyId,key);await f.runTransaction(db,async t=>{const old=(await t.get(ref)).data()||{revision:0};if(old.keyEnvelope||old.revision!==h.revision||old.payload!==h.payload||old.lastOp!==h.lastOp)throw Error('Dados alterados. Sincronize e tente novamente.');t.set(ref,next);});}
export async function readRegistry(company,uid){const h=await rawRegistry(company,uid);if(!h.keyEnvelope)throw Error('Criptografia obrigatória.');return (await codecFor(company,uid,h)).decode(h);}
export async function commitRegistry(company,uid,op){const {f,db,ref}=await registryRef(company,uid);const h=await rawRegistry(company,uid);if(!h.keyEnvelope)throw Error('Criptografia obrigatória.');const codec=await codecFor(company,uid,h);const decoded=codec?await codec.decode(h):h;if(decoded.lastOp===op.id&&decoded.revision===op.base+1&&decoded.payload===op.payload)return 'duplicate';if(h.revision!==op.base)throw syncFailure('revision-mismatch');const encoded=codec?await codec.encode(op):op;return f.runTransaction(db,async t=>{const old=(await t.get(ref)).data()||{revision:0};if(old.revision!==h.revision||old.lastOp!==h.lastOp||old.payload!==h.payload||!sameEnvelope(old.keyEnvelope,h.keyEnvelope))throw syncFailure('transaction-head-changed');t.set(ref,{revision:op.base+1,lastOp:op.id,payload:encoded.payload,...(h.keyEnvelope?{keyEnvelope:h.keyEnvelope}:{}),...(old.photoEpoch!==undefined?{photoEpoch:old.photoEpoch,photoLast:old.photoLast}:{})});return 'created';});}

// Incremental photo reads; legacy documents are included in the initial full scan.
export async function synchronizePhotos(company,uid,data,check,head,readOnly=false){
 const h=head||await rawRegistry(company,uid);if(!h.keyEnvelope)return;
 const keyId=h.keyEnvelope.keyId,key=await getRemoteKey(company,uid,keyId);if(!key)throw Error('Recupere a chave antes de sincronizar imagens.');
 const {f,db,ref}=await registryRef(company,uid),col=f.collection(ref,'photos');
 const {mergePhotoCache,photoReadPlan}=await import('../core/photo-cache.js');
 const old=data._photoCache?.keyId===keyId?data._photoCache:null;
 const plan=photoReadPlan(old,h.photoEpoch);const cursor=old?.cursor;const query=plan!=='full'?(cursor?f.query(col,f.where('updatedAt','>=',new f.Timestamp(cursor.seconds,cursor.nanoseconds))):f.query(col,f.orderBy('updatedAt'))):col;
 const snap=plan==='skip'?null:await f.getDocsFromServer(query);check();
 const cache=mergePhotoCache(plan==='full'?null:old,keyId,(snap?.docs||[]).map(d=>{const x=d.data();return [d.id,{revision:x.revision,envelope:x.envelope},x.updatedAt?{seconds:x.updatedAt.seconds,nanoseconds:x.updatedAt.nanoseconds}:null];}));
 const {syncPhotos}=await import('../core/photo-sync.js');let writes=0;
 await syncPhotos({data,remote:Object.entries(cache.docs),key,company,uid,keyId,check,write:async(id,base,next)=>{if(readOnly)throw Error("Recuperação somente leitura.");check();await f.runTransaction(db,async t=>{const parent=(await t.get(ref)).data();const target=f.doc(col,id),previous=(await t.get(target)).data();if(parent?.keyEnvelope?.keyId!==keyId||(previous?.revision||0)!==base)throw syncFailure('transaction-head-changed');check();t.set(target,{...next,updatedAt:f.serverTimestamp()});t.update(ref,{photoEpoch:(parent.photoEpoch??0)+1,photoLast:id});});cache.docs[id]=next;writes++;}});
 check();cache.epoch=h.photoEpoch??0;data._photoCache=cache;data._photoStats={reads:snap?.size??0,writes,initial:plan==='full',queries:snap?1:0};
}
