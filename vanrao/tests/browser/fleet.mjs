import {withBrowser} from './harness.mjs';
export async function fleet(data, detail=false){
 let html;
 await withBrowser(async(page,origin)=>{
  await page.goto(origin+'/public/manifest.webmanifest');
  await page.evaluate(async data=>{
   const {render,bindVehicles}=await import('/public/js/modules/vehicles.js');
   document.body.innerHTML=render();
   bindVehicles({read:async()=>structuredClone(data),repairDrivvo:async()=>{}});
  },data);
  await page.locator('[data-open-vehicle]').first().waitFor();
  if(detail){await page.locator('[data-open-vehicle]').first().click();await page.locator('[data-fleet-tab]').first().waitFor();}
  html=await page.locator('#fleetData').innerHTML();
 });
 return html;
}
