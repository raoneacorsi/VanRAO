import {createServer} from 'node:http';
import {readFile} from 'node:fs/promises';
import {resolve,extname,sep} from 'node:path';
import {fileURLToPath} from 'node:url';
import {chromium} from 'playwright';
const root=resolve(fileURLToPath(new URL('../../',import.meta.url)));
export async function withBrowser(run,{serviceWorkers='block',authenticated=false}={}){
 const server=createServer(async(req,res)=>{
  try{
   const url=new URL(req.url,'http://127.0.0.1');
   if(url.pathname==='/public/js/services/firebase.js'){
    const content=authenticated?await readFile(resolve(root,'tests/browser/firebase-fixture.mjs')):Buffer.from('export async function prepare(){}; export function observe(next){next(null)}');
    res.writeHead(200,{'Content-Type':'text/javascript'});res.end(content);return;
   }
   const pathname=['/','/public/'].includes(url.pathname)?'/public/index.html':url.pathname;
   if(!pathname.startsWith('/public/')&&!pathname.startsWith('/fixtures/'))throw Error('Invalid resource');
   const file=resolve(root,'.'+pathname);
   if(!file.startsWith(root+sep))throw Error('Invalid path');
   const type={'.html':'text/html','.js':'text/javascript','.css':'text/css','.png':'image/png','.webmanifest':'application/manifest+json'}[extname(file)]||'application/octet-stream';
   const content=await readFile(file);res.writeHead(200,{'Content-Type':type});res.end(content);
  }catch{res.writeHead(404);res.end();}
 });
 await new Promise(r=>server.listen(0,'127.0.0.1',r));
 const origin=`http://127.0.0.1:${server.address().port}`;
 let browser;
 try{
  browser=await chromium.launch({headless:true});
  const context=await browser.newContext({viewport:{width:390,height:844},serviceWorkers});
  await context.route('**/*',route=>route.request().url().startsWith(origin+'/')?route.continue():route.abort());
  const page=await context.newPage();
  await run(page,origin,context);
 }finally{await browser?.close();await new Promise(r=>server.close(r));}
}
