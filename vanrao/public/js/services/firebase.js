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

export async function readRegistry(company,uid){const f=await firestore(),db=f.getFirestore(app);return (await f.getDocFromServer(f.doc(db,'companies',company,'registryDemo',uid))).data()||{revision:0};}
export async function commitRegistry(company,uid,op){const f=await firestore(),db=f.getFirestore(app),ref=f.doc(db,'companies',company,'registryDemo',uid);return f.runTransaction(db,async t=>{const h=(await t.get(ref)).data()||{revision:0};if(h.lastOp===op.id&&h.revision===op.base+1&&h.payload===op.payload)return 'duplicate';if(h.revision!==op.base)return 'conflict';t.set(ref,{revision:op.base+1,lastOp:op.id,payload:op.payload});return 'created';});}
