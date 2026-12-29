import {unlockOffline} from './js/core/vault.js';
import {createRegistry} from './js/core/registry.js';
import {destinations} from './js/core/destinations.js';
const button=document.querySelector('#localCoordinates');
const shell=document.querySelector('.shell');
const show=()=>button.hidden=shell.hidden;
new MutationObserver(show).observe(shell,{attributes:true,attributeFilter:['hidden']});show();
button.onclick=async()=>{try{
 if(shell.hidden)throw Error('Entre na conta fictícia primeiro.');
 const lease=await unlockOffline();const [,company]=JSON.parse(lease.scope);
 if(!['empresa-ficticia-a','empresa-ficticia-b'].includes(company))throw Error('Empresa fictícia inválida.');
 const store=createRegistry({...lease,valid:()=>!shell.hidden});const data=await store.read();
 const keys=[...new Set(destinations(data).filter(d=>/Bairro de Teste|Rua Garagem Fictícia/i.test(d.address)).map(d=>d.key))].sort();
 const points=[[-29.1908,-54.8658],[-29.1921,-54.8619],[-29.1879,-54.8672],[-29.1951,-54.8691],[-29.1890,-54.8722],[-29.1934,-54.8640]];
 let n=0;for(const [i,key] of keys.entries()){if(!data.geo?.[key]){const [lat,lon]=points[i%points.length];await store.saveGeo(key,{lat,lon});n++;}}
 button.textContent=`GPS: ${n} novos`;location.hash='navigation';
}catch(e){alert(e.message);}};
