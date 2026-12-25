'use strict';
const assert=require('node:assert/strict'), fs=require('node:fs');
const {chromium}=require('playwright');
(async()=>{
 const browser=await chromium.launch({headless:true, ...(process.env.OPT_CHROMIUM?{executablePath:process.env.OPT_CHROMIUM}:{})});
 const base=process.env.OPTIMIZATION_SITE_URL||'http://127.0.0.1:8765',errors=[];
 const routes=['/optimization/learn/algorithms/lp-relaxations-and-bounds/','/optimization/labs/relaxation/'];
 try{
  for(const route of routes){
   const page=await browser.newPage({viewport:{width:1280,height:900},reducedMotion:'reduce'});
   page.on('pageerror',e=>errors.push(e.message));
   assert.equal((await page.goto(base+route,{waitUntil:'domcontentloaded'})).status(),200);
   const lab=page.locator('[data-rb]'), get=k=>lab.locator('[data-rb-'+k+']'),val=k=>lab.locator('[data-rb-value="'+k+'"]');
   await page.waitForFunction(()=>!document.querySelector('[data-rb-controls]').disabled);
   assert.match(await get('lp').innerText(),/35\/3/);assert.equal(await get('ip').innerText(),'11 points');
   assert.match(await val('integrality').innerText(),/2\/3/);assert.match(await val('raw').innerText(),/5\/3/);
   await get('best').click();assert.match(await get('summary').innerText(),/Certified optimal/);assert.equal(await val('tightGap').innerText(),'0');
   assert.match(await val('raw').innerText(),/2\/3/);
   await get('preset').selectOption('min');assert.equal(await get('lp-label').innerText(),'LP lower bound');assert.equal(await get('lp').innerText(),'7 points');assert.equal(await get('ip').innerText(),'9 points');
   assert.equal(await val('lower').innerText(),'7');assert.equal(await val('upper').innerText(),'10');
   await get('best').click();assert.match(await get('summary').innerText(),/Not certified/);assert.equal(await val('tightGap').innerText(),'2');
   await get('preset').selectOption('exact');assert.match(await get('summary').innerText(),/Certified optimal/);assert.equal(await val('integrality').innerText(),'0');
   await get('preset').selectOption('lp-only');assert.match(await get('summary').innerText(),/LP feasible; integer model infeasible/);assert.ok(await get('best').isDisabled());assert.equal(await val('integrality').innerText(),'Not available');
   await get('preset').selectOption('empty');assert.match(await get('summary').innerText(),/Both models are infeasible/);assert.equal(await get('lp').innerText(),'Infeasible');
   await get('preset').selectOption('zero');assert.match(await val('relative').innerText(),/Undefined/);assert.equal(await val('raw').innerText(),'0');
   await get('reset').click();const x=page.getByLabel('Candidate x:');
   await x.focus();await x.press('End');assert.equal(await get('candidate').innerText(),'No valid bound');assert.equal(await val('lower').innerText(),'Not available');
   await get('reset').click();assert.equal(await x.inputValue(),'2');
   await get('sense').selectOption('min');assert.equal(await get('lp-label').innerText(),'LP lower bound');
   await get('reset').click();
   await lab.locator('summary').click();assert.match(await get('points-text').innerText(),/\(1, 3\).*\(2, 2\).*\(3, 1\)/);
   for(const width of [375,320]){
    await page.setViewportSize({width,height:900});
    assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=document.documentElement.clientWidth+1),route+'/'+width);
    for(const scroller of await lab.locator('.ol-rb-scroll').all())assert.equal(await scroller.getAttribute('tabindex'),'0');
   }
   if(route.includes('/learn/')){
    await page.waitForFunction(()=>Boolean(window.MathJax?.startup?.promise));await page.evaluate(()=>window.MathJax.startup.promise);
    assert.equal(await page.locator('.ol-lesson-body > h2').count(),11);
    const questions=page.locator('details').filter({has:page.locator('summary strong')});assert.equal(await questions.count(),6);
    for(const q of await questions.all())await q.locator('summary').click();
    assert.ok(await page.locator('mjx-container').count()>=20);assert.equal(await page.locator('mjx-merror').count(),0);
    const lessonText=await page.locator('.ol-lesson-body').innerText();
    assert.ok(!lessonText.includes(String.fromCharCode(92)+'(')&&!lessonText.includes(String.fromCharCode(92)+'['),'No unrendered TeX');
    const response=await page.request.get(base+'/assets/code/optimization/opt010_example.py');
    const source=fs.readFileSync('assets/code/optimization/opt010_example.py','utf8');
    assert.equal(response.status(),200);assert.equal(await response.text(),source);assert.equal(await page.locator('.language-python code').textContent(),source);
    assert.equal(await page.locator('.ol-lesson-footer .ol-lesson-link').filter({hasText:'Next lesson'}).count(),1);
   }
   assert.equal(await page.locator('meta[name=robots]').getAttribute('content'),'index,follow');
   await page.close();
  }
  const context=await browser.newContext({javaScriptEnabled:false}),page=await context.newPage();
  await page.goto(base+routes[1]);assert.notEqual(await page.locator('[data-rb-controls]').getAttribute('disabled'),null);
  assert.ok(await page.locator('[data-rb-preset]').isDisabled());
  assert.ok(await page.locator('[data-rb-reset]').isDisabled());
  assert.match(await page.locator('noscript').innerText(),/default maximum LP is 35\/3/);
  await context.close();assert.deepEqual(errors,[]);
  console.log('PASS: OPT-010 both senses, bound ledger and certification, infeasibility, zero, keyboard/reflow, math, download identity, and static fallback.');
 }finally{await browser.close();}
})().catch(e=>{console.error(e);process.exitCode=1;});
