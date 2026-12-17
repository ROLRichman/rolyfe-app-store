const { chromium } = require('playwright');
const fs = require('node:fs');
const path = require('node:path');
const http = require('node:http');
const assert = require('node:assert/strict');
const { PNG } = require('pngjs');
const jsQR = require('jsqr');
const root = process.cwd();
const types={'.html':'text/html','.js':'text/javascript','.svg':'image/svg+xml','.css':'text/css'};
const server=http.createServer((req,res)=>{
 const url=new URL(req.url,'http://localhost');
 const p=path.resolve(root,'.'+(url.pathname==='/'?'/index.html':url.pathname));
 if(!p.startsWith(root+path.sep)){res.writeHead(403);return res.end();}
 fs.readFile(p,(err,data)=>{if(err){res.writeHead(404);return res.end();}res.setHeader('Content-Type',types[path.extname(p)]||'application/octet-stream');res.end(data);});
});
(async()=>{
 let browser;
 try{
 await new Promise(r=>server.listen(0,'127.0.0.1',r));
 browser=await chromium.launch({headless:true});
 fs.mkdirSync('review-artifacts',{recursive:true});
 const page=await browser.newPage({viewport:{width:1366,height:900}});
 const errors=[];page.on('pageerror',e=>errors.push(e.message));
 await page.goto('http://127.0.0.1:'+server.address().port+'/',{waitUntil:'domcontentloaded'});
 await page.locator('#catalog article').first().waitFor();
 assert.equal(await page.locator('#catalog article').count(),await page.evaluate(()=>A.length));
 assert.equal(await page.locator('#catalog article a.primary').count(),await page.evaluate(()=>A.filter(a=>a.url).length));
 await page.screenshot({path:'review-artifacts/store-desktop.png'});
 await page.locator('#settings').click();
 assert.equal(await page.locator('#theme option').count(),18);
 assert.equal(await page.locator('#lang option').count(),12);
 await page.locator('#theme').selectOption('Obsidian Neon');
 await page.locator('#lang').selectOption('fr');
 await page.locator('#prefs button').first().click();
 assert.equal(await page.locator('#settings').textContent(),'Apparence');
 await page.screenshot({path:'review-artifacts/store-neon.png'});
 await page.locator('#search').fill('Systeme.io');
 assert.equal(await page.locator('#catalog article').count(),1);
 await page.locator('#catalog article button').filter({hasText:'Details'}).click();
 await page.locator('#detail summary').filter({hasText:'QR code'}).click();
 const qr=page.locator('#detail .qrimage');
 await qr.locator('canvas').waitFor({state:'attached'});
 // Decode the displayed QR after layout settles; retain the exact payload assertion.
 let decoded;
 for(let attempt=0;attempt<12&&!decoded;attempt++){
  const data=PNG.sync.read(await qr.screenshot({animations:'disabled',scale:'css'}));
  decoded=jsQR(new Uint8ClampedArray(data.data),data.width,data.height);
  if(!decoded) await page.waitForTimeout(150);
 }

 assert.equal(decoded?.data,'https://systeme.io/?sa=sa024361003597d08c1ddbe15791a7b8208556a789');
 await page.screenshot({path:'review-artifacts/store-qr.png'});
 await page.locator('#detail form button').click();
 await page.locator('#search').fill('');
 await page.locator('#floatAtlas').click();
 await page.locator('#atlasGuides button').filter({hasText:'Funding & credit'}).click();
 assert.ok((await page.locator('#atlasHelp').textContent()).includes('APR'));
 await page.locator('#atlas form button').click();
 await page.setViewportSize({width:360,height:800});
 await page.screenshot({path:'review-artifacts/store-mobile.png'});
 assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+2),'mobile overflow');
 assert.deepEqual(errors,[]);
 // Fresh, anonymous browser context. Capture public destinations only for review.
 const targets=await page.evaluate(()=>A.filter(a=>['emg','trade','auction','property','funding','ace','books','marketing'].includes(a.id)).map(a=>({id:a.id,url:a.url})));
 const context=await browser.newContext({viewport:{width:1280,height:800}});
 const results=[];
 for(const a of targets){
 const p=await context.newPage();
 try{const response=await p.goto(a.url,{waitUntil:'domcontentloaded',timeout:15000});const status=response?.status();if(status===200&&new URL(p.url()).hostname==='rolrichman.github.io'){await p.screenshot({path:'review-artifacts/app-'+a.id+'.png',timeout:10000});results.push({id:a.id,status,title:await p.title()});}else results.push({id:a.id,status,review:'not captured'});}catch{results.push({id:a.id,review:'unreachable or screenshot failed'});}finally{await p.close();}
 }
 fs.writeFileSync('review-artifacts/destination-report.json',JSON.stringify(results,null,2));
 console.log('Store UI smoke and exact affiliate QR decode passed.');
 }finally{if(browser)await browser.close();server.close();}
})().catch(e=>{console.error(e);process.exitCode=1;});
