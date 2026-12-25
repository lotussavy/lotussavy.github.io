'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs');
const {chromium}=require('playwright');
(async()=>{
 const browser=await chromium.launch({headless:true}),base=process.env.OPTIMIZATION_SITE_URL||'http://127.0.0.1:8765',errors=[];
 const routes=['/optimization/learn/algorithms/heuristics-versus-exact-methods/','/optimization/labs/heuristics/'];
 try{
  for(const route of routes){
   const page=await browser.newPage({viewport:{width:1280,height:900},reducedMotion:'reduce'});
   page.on('pageerror',e=>errors.push(e.message));
   assert.equal((await page.goto(base+route,{waitUntil:'domcontentloaded'})).status(),200);
   const lab=page.locator('[data-he]'),get=k=>lab.locator('[data-he-'+k+']');
   await page.waitForFunction(()=>!document.querySelector('[data-he-controls]').disabled);
   assert.equal(await get('hvalue').innerText(),'19');assert.equal(await get('inc').innerText(),'0');
   assert.equal(await get('bound').innerText(),'22');assert.match(await get('certificate').innerText(),/114\/5/);
   assert.match(await get('status').innerText(),/Not yet certified.*gap at most 3/);
   assert.equal(await get('items').locator('tr').count(),6);
   await get('improve').check();assert.match(await get('local').innerText(),/No strictly improving.*local optimality/);
   assert.equal(await get('work').innerText(),'6 greedy item checks · 12 neighbor checks');
   await get('step').focus();await get('step').press('Enter');
   assert.equal(await get('budget-text').innerText(),'1 / 64');
   assert.match(await get('last').innerText(),/mask 0, Empty set/);
   await get('budget').focus();await get('budget').press('Home');
   for(let i=0;i<7;i++)await get('budget').press('ArrowRight');
   assert.equal(await get('budget-text').innerText(),'7 / 64');assert.equal(await get('inc').innerText(),'22');
   assert.match(await get('status').innerText(),/Certified optimal: 22 by equality.*7 of 64/);assert.match(await get('compare').innerText(),/actual objective loss 3/);
   assert.match(await get('chart').getAttribute('aria-label'),/heuristic 19, search incumbent 22, proven upper bound 22/);
   await get('finish').click();assert.match(await get('status').innerText(),/All 64 subsets examined. Certified optimal: 22/);
   assert.equal(await get('ledger').locator('tr').count(),8);assert.ok(await get('step').isDisabled());
   await get('reset').click();await get('seed').check();assert.equal(await get('inc').innerText(),'19');
   await get('eight').click();assert.equal(await get('budget-text').innerText(),'8 / 64');assert.equal(await get('inc').innerText(),'22');
   await get('finish').click();assert.match(await get('status').innerText(),/All 64 subsets examined/);
   await get('policy').selectOption('lightest');assert.equal(await get('budget-text').innerText(),'0 / 64');
   assert.equal(await get('inc').innerText(),await get('hvalue').innerText());
   await get('policy').selectOption('density');await get('preset').selectOption('improve');await get('improve').uncheck();
   assert.equal(await get('hvalue').innerText(),'23');assert.equal(await get('inc').innerText(),'23');
   await get('improve').check();assert.equal(await get('hvalue').innerText(),'25');
   assert.match(await get('local').innerText(),/A, B → A, C: 23 → 25/);
   assert.match(await get('status').innerText(),/Certified optimal: 25.*0 of 64/);
   await get('seed').uncheck();assert.equal(await get('inc').innerText(),'0');assert.match(await get('status').innerText(),/Certified optimal: 25/);
   await get('preset').selectOption('coincide');await get('seed').check();
   assert.equal(await get('hvalue').innerText(),'15');assert.equal(await get('bound').innerText(),'23');
   assert.match(await get('status').innerText(),/Not yet certified.*gap at most 8/);
   await get('finish').click();assert.equal(await get('bound').innerText(),'15');assert.match(await get('compare').innerText(),/actual objective loss 0/);
   await get('preset').selectOption('ties');await get('finish').click();assert.equal(await get('inc').innerText(),'20');
   await get('preset').selectOption('zero');assert.equal(await get('bound').innerText(),'0');assert.match(await get('status').innerText(),/Certified optimal: 0/);
   await get('preset').selectOption('trap');await get('capacity').focus();await get('capacity').press('Home');
   assert.equal(await get('capacity-text').innerText(),'0');assert.equal(await get('hvalue').innerText(),'0');assert.equal(await get('bound').innerText(),'0');
   await get('capacity').press('End');assert.equal(await get('capacity-text').innerText(),'30');assert.equal(await get('hvalue').innerText(),'43');
   await get('preset').selectOption('improve');await get('finish').click();
   await lab.locator('details > summary').click();
   await page.addScriptTag({path:require.resolve('axe-core/axe.min.js')});
   for(const width of [1280,375,320]){
    await page.setViewportSize({width,height:900});
    assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=document.documentElement.clientWidth+1),route+'/'+width);
    for(const wrap of await lab.locator('.ol-he-scroll').all())assert.equal(await wrap.getAttribute('tabindex'),'0');
    const audit=await page.evaluate(()=>axe.run(document.querySelector('[data-he]'),{runOnly:{type:'tag',values:['wcag2a','wcag2aa','wcag21a','wcag21aa']}}));
    assert.deepEqual(audit.violations.map(v=>[v.id,v.nodes.map(n=>n.target)]),[],route+' populated comparison/'+width);
   }
   if(route.includes('/learn/')){
    await page.waitForFunction(()=>Boolean(window.MathJax?.startup?.promise));await page.evaluate(()=>window.MathJax.startup.promise);
    assert.equal(await page.locator('.ol-lesson-body > h2').count(),11);
    const questions=page.locator('details').filter({has:page.locator('summary strong')});assert.equal(await questions.count(),7);
    for(const q of await questions.all())await q.locator('summary').click();
    assert.ok(await page.locator('mjx-container').count()>=20);assert.equal(await page.locator('mjx-merror').count(),0);
    const body=await page.locator('.ol-lesson-body').innerText();assert.ok(!body.includes(String.fromCharCode(92)+'(')&&!body.includes(String.fromCharCode(92)+'['),'No unrendered TeX');
    const response=await page.request.get(base+'/assets/code/optimization/opt013_example.py'),source=fs.readFileSync('assets/code/optimization/opt013_example.py','utf8');
    assert.equal(response.status(),200);assert.equal(await response.text(),source);assert.equal(await page.locator('.language-python code').textContent(),source);
    assert.equal(await page.locator('.ol-lesson-footer .ol-lesson-link').filter({hasText:'Next lesson'}).count(),1);
   }
   assert.equal(await page.locator('meta[name=robots]').getAttribute('content'),'index,follow');await page.close();
  }
  const context=await browser.newContext({javaScriptEnabled:false}),page=await context.newPage();
  for(const route of routes){
   await page.goto(base+route);
   const lab=page.locator('[data-he]');
   assert.notEqual(await lab.locator('[data-he-controls]').getAttribute('disabled'),null);
   assert.notEqual(await lab.locator('[data-he-search-controls]').getAttribute('disabled'),null);
   for(const control of await lab.locator('select,input,button').all())assert.ok(await control.isDisabled());
   assert.match(await lab.locator('noscript').innerText(),/B and C gives 22/);
  }
  await context.close();assert.deepEqual(errors,[]);
  console.log('PASS: OPT-013 feasible greedy/local search, bound equality and complete proof, warm start, ties, zero, budget controls, keyboard, populated accessibility/reflow, math, code identity and fallback.');
 }finally{await browser.close();}
})().catch(e=>{console.error(e);process.exitCode=1;});
