'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs');
const {chromium}=require('playwright');
(async()=>{
 const browser=await chromium.launch({headless:true}),base=process.env.OPTIMIZATION_SITE_URL||'http://127.0.0.1:8765',errors=[];
 const routes=['/optimization/learn/algorithms/branch-and-bound/','/optimization/labs/branch-and-bound/'];
 try{
  for(const route of routes){
   const page=await browser.newPage({viewport:{width:1280,height:900},reducedMotion:'reduce'});
   page.on('pageerror',e=>errors.push(e.message));
   assert.equal((await page.goto(base+route,{waitUntil:'domcontentloaded'})).status(),200);
   const lab=page.locator('[data-bb]'),get=k=>lab.locator('[data-bb-'+k+']');
   await page.waitForFunction(()=>!document.querySelector('[data-bb-controls]').disabled);
   assert.equal(await get('count').innerText(),'0 / 1');assert.equal(await get('incumbent').innerText(),'None yet');
   await get('step').focus();await get('step').press('Enter');
   assert.equal(await get('bound').innerText(),'35/3');assert.equal(await get('count').innerText(),'1 / 2');
   assert.match(await get('tree').innerText(),/Node 2 · x ≤ 2/);
   assert.match(await get('tree').innerText(),/Node 3 · x ≥ 3/);
   await get('step').click();assert.equal(await get('incumbent').innerText(),'11');assert.equal(await get('bound').innerText(),'35/3');
   await get('back').click();assert.equal(await get('incumbent').innerText(),'None yet');
   await get('finish').click();assert.equal(await get('count').innerText(),'3 / 0');assert.match(await get('summary').innerText(),/Certified optimal: 11/);
   assert.match(await get('ledger').innerText(),/Pruned by bound/);assert.ok(await get('step').isDisabled());
   await get('reset').click();assert.equal(await get('count').innerText(),'0 / 1');
   await get('order').selectOption('left');await get('finish').click();assert.match(await get('summary').innerText(),/Certified optimal: 11/);
   assert.notEqual(await get('count').innerText(),'3 / 0');
   await get('order').selectOption('right');await get('tighten').check();await get('step').click();assert.equal(await get('bound').innerText(),'11');
   await get('tighten').uncheck();await get('preset').selectOption('min');await get('step').click();
   assert.equal(await get('boundlabel').innerText(),'Global lower bound');assert.equal(await get('bound').innerText(),'7');
   await get('finish').click();assert.match(await get('summary').innerText(),/Certified optimal: 9/);assert.equal(await get('count').innerText(),'9 / 0');
   assert.match(await get('ledger').innerText(),/Pruned: LP infeasible/);
   await get('preset').selectOption('lp-only');await get('step').click();assert.match(await get('summary').innerText(),/Fractional/);
   await get('finish').click();assert.match(await get('summary').innerText(),/Certified integer infeasible/);
   await get('preset').selectOption('empty');await get('finish').click();assert.equal(await get('count').innerText(),'1 / 0');
   await get('preset').selectOption('exact');await get('finish').click();assert.equal(await get('count').innerText(),'1 / 0');assert.equal(await get('incumbent').innerText(),'10');
   await get('preset').selectOption('zero');await get('finish').click();assert.equal(await get('incumbent').innerText(),'0');assert.equal(await get('gap').innerText(),'Absolute gap: 0');
   await get('preset').selectOption('default');await get('cap').focus();await get('cap').press('End');assert.equal(await get('cap').inputValue(),'12');assert.equal(await get('count').innerText(),'0 / 1');
   await get('preset').selectOption('min');await get('finish').click();
   for(const width of [375,320]){
    await page.setViewportSize({width,height:900});assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=document.documentElement.clientWidth+1),route+'/'+width);
    assert.equal(await lab.locator('.ol-bb-scroll').getAttribute('tabindex'),'0');
   }
   if(route.includes('/learn/')){
    await page.waitForFunction(()=>Boolean(window.MathJax?.startup?.promise));await page.evaluate(()=>window.MathJax.startup.promise);
    assert.equal(await page.locator('.ol-lesson-body > h2').count(),11);
    const questions=page.locator('details').filter({has:page.locator('summary strong')});assert.equal(await questions.count(),7);
    for(const q of await questions.all())await q.locator('summary').click();
    assert.ok(await page.locator('mjx-container').count()>=20);assert.equal(await page.locator('mjx-merror').count(),0);
    const body=await page.locator('.ol-lesson-body').innerText();assert.ok(!body.includes(String.fromCharCode(92)+'(')&&!body.includes(String.fromCharCode(92)+'['),'No unrendered TeX');
    const response=await page.request.get(base+'/assets/code/optimization/opt011_example.py'),source=fs.readFileSync('assets/code/optimization/opt011_example.py','utf8');
    assert.equal(response.status(),200);assert.equal(await response.text(),source);assert.equal(await page.locator('.language-python code').textContent(),source);
    assert.equal(await page.locator('.ol-lesson-footer .ol-lesson-link').filter({hasText:'Next lesson'}).count(),0);
   }
   assert.equal(await page.locator('meta[name=robots]').getAttribute('content'),'index,follow');
   await page.close();
  }
  const context=await browser.newContext({javaScriptEnabled:false}),page=await context.newPage();
  await page.goto(base+routes[1]);assert.notEqual(await page.locator('[data-bb-controls]').getAttribute('disabled'),null);
  assert.ok(await page.locator('[data-bb-step]').isDisabled());assert.match(await page.locator('noscript').innerText(),/Default worked trace/);
  await context.close();assert.deepEqual(errors,[]);
  console.log('PASS: OPT-011 stepwise real tree, order, tightening, exact terminal states, keyboard/reflow, math, code identity and static fallback.');
 }finally{await browser.close();}
})().catch(e=>{console.error(e);process.exitCode=1;});
