import {enableOffline,unlockOffline,clearOffline,retainScope,LEASE_MS} from './vault.js';
import {allowed} from './access.js';
export async function startSession({unlock,lock}) {
 const status=document.querySelector('#authStatus'), login=document.querySelector('#login'), logout=document.querySelector('#logout'), retry=document.querySelector('#retryAccess'), leave=document.querySelector('#leaveAccess');
 let api,user=null,epoch=0,busy=false,grantScope=null,timer;
 const offline=document.querySelector('#offlineOpen'),setup=document.querySelector('#offlineSetup'),pass=document.querySelector('#offlinePass');
 document.querySelector('#continueOnline').onclick=()=>{if(grantScope&&navigator.onLine){pass.value='';unlock();}};
 function reset(){document.querySelector('#continueOnline').hidden=true;clearTimeout(timer);grantScope=null;pass.value='';setup.hidden=true;}
 function offlineGate(){reset();lock();login.hidden=true;retry.hidden=true;leave.hidden=false;offline.hidden=false;pass.hidden=false;message('Modo offline: informe a senha local para abrir a demonstração.');}
 offline.onclick=async()=>{if(navigator.onLine||busy)return;busy=true;const ticket=++epoch;try{const lease=await unlockOffline(pass.value);if(ticket!==epoch||navigator.onLine)return;pass.value='';unlock();timer=setTimeout(()=>{++epoch;offlineGate();},Math.max(0,lease.issued+LEASE_MS-Date.now()));}catch{message('Senha incorreta ou autorização offline indisponível/expirada.');}finally{busy=false;}};
 setup.onclick=async()=>{if(!grantScope||!navigator.onLine||busy)return;busy=true;const ticket=epoch;try{await enableOffline(grantScope.uid,grantScope.company,pass.value);if(ticket!==epoch){await clearOffline();return;}pass.value='';unlock();}catch{message('Não foi possível configurar. Use a senha local existente ou uma senha nova com 12 caracteres ou mais.');}finally{busy=false;}};
 const message=s=>{status.textContent=s;};
 function controls(){login.hidden=!!user;retry.hidden=!user;leave.hidden=!user;}
 async function verify(){
  const ticket=++epoch; reset(); lock();controls();offline.hidden=true;pass.hidden=true; if(!navigator.onLine){offlineGate();return;}
  if(!user){await clearOffline();message('Entre com sua conta Google.');return;}
  message('Verificando autorização…');
  try {const {grant,company}=await api.readAccess(user.uid);if(ticket!==epoch)return;
   if(allowed(user,grant,company)){await retainScope(user.uid,grant.companyId);if(ticket!==epoch)return;grantScope={uid:user.uid,company:grant.companyId};setup.hidden=false;pass.hidden=false;message('Acesso autorizado. Configure o modo offline (opcional) ou continue.');document.querySelector('#continueOnline').hidden=false;}else{await clearOffline();message('Aguardando liberação pelo administrador.');}
  }catch{if(ticket===epoch){await clearOffline().catch(()=>{});message('Não foi possível verificar a autorização. Conecte-se e tente novamente.');}}
 }
 lock();login.disabled=true;if(!navigator.onLine){offlineGate();window.addEventListener('online',()=>location.reload(),{once:true});leave.hidden=false;leave.onclick=logout.onclick=async()=>{++epoch;await clearOffline();localStorage.setItem('vanrao-pending-logout','1');location.reload();};return;}
 try{api=await import('../services/firebase.js');await api.prepare();if(localStorage.getItem('vanrao-pending-logout')){await api.logout();localStorage.removeItem('vanrao-pending-logout');}}catch{message('Autenticação indisponível. Conecte-se e recarregue.');return;}
 api.observe(u=>{user=u;login.disabled=false;verify();},()=>{++epoch;lock();message('Sessão indisponível.');});
 login.onclick=async()=>{if(busy)return;busy=true;login.disabled=true;try{await api.login();}catch(e){message(e?.code==='auth/popup-closed-by-user'?'Login cancelado.':'Não foi possível entrar. Verifique a conexão e tente novamente.');}finally{busy=false;login.disabled=false;}};
 async function exit(){++epoch;reset();lock();try{await clearOffline();await api.logout();}catch{controls();message('Falha ao sair. Tente novamente.');}}
 logout.onclick=leave.onclick=exit;retry.onclick=verify;
 window.addEventListener('online',()=>{if(user)verify();});window.addEventListener('offline',()=>{++epoch;offlineGate();});
 document.addEventListener('visibilitychange',()=>{if(!document.hidden&&user&&navigator.onLine)verify();else if(!document.hidden&&!navigator.onLine){++epoch;offlineGate();}});
}
