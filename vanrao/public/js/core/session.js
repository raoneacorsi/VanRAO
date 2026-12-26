import {getRemoteKey} from './remote-key-store.js';
import {enableOffline,unlockOffline,clearOffline,LEASE_MS} from './vault.js';
import {allowed} from './access.js';
export async function startSession({unlock,lock,resume=()=>{}}) {
 const status=document.querySelector('#authStatus'), login=document.querySelector('#login'), logout=document.querySelector('#logout'), retry=document.querySelector('#retryAccess'), leave=document.querySelector('#leaveAccess');
 let activeLease=null,api,user=null,epoch=0,timer,busy=false,checking=false,again=false; const pending='vanrao-pending-logout';
 const loading=document.querySelector('#sessionLoading'), authGate=document.querySelector('#authGate');
 const message=s=>status.textContent=s;
 function showLoading(){authGate.hidden=true;loading.hidden=false;}
 function showAuth(s){loading.hidden=true;authGate.hidden=false;message(s);}
 const openPanel=(lease,service,error)=>{if(activeLease&&lease&&activeLease.scope===lease.scope){activeLease=lease;resume(lease,service);return;}if(activeLease)gate();unlock(lease,service,error);activeLease=lease;loading.hidden=true;};
 function expiry(lease){clearTimeout(timer);timer=setTimeout(()=>{++epoch;gate();showAuth('Autorização expirada. Conecte-se.');},Math.max(0,lease.issued+LEASE_MS-Date.now()));}
 function gate(){document.querySelector("#mandatoryCrypto").hidden=true;clearTimeout(timer);activeLease=null;lock();login.hidden=!!user||!navigator.onLine;retry.hidden=!navigator.onLine||!user;leave.hidden=false;showLoading();}
 async function offline(){const ticket=++epoch;if(!activeLease)gate();try{if(localStorage.getItem(pending))throw Error();const lease=await unlockOffline();const [uid,company]=JSON.parse(lease.scope);if(!lease.remoteKeyId||!await getRemoteKey(company,uid,lease.remoteKeyId))throw Error('Criptografia obrigatória');if(ticket!==epoch||navigator.onLine)return;openPanel(lease,null);expiry(lease);}catch{if(ticket===epoch){gate();showAuth('Conecte-se para autorizar o acesso.');}}}
 async function verifyOnce(){
  if(!navigator.onLine)return offline();
  const ticket=++epoch;if(!activeLease)gate();
  if(!user){gate();await clearOffline().catch(()=>{});if(ticket===epoch)showAuth('Entre com sua conta Google.');return;}
  retry.hidden=true;message('Verificando autorização…');
  const verifiedUid=user.uid;
  let grant,company;
  for(let attempt=0;attempt<4;attempt++){
   try{({grant,company}=await api.readAccess(verifiedUid));break;}catch(e){
    if(ticket!==epoch)return;
    const denied=['permission-denied','unauthenticated'].includes(e?.code);
    if(denied||attempt===3){if(denied)await clearOffline().catch(()=>{});if(ticket===epoch){gate();retry.hidden=false;showAuth('Falha na autorização Firebase: '+(e?.code||e?.name||'erro'));}return;}
    await new Promise(r=>setTimeout(r,1000*2**attempt));if(ticket!==epoch||!navigator.onLine)return;
   }
  }
  if(ticket!==epoch)return;
  if(!allowed(user,grant,company)){await clearOffline().catch(()=>{});if(ticket===epoch){gate();retry.hidden=false;showAuth('Aguardando liberação pelo administrador.');}return;}
  let cryptoState;
  try{cryptoState=await api.cryptoStatus(grant.companyId,verifiedUid);}catch(e){gate();showAuth('Não foi possível verificar a criptografia.');retry.hidden=false;return;}
  if(ticket!==epoch)return;
  if(!cryptoState.ready){gate();await clearOffline();if(ticket!==epoch)return;showAuth(cryptoState.active?'Recupere sua chave para continuar.':'Crie a senha de recuperação obrigatória.');retry.hidden=false;const form=document.querySelector('#mandatoryCrypto');form.hidden=false;form.elements.confirmation.parentElement.hidden=cryptoState.active;form.elements.confirmation.required=!cryptoState.active;form.elements.ack.parentElement.hidden=cryptoState.active;form.elements.ack.required=!cryptoState.active;form.onsubmit=async e=>{e.preventDefault();if(ticket!==epoch||user?.uid!==verifiedUid)return;const button=form.querySelector('button');button.disabled=true;try{const password=form.elements.password.value;if(cryptoState.active)await api.recoverRegistry(grant.companyId,verifiedUid,password);else{if(password!==form.elements.confirmation.value||!form.elements.ack.checked)throw Error('Confirme a senha e o backup.');await api.activateRegistry(grant.companyId,verifiedUid,password);}form.reset();form.hidden=true;await verify();}catch(e){message('Não foi possível concluir: '+(e.message||'erro'));}finally{button.disabled=false;}};return;}
  document.querySelector('#mandatoryCrypto').hidden=true;
  let lease=null,localError='';
  try{await enableOffline(verifiedUid,grant.companyId,user.displayName||"",cryptoState.keyId);lease=await unlockOffline();if(ticket!==epoch||user?.uid!==verifiedUid||localStorage.getItem(pending)){await clearOffline();return;}if(lease.scope!==JSON.stringify([verifiedUid,grant.companyId]))throw Error("Escopo local inválido");}catch(e){localError=e?.code||e?.message||'erro local';await clearOffline().catch(()=>{});}
  if(ticket!==epoch||localStorage.getItem(pending))return;
  if(!lease){gate();showAuth("Cofre local indisponível. Tente novamente.");return;}
  try{openPanel(lease,api,localError);if(lease)expiry(lease);}catch(e){gate();showAuth('Falha ao abrir painel: '+(e?.name||'erro'));}
 }
 async function verify(){
  if(checking){again=true;return;}
  checking=true;try{await verifyOnce();}finally{checking=false;if(again){again=false;if(navigator.onLine&&!localStorage.getItem(pending))verify();}}
 }
 async function exit(){++epoch;gate();localStorage.setItem(pending,'1');try{await clearOffline();if(api&&navigator.onLine){await api.logout();localStorage.removeItem(pending);}location.reload();}catch{showAuth('Não foi possível concluir a saída. Tente novamente.');}}
 logout.onclick=leave.onclick=exit;retry.onclick=verify;gate();login.disabled=true;
 window.addEventListener('storage',e=>{if(e.key===pending&&e.newValue){++epoch;gate();clearOffline().catch(()=>{});showAuth('Sessão encerrada.');}});
 async function connect(){
 try{api=await import('../services/firebase.js');await api.prepare();if(localStorage.getItem(pending)){await clearOffline();await api.logout();localStorage.removeItem(pending);}}catch{api=null;if(!activeLease)showAuth('Autenticação indisponível. Recarregue.');return;}
 api.observe(u=>{if(user?.uid!==u?.uid){++epoch;if(activeLease&&JSON.parse(activeLease.scope)[0]!==u?.uid)gate();}user=u;login.disabled=false;verify();},()=>{++epoch;gate();showAuth('Sessão indisponível.');});
 login.onclick=async()=>{if(busy)return;busy=true;login.disabled=true;try{await api.login();}catch(e){showAuth('Falha no login Google: '+(e?.code||e?.name||'erro'));}finally{busy=false;login.disabled=false;}};
 }
 window.addEventListener('online',()=>api?verify():connect());window.addEventListener('offline',offline);document.addEventListener('visibilitychange',()=>{if(!document.hidden&&navigator.onLine&&!checking&&api)verify();});
 if(navigator.onLine)await connect();else await offline();
}
