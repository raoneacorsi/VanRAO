import assert from 'node:assert/strict';
import {withBrowser} from './harness.mjs';
await withBrowser(async(page,origin)=>{
 await page.goto(origin+'/fixtures/preview.html');
 await page.locator('h1').first().waitFor();
 assert(await page.locator('#bottom').isVisible());
 assert(!await page.locator('#sidebar').isVisible());
 assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
 await page.locator('#bottom a[href="#more"]').click();
 const links=await page.locator('.modulegrid a').evaluateAll(els=>els.map(e=>e.getAttribute('href')));
 assert.equal(links.length,19);
 for(const link of links){await page.evaluate(h=>location.hash=h,link);await page.locator('h1').waitFor();assert.equal(await page.locator('h1').count(),1);}
 await page.evaluate(()=>location.hash='settings');await page.locator('#theme').selectOption('dark');assert.equal(await page.locator('html').getAttribute('data-theme'),'dark');
 await page.reload();assert.equal(await page.locator('#theme').inputValue(),'dark');
 await page.locator('#theme').selectOption('light');
 await page.setViewportSize({width:1280,height:800});assert(await page.locator('#sidebar').isVisible());assert(!await page.locator('#bottom').isVisible());
 console.log('Prévia histórica: navegação, tema e dimensões aprovados.');
});
