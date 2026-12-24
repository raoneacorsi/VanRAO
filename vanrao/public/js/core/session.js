import {allowed} from './access.js';
export async function startSession({unlock,lock}) {
 const status=document.querySelector('#authStatus'), login=document.querySelector('#login'), logout=document.querySelector('#logout');
 let api, busy=false;
 const message=s=>{status.textContent=s;};
 const fail=e=>{message(({ 'auth/popup-blocked':'Pop-up bloqueado. Abra pelo Chrome e permita pop-ups.', 'auth/popup-closed-by-user':'Login cancelado. Tente novamente.', 'auth/network-request-failed':'Sem conexão. Tente novamente online.', 'auth/unauthorized-domain':'Domínio não autorizado no Firebase.'})[e?.code]||'Não foi possível autenticar. Tente novamente.');};
 lock(); login.disabled=true;
 try {api=await import('../services/firebase.js'); await api.prepare();}
 catch {message('Autenticação indisponível. Conecte-se à internet e recarregue.');return;}
 login.disabled=false; message('Entre com sua conta Google autorizada.');
 api.observe(user=>{if(allowed(user)){unlock();message('');}else{lock();message(user?'Conta não autorizada. Entre com outra conta.':'Entre com sua conta Google autorizada.');if(user){login.disabled=true;api.logout().then(()=>{login.disabled=false;message('Conta não autorizada. Entre com outra conta.');}).catch(()=>message('Não foi possível encerrar a sessão. Recarregue.'));}}},()=>{lock();message('Sessão indisponível.');});
 login.onclick=async()=>{if(busy)return;busy=true;login.disabled=true;try{await api.login();}catch(e){fail(e);}finally{busy=false;login.disabled=false;}};
 logout.onclick=async()=>{lock();try{await api.logout();}catch{message('Falha ao sair. Tente novamente antes de fechar.');}};
}
