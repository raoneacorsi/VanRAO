import {createRegistry} from './core/registry.js';
import {bindRegistry} from './modules/registry-ui.js';
import {createSync} from './core/sync.js';
import {render as r0,bindDashboard} from "./modules/dashboard.js";
import {render as r1} from "./modules/students.js";
import {render as r2} from "./modules/guardians.js";
import {render as r3} from "./modules/schools.js";
import {render as r4} from "./modules/vehicles.js";
import {render as r5,bindMonthly} from "./modules/monthly.js";
import {render as r6,bindFinance,bindVisibility,renderCollections,bindCollections} from "./modules/payments.js";
import {render as r7,bindReceipts} from "./modules/receipts.js";
import {render as r8,bindExpenses} from "./modules/expenses.js";
import {render as r9} from "./modules/maintenance.js";
import {render as r10} from "./modules/routes.js";
import {render as r11} from "./modules/driver.js";
import {render as r12} from "./modules/navigation.js";
import {render as r13} from "./modules/history.js";
import {render as r14} from "./modules/reports.js";
import {render as r15} from "./modules/exchange.js";
import {render as r16} from "./modules/backup.js";
import {render as r17} from "./modules/security.js";
import {render as r18,bindIssuer} from "./modules/settings.js";
import {startSession} from './core/session.js';
import {startUpdates} from './core/updates.js';
import {config} from './config.js';
const renderers={dashboard:r0,students:r1,guardians:r2,schools:r3,vehicles:r4,monthly:r5,payments:r6,collections:renderCollections,receipts:r7,expenses:r8,maintenance:r9,routes:r10,driver:r11,navigation:r12,history:r13,reports:r14,exchange:r15,backup:r16,security:r17,settings:r18};
const $=s=>document.querySelector(s);let pref='auto';try{pref=localStorage.getItem('vanrao-theme')||'auto'}catch{};if(!['auto','light','dark'].includes(pref))pref='auto';const mq=matchMedia('(prefers-color-scheme: dark)');function apply(){document.documentElement.dataset.theme=pref==='auto'?(mq.matches?'dark':'light'):pref;$('#themeToggle').textContent=document.documentElement.dataset.theme==='dark'?'☀':'☾';if($('#theme'))$('#theme').value=pref}function setTheme(v){pref=v;try{localStorage.setItem('vanrao-theme',v)}catch{}apply()}mq.addEventListener('change',apply);$('#themeToggle').onclick=()=>setTheme(document.documentElement.dataset.theme==='dark'?'light':'dark');
const link=(m,active)=>`<a href="#${m.id}" ${active?'class="active" aria-current="page"':''}><span aria-hidden="true">${m.icon}</span>${m.title}</a>`;
const bottomIds=['dashboard','students','payments','routes'];let registry=null;let unlocked=false,sync=null,syncState=null;function draw(){if(!unlocked)return;let id=location.hash.slice(1)||'dashboard';if(id!=='more'&&!Object.hasOwn(renderers,id))id='dashboard';document.body.classList.toggle('driver-mode',id==='driver');$('#sidebar').innerHTML='<small>Gestão</small>'+config.modules.map(m=>link(m,m.id===id)).join('');$('#bottom').innerHTML=bottomIds.map(k=>{let m=config.modules.find(x=>x.id===k);return link(k==='payments'?{...m,title:'Financeiro'}:m,k===id||k==='payments'&&['monthly','collections','expenses','receipts'].includes(id)||k==='students'&&id==='guardians')}).join('')+link({id:'more',title:'Mais',icon:'☰'},id==='more'||!bottomIds.includes(id)&&!['monthly','collections','expenses','receipts','guardians'].includes(id));$('#content').innerHTML='<div class="demo">DEMONSTRAÇÃO · dados fictícios</div>'+(id==='more'?'<h1>Mais módulos</h1><div class="modulegrid">'+config.modules.map(m=>`<a class="panel" href="#${m.id}"><span aria-hidden="true">${m.icon}</span><div><strong>${m.title}</strong><small>${m.description}</small></div></a>`).join('')+'</div>':renderers[id]())+`<footer class="foot">${config.name} · v${config.version} · Privacidade, segurança e economia</footer>`;if($('#theme'))$('#theme').onchange=e=>setTheme(e.target.value);if(id==='receipts')bindReceipts(registry,$('#receiptData'));if(id==='expenses')bindExpenses(registry);if(id==='monthly')bindMonthly(registry,$('#monthlyData'));if(id==='collections')bindCollections(registry,$('#collectionData'));if(id==='payments')bindFinance(registry,$('#financeData'));if(id==='dashboard')bindDashboard(registry,$('#dashboardData'));if(id==='settings'){bindIssuer(registry);bindSync();bindRegistry('turns',registry,$('#turnRegistry'));}if(['students','guardians','schools'].includes(id))bindRegistry(id,registry,$('#registry'));apply();window.scrollTo(0,0)}window.addEventListener('hashchange',draw);apply();
function lock(){clearTimeout(regTimer);regApi=null;regStatus={state:"offline",pending:0};paintRegistryStatus(regStatus);document.querySelectorAll(".regtoast").forEach(x=>x.remove());sessionStorage.removeItem("vanrao-self-draft");sessionStorage.removeItem("vanrao-return-student");sessionStorage.removeItem("vanrao-selected-guardian");registry?.stop();registry=null;sync?.stop();sync=null;syncState=null;unlocked=false;document.body.classList.remove('driver-mode');$('.shell').hidden=true;$('#bottom').hidden=true;$('#logout').hidden=true;$('#authGate').hidden=false;$('#content').replaceChildren();$('#sidebar').replaceChildren();$('#bottom').replaceChildren();}
let regApi=null,regTimer,regStatus={state:'offline',pending:0};
function paintRegistryStatus(s){regStatus={...regStatus,error:"",...s};const b=$('#registryStatus');if(!b)return;b.dataset.state=s.state;b.querySelector('small').textContent=s.pending||'';b.setAttribute('aria-label',`Sincronização: ${s.state}, ${s.pending} pendentes`);}
function refreshRegistry(){clearTimeout(regTimer);if(!registry)return;const current=registry;current.synchronize(regApi,s=>{if(registry===current){paintRegistryStatus(s);if(s.state==='online'&&document.querySelector('#dashboardData'))bindDashboard(registry,$('#dashboardData'));if(s.state==='online'){$('#monthlyData')?.refreshMonthly?.();$('#collectionData')?.refreshCollections?.();$('#receiptData')?.refreshReceipts?.();$('#expenseData')?.refreshExpenses?.();}if(s.state==='online'&&$('#financeData'))bindFinance(registry,$('#financeData'));}}).catch(e=>{if(registry===current)paintRegistryStatus({state:'offline',pending:regStatus.pending,error:e.message});});}
function scheduleRegistry(){clearTimeout(regTimer);regTimer=setTimeout(refreshRegistry,500);}
$('#registryStatus').onclick=()=>{if(!unlocked)return;const s=regStatus;if(confirm(`Estado: ${s.state==='online'?'Sincronizado':s.state==='sync'?'Sincronizando':'Offline / indisponível'}\nPendentes: ${s.pending}\nÚltima sincronização: ${s.last?new Date(s.last).toLocaleString('pt-BR'):'—'}\n${s.error||''}\nSincronizar agora?`))refreshRegistry();};
let syncIssue='';
function unlock(lease,api,localError=''){unlocked=true;syncIssue=localError; if(lease){regApi=api;registry=createRegistry({...lease,valid:()=>unlocked,changed:scheduleRegistry});refreshRegistry();try{sync=createSync({...lease,api,valid:()=>unlocked,notify:s=>{syncState=s;showSync();}});sync.refresh().catch(syncError);}catch(e){syncIssue=e?.message||'erro local';}}$('#authGate').hidden=true;$('.shell').hidden=false;$('#bottom').hidden=false;$('#logout').hidden=false;draw();}
function showSync(){const el=$('#syncStatus');if(el&&syncIssue){el.textContent='Sincronização indisponível: '+syncIssue;return;}if(el&&syncState)el.textContent=`Contador: ${syncState.value} · Pendentes: ${syncState.queue.length} · ${syncState.conflict?'Conflito: descarte a fila para recuperar o servidor':navigator.onLine?'Online':'Offline'}`;}
function syncError(e){syncIssue=e?.code||e?.message||'erro';showSync();}
function bindSync(){showSync();for(const [id,method] of [['syncAdd','add'],['syncRetry','refresh'],['syncDiscard','discard']]){const el=$('#'+id);if(el){el.disabled=!sync;el.onclick=()=>{syncIssue='';if(method==='discard'&&!confirm('Descartar operações fictícias pendentes?'))return;sync?.[method]().catch(syncError);};}}}
startUpdates();startSession({lock,unlock});
