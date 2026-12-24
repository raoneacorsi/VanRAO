import {allowed} from './access.js';
export async function startSession({unlock,lock}) {
 const status=document.querySelector('#authStatus'), login=document.querySelector('#login'), logout=document.querySelector('#logout'), retry=document.querySelector('#retryAccess'), leave=document.querySelector('#leaveAccess');
 let api,user=null,epoch=0,busy=false;
 const message=s=>{status.textContent=s;};
 function controls(){login.hidden=!!user;retry.hidden=!user;leave.hidden=!user;}
 async function verify(){
  const ticket=++epoch; lock();controls();
  if(!user){message('Entre com sua conta Google.');return;}
  message('Verificando autorização…');
  try {const {grant,company}=await api.readAccess(user.uid);if(ticket!==epoch)return;
   if(allowed(user,grant,company)){unlock();message('');}else message('Aguardando liberação pelo administrador.');
  }catch{if(ticket===epoch)message('Não foi possível verificar a autorização. Conecte-se e tente novamente.');}
 }
 lock();login.disabled=true;
 try{api=await import('../services/firebase.js');await api.prepare();}catch{message('Autenticação indisponível. Conecte-se e recarregue.');return;}
 api.observe(u=>{user=u;login.disabled=false;verify();},()=>{++epoch;lock();message('Sessão indisponível.');});
 login.onclick=async()=>{if(busy)return;busy=true;login.disabled=true;try{await api.login();}catch(e){message(e?.code==='auth/popup-closed-by-user'?'Login cancelado.':'Não foi possível entrar. Verifique a conexão e tente novamente.');}finally{busy=false;login.disabled=false;}};
 async function exit(){++epoch;lock();try{await api.logout();}catch{controls();message('Falha ao sair. Tente novamente.');}}
 logout.onclick=leave.onclick=exit;retry.onclick=verify;
 window.addEventListener('online',()=>{if(user)verify();});window.addEventListener('offline',()=>{if(user){++epoch;lock();controls();message('Sem conexão para validar autorização.');}});
 document.addEventListener('visibilitychange',()=>{if(!document.hidden&&user)verify();});
}
