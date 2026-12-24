import {enableOffline,unlockOffline,clearOffline,LEASE_MS} from './vault.js';
import {allowed} from './access.js';
export async function startSession({unlock,lock}) {
 const status=document.querySelector('#authStatus'), login=document.querySelector('#login'), logout=document.querySelector('#logout'), retry=document.querySelector('#retryAccess'), leave=document.querySelector('#leaveAccess');
 let api,user=null,epoch=0,timer,busy=false,checking=false,again=false; const pending='vanrao-pending-logout';
 const loading=document.querySelector('#sessionLoading'), authGate=document.querySelector('#authGate');
 const message=s=>status.textContent=s;
 function showLoading(){authGate.hidden=true;loading.hidden=false;}
 function showAuth(s){loading.hidden=true;authGate.hidden=false;message(s);}
 const openPanel=(...args)=>{unlock(...args);loading.hidden=true;};
 function gate(){clearTimeout(timer);lock();login.hidden=!!user||!navigator.onLine;retry.hidden=!navigator.onLine||!user;leave.hidden=false;showLoading();}
 async function offline(){const ticket=++epoch;gate();try{if(localStorage.getItem(pending))throw Error();const lease=await unlockOffline();if(ticket!==epoch||navigator.onLine)return;openPanel(lease,null);timer=setTimeout(()=>{++epoch;gate();showAuth('Autorização offline expirada. Conecte-se.');},Math.max(0,lease.issued+LEASE_MS-Date.now()));}catch{if(ticket===epoch)showAuth('Conecte-se para autorizar o acesso.');}}
 async function verifyOnce(){
  if(!navigator.onLine)return offline();
  const ticket=++epoch;gate();
  if(!user){await clearOffline().catch(()=>{});if(ticket===epoch)showAuth('Entre com sua conta Google.');return;}
  retry.hidden=true;message('Verificando autorização…');
  let grant,company;
  for(let attempt=0;attempt<4;attempt++){
   try{({grant,company}=await api.readAccess(user.uid));break;}catch(e){
    if(ticket!==epoch)return;
    const denied=['permission-denied','unauthenticated'].includes(e?.code);
    if(denied||attempt===3){if(denied)await clearOffline().catch(()=>{});if(ticket===epoch){retry.hidden=false;showAuth('Falha na autorização Firebase: '+(e?.code||e?.name||'erro'));}return;}
    await new Promise(r=>setTimeout(r,1000*2**attempt));if(ticket!==epoch||!navigator.onLine)return;
   }
  }
  if(ticket!==epoch)return;
  if(!allowed(user,grant,company)){await clearOffline().catch(()=>{});if(ticket===epoch){retry.hidden=false;showAuth('Aguardando liberação pelo administrador.');}return;}
  let lease=null,localError='';
  try{await enableOffline(user.uid,grant.companyId);lease=await unlockOffline();}catch(e){localError=e?.code||e?.message||'erro local';await clearOffline().catch(()=>{});}
  if(ticket!==epoch||localStorage.getItem(pending))return;
  try{openPanel(lease,api,localError);}catch(e){gate();showAuth('Falha ao abrir painel: '+(e?.name||'erro'));}
 }
 async function verify(){
  if(checking){again=true;return;}
  checking=true;try{await verifyOnce();}finally{checking=false;if(again){again=false;if(navigator.onLine&&!localStorage.getItem(pending))verify();}}
 }
 async function exit(){++epoch;gate();localStorage.setItem(pending,'1');try{await clearOffline();if(api&&navigator.onLine){await api.logout();localStorage.removeItem(pending);}location.reload();}catch{showAuth('Não foi possível concluir a saída. Tente novamente.');}}
 logout.onclick=leave.onclick=exit;retry.onclick=verify;gate();login.disabled=true;
 window.addEventListener('storage',e=>{if(e.key===pending&&e.newValue){++epoch;gate();clearOffline().catch(()=>{});showAuth('Sessão encerrada.');}});
 if(!navigator.onLine){await offline();window.addEventListener('online',()=>location.reload(),{once:true});return;}
 try{api=await import('../services/firebase.js');await api.prepare();if(localStorage.getItem(pending)){await clearOffline();await api.logout();localStorage.removeItem(pending);}}catch{showAuth('Autenticação indisponível. Recarregue.');return;}
 api.observe(u=>{if(user?.uid!==u?.uid){++epoch;}user=u;login.disabled=false;verify();},()=>{++epoch;gate();showAuth('Sessão indisponível.');});
 login.onclick=async()=>{if(busy)return;busy=true;login.disabled=true;try{await api.login();}catch(e){showAuth('Falha no login Google: '+(e?.code||e?.name||'erro'));}finally{busy=false;login.disabled=false;}};
 window.addEventListener('online',verify);window.addEventListener('offline',offline);document.addEventListener('visibilitychange',()=>{if(!document.hidden&&navigator.onLine&&!checking)verify();});
}
