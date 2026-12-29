import {seed} from './manual-seed.mjs';
import {accounts} from './manual-accounts.mjs';
import {readFile,writeFile} from 'node:fs/promises';
import {chromium} from 'playwright';
import assert from 'node:assert/strict';
const ui=await fetch('http://localhost:4200');assert.equal(ui.status,200);console.log('Emulator UI disponível em localhost:4200.');
const data=await seed();
const proof='.manual-local/persistence-proof.json';
if(process.env.VANRAO_MANUAL_IMPORTED==='1'){
 const previous=JSON.parse(await readFile(proof,'utf8'));assert.deepEqual(data,previous);console.log('PERSISTÊNCIA CONFIRMADA: mesmos UIDs, revisões, hashes e imagens após importação.');
}else{await writeFile(proof,JSON.stringify(data,null,2));console.log('Referência de persistência registrada.');}
const browser=await chromium.launch();try{const context=await browser.newContext({serviceWorkers:'block'});const requests=[];context.on('request',r=>requests.push(r.url()));await context.route('**/*',r=>{const u=new URL(r.request().url());return ['localhost','127.0.0.1'].includes(u.hostname)?r.continue():r.abort();});const page=await context.newPage();page.on('dialog',d=>d.accept(accounts[0].email));await page.goto('http://localhost:5200');await page.locator('#login').waitFor();await page.locator('#login').click();await page.locator('#mandatoryCrypto').waitFor();await page.locator('#mandatoryCrypto input[name=password]').fill(accounts[0].recovery);await page.locator('#mandatoryCrypto button').click();await page.locator('.cards').waitFor();await page.locator('#registryStatus[data-state=online]').waitFor({timeout:60000});await page.getByText('Alunos ativos',{exact:true}).waitFor();await page.evaluate(()=>location.hash='students');await page.getByText('Aluno Fictício Um',{exact:true}).first().waitFor();await page.locator('img[src^="data:image/jpeg"]').first().waitFor();await page.evaluate(()=>location.hash='vehicles');await page.getByText('Van Fictícia Azul',{exact:true}).first().waitFor();assert(requests.some(u=>u.includes('127.0.0.1:9299')));assert(requests.some(u=>u.includes('127.0.0.1:8280')));assert(!requests.some(u=>/googleapis\.com|firebaseapp\.com|gstatic\.com|vanrao-52c19/.test(u)&&!u.startsWith('http://127.0.0.1:9299/')));console.log('Login, recuperação criptográfica, cadastros e frota reais via emuladores confirmados.');}finally{await browser.close();}
