import {enableOffline,unlockOffline,clearOffline,LEASE_MS} from './vault.js';
import {allowed} from './access.js';
export async function startSession({unlock,lock}) {
 const status=document.querySelector('#authStatus'), login=document.querySelector('#login'), logout=document.querySelector('#logout'), retry=document.querySelector('#retryAccess'), leave=document.querySelector('#leaveAccess');
 let api,user=null,epoch=0,timer,busy=false; const pending='vanrao-pending-logout';
 const message=s=>status.textContent=s;
 function gate(){clearTimeout(timer);lock();login.hidden=!!user||!navigator.onLine;retry.hidden=!navigator.onLine||!user;leave.hidden=false;}
 async function offline(){const ticket=++epoch;gate();try{if(localStorage.getItem(pending))throw Error();const lease=await unlockOffline();if(ticket!==epoch||navigator.onLine)return;unlock(lease,null);timer=setTimeout(()=>{++epoch;gate();message('Autorização offline expirada. Conecte-se.');},Math.max(0,lease.issued+LEASE_MS-Date.now()));}catch{if(ticket===epoch)message('Conecte-se para autorizar o acesso.');}}
 async function verify(){if(!navigator.onLine)return offline();const ticket=++epoch;gate();if(!user){await clearOffline();message('Entre com sua conta Google.');return;}message('Verificando autorização…');try{const {grant,company}=await api.readAccess(user.uid);if(ticket!==epoch)return;if(!allowed(user,grant,company)){await clearOffline();message('Aguardando liberação pelo administrador.');return;}try{await enableOffline(user.uid,grant.companyId);}catch{await clearOffline().catch(()=>{});}if(ticket!==epoch||localStorage.getItem(pending)){await clearOffline();return;}unlock(await unlockOffline(),api);}catch{if(ticket===epoch){await clearOffline().catch(()=>{});message('Não foi possível verificar a autorização. Tente novamente.');}}}
 async function exit(){++epoch;gate();localStorage.setItem(pending,'1');try{await clearOffline();if(api&&navigator.onLine){await api.logout();localStorage.removeItem(pending);}location.reload();}catch{message('Não foi possível concluir a saída. Tente novamente.');}}
 logout.onclick=leave.onclick=exit;retry.onclick=verify;gate();login.disabled=true;
 window.addEventListener('storage',e=>{if(e.key===pending&&e.newValue){++epoch;gate();clearOffline().catch(()=>{});message('Sessão encerrada.');}});
 if(!navigator.onLine){await offline();window.addEventListener('online',()=>location.reload(),{once:true});return;}
 try{api=await import('../services/firebase.js');await api.prepare();if(localStorage.getItem(pending)){await clearOffline();await api.logout();localStorage.removeItem(pending);}}catch{message('Autenticação indisponível. Recarregue.');return;}
 api.observe(u=>{user=u;login.disabled=false;verify();},()=>{++epoch;gate();message('Sessão indisponível.');});
 login.onclick=async()=>{if(busy)return;busy=true;login.disabled=true;try{await api.login();}catch{message('Não foi possível entrar. Tente novamente.');}finally{busy=false;login.disabled=false;}};
 window.addEventListener('online',verify);window.addEventListener('offline',offline);document.addEventListener('visibilitychange',()=>{if(!document.hidden)verify();});
}
