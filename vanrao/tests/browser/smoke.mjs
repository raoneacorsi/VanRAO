import assert from 'node:assert/strict';
import {withBrowser} from './harness.mjs';
await withBrowser(async(page,origin)=>{
 await page.goto(origin+'/public/index.html');
 await page.locator('#authGate').waitFor({state:'visible'});
 assert.equal(await page.locator('.shell').isVisible(),false);
 for(const [width,height] of [[320,568],[390,844],[430,932],[768,1024],[1024,768],[1366,768],[1920,1080]]){
  await page.setViewportSize({width,height});
  assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
 }
 console.log('Gate de acesso e larguras verificadas, rede externa bloqueada.');
});

await withBrowser(async(page,origin,context)=>{
 await page.goto(origin+'/public/index.html');
 await page.waitForFunction(()=>navigator.serviceWorker.controller!==null);
 await context.setOffline(true);
 await page.reload();
 await page.locator('#authGate').waitFor({state:'visible'});
 assert.equal(await page.locator('.shell').isVisible(),false);
 console.log('PWA: abertura offline com cache e bloqueio de sessão sem autorização.');
},{serviceWorkers:'allow'});

await withBrowser(async(page,origin,context)=>{
 const errors=[];page.on('pageerror',e=>errors.push(e.message));
 await page.goto(origin+'/public/index.html');
 await page.locator('.cards').waitFor();
 assert(await page.locator('#bottom').isVisible());
 assert(!await page.locator('#sidebar').isVisible());
 await page.locator('#bottom a[href="#more"]').click();
 await page.locator('.more-list').waitFor();
 const links=await page.locator('#sidebar a').evaluateAll(els=>els.map(e=>e.getAttribute('href')));
 assert.equal(new Set(links).size,20);
 for(const link of links){
  await page.evaluate(h=>location.hash=h,link);
  await page.locator(`#sidebar a[href="${link}"][aria-current="page"]`).waitFor({state:'attached'});
  if(link==='#driver'){
   await page.locator('.driver-select-head').waitFor();
   assert.match(await page.locator('.driver-select-head').innerText(),/Modo motorista/i);
   assert(await page.locator('#tripDay').isVisible());
  }else{
   await page.locator('#content h1:visible').first().waitFor();
   assert.equal(await page.locator('#content h1:visible').count(),1,link);
  }
  console.log('Rota verificada:',link);
 }
 await page.evaluate(()=>location.hash='settings');
 await page.locator('#theme').selectOption('dark');
 assert.equal(await page.locator('html').getAttribute('data-theme'),'dark');
 await page.reload();await page.locator('#theme').waitFor();assert.equal(await page.locator('#theme').inputValue(),'dark');
 await page.locator('#theme').selectOption('light');
 await page.evaluate(()=>location.hash='dashboard');await page.locator('.cards').waitFor();
 await page.waitForFunction(()=>navigator.serviceWorker.controller!==null);
 await context.setOffline(true);
 // Reproduz a falha observada ao recarregar com fragmento de rota.
 await assert.rejects(page.reload(),/ERR_INTERNET_DISCONNECTED/);
 console.log('Defeito observado: recarga offline com #dashboard falha; reprodução preservada.');
 const reopened=await context.newPage();
 await reopened.goto(origin+'/public/index.html');await reopened.locator('.cards').waitFor();
 await context.setOffline(false);await reopened.setViewportSize({width:1280,height:800});
 assert(await reopened.locator('#sidebar').isVisible());assert(!await reopened.locator('#bottom').isVisible());
 assert.deepEqual(errors,[]);
 console.log('PWA autenticada fictícia: 20 rotas, temas persistentes, dashboard offline e navegação desktop.');
},{serviceWorkers:'allow',authenticated:true});
