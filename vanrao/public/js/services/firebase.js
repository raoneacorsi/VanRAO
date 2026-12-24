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
