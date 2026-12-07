const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const {chromium} = require(process.env.PLAYWRIGHT_MODULE || 'C:/work/local-ai/agent/node_modules/playwright');
(async()=>{
 const browser=await chromium.launch({channel:'msedge',headless:true});
 try{
 for(const width of [1440,390,320]){
  const context=await browser.newContext({viewport:{width,height:900},reducedMotion:'reduce',acceptDownloads:true});
  await context.route('https://aidford.test/**',r=>{
   const f=path.join(__dirname,new URL(r.request().url()).pathname.slice(1)||'index.html');
   return fs.existsSync(f)&&fs.statSync(f).isFile()?r.fulfill({body:fs.readFileSync(f),contentType:'text/html; charset=utf-8'}):r.fulfill({status:404});
  });
  const p=await context.newPage(), errors=[];p.on('pageerror',e=>errors.push(e.message));
  await p.goto('https://aidford.test/connect.html');
  for(const lang of ['en','uk','ru']){
   await p.locator('[data-lang="'+lang+'"]').click();
   assert.equal(await p.locator('html').getAttribute('lang'),lang);
   await p.waitForFunction(()=>document.querySelector('.progress').getAttribute('aria-valuenow')==='100');
   assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),'overflow '+width+' '+lang);
  }
  const download=p.waitForEvent('download');await p.locator('#deviceControls button').click();assert((await download).suggestedFilename().endsWith('.txt'));
  await p.getByRole('tab').nth(1).click();await p.locator('#approve').waitFor();await p.locator('#approve').click();assert.equal(await p.locator('#screenBody .file').count(),0);
  await p.getByRole('tab').nth(1).click();await p.locator('#deviceControls button').click();assert.equal(await p.locator('#screenBody .file').count(),1);
  await p.getByRole('tab').nth(2).click();await p.waitForFunction(()=>document.querySelector('.progress').getAttribute('aria-valuenow')==='100');assert(await p.locator('#screenBody').innerText());
  await p.getByRole('tab').nth(3).click();await p.locator('#deviceControls button').click();assert.equal(await p.evaluate(()=>localStorage.getItem('aidford-connect-weekly-review')),'friday');
  assert.deepEqual(errors,[]);assert(await p.locator('a[href="living-demo.html"]').count());await context.close();console.log('PASS '+width+'px: EN/UK/RU, download, approval/rejection, diagnostics, memory, no overflow or JS errors');
 }
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exit(1)});
