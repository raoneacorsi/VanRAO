export async function startUpdates(){
 if(!('serviceWorker' in navigator))return;
 const banner=document.querySelector('#updateNotice'), button=document.querySelector('#updateNow');
 let hadController=!!navigator.serviceWorker.controller, reloading=false;
 navigator.serviceWorker.addEventListener('controllerchange',()=>{if(hadController&&!reloading){reloading=true;location.reload();}hadController=true;});
 try{const reg=await navigator.serviceWorker.register('./sw.js',{updateViaCache:'none'});
 const show=()=>{if(reg.waiting&&navigator.serviceWorker.controller){banner.hidden=false;button.onclick=()=>reg.waiting?.postMessage({type:'SKIP_WAITING'});}};
 reg.addEventListener('updatefound',()=>{const worker=reg.installing;worker?.addEventListener('statechange',()=>{if(worker.state==='installed')show();});});show();
 const check=()=>{if(navigator.onLine)reg.update().catch(()=>{});};check();window.addEventListener('online',check);document.addEventListener('visibilitychange',()=>{if(!document.hidden)check();});setInterval(check,60000);
 }catch{ /* Online application remains usable. */ }
}
