'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs');
const {chromium}=require('playwright');
(async()=>{
 const browser=await chromium.launch({headless:true}),base=process.env.OPTIMIZATION_SITE_URL||'http://127.0.0.1:8765',errors=[];
 const routes=['/optimization/learn/algorithms/branch-and-cut/','/optimization/labs/branch-and-cut/'];
 try{
  for(const route of routes){
   const page=await browser.newPage({viewport:{width:1280,height:900},reducedMotion:'reduce'});
   page.on('pageerror',e=>errors.push(e.message));
   assert.equal((await page.goto(base+route,{waitUntil:'domcontentloaded'})).status(),200);
   const lab=page.locator('[data-bc]'),get=k=>lab.locator('[data-bc-'+k+']');
   await page.waitForFunction(()=>!document.querySelector('[data-bc-controls]').disabled);
   assert.equal(await get('nodes').innerText(),'0 / 1');assert.equal(await get('inc').innerText(),'None yet');
   await get('step').focus();await get('step').press('Enter');
   assert.match(await get('cut').innerText(),/Globally valid cut: x \+ y ≤ 4/);
   assert.match(await get('cut').innerText(),/35\/3 → 11.*Integer points: 3 → 3/);
   assert.equal(await get('bound').innerText(),'11');assert.equal(await get('inc').innerText(),'None yet');
   assert.equal(await get('work').innerText(),'2 LP solves · 1 cut');assert.equal(await get('nodes').innerText(),'0 / 1');
   assert.match(await get('plottext').innerText(),/\(7\/3, 7\/3\).*\(3, 1\)/);
   assert.ok(await get('plot').locator('polygon').count()>=2);assert.equal(await get('plot').locator('[stroke-dasharray]').count(),1);
   assert.equal(await get('plot').locator('circle[fill="#132e38"]').count(),3);
   await get('back').click();assert.equal(await get('work').innerText(),'0 LP solves · 0 cuts');
   await get('finish').click();assert.match(await get('summary').innerText(),/Certified optimal: 11/);
   assert.equal(await get('nodes').innerText(),'1 / 0');assert.match(await get('comparison').innerText(),/1 node, 2 LP solves.*Without cuts: 3 nodes, 3 LP solves/);
   assert.ok(await get('step').isDisabled());await get('reset').click();assert.equal(await get('nodes').innerText(),'0 / 1');
   await get('policy').selectOption('none');await get('finish').click();assert.equal(await get('nodes').innerText(),'3 / 0');
   await get('preset').selectOption('local');await get('step').click();
   assert.equal(await get('boundlabel').innerText(),'Global lower bound');assert.equal(await get('bound').innerText(),'7');
   await get('step').click();await get('step').click();assert.match(await get('cut').innerText(),/Node-local cut: x ≥ 1.*15\/2 → 8/);
   await get('finish').click();assert.equal(await get('nodes').innerText(),'5 / 0');assert.equal(await get('work').innerText(),'7 LP solves · 2 cuts');
   assert.match(await get('ledger').innerText(),/x ≥ 2 \(local\)/);assert.match(await get('summary').innerText(),/Certified optimal: 9/);
   await get('order').selectOption('left');await get('finish').click();assert.match(await get('summary').innerText(),/Certified optimal: 9/);
   await get('order').selectOption('right');await get('preset').selectOption('variable');await get('step').click();
   assert.match(await get('cut').innerText(),/y ≤ 3.*7 → 15\/2/);await get('finish').click();assert.equal(await get('nodes').innerText(),'7 / 0');
   await get('preset').selectOption('lp-only');await get('step').click();assert.match(await get('cut').innerText(),/Infeasible.*Integer points: 0 → 0/);
   await get('finish').click();assert.match(await get('summary').innerText(),/Certified integer infeasible/);
   await get('preset').selectOption('empty');await get('finish').click();assert.equal(await get('work').innerText(),'1 LP solve · 0 cuts');
   await get('preset').selectOption('exact');await get('finish').click();assert.equal(await get('inc').innerText(),'10');
   await get('preset').selectOption('zero');await get('finish').click();assert.equal(await get('inc').innerText(),'0');assert.equal(await get('gap').innerText(),'Absolute gap: 0');
   await get('preset').selectOption('default');await get('cap').focus();await get('cap').press('End');assert.equal(await get('cap').inputValue(),'12');assert.equal(await get('nodes').innerText(),'0 / 1');
   await get('preset').selectOption('local');await get('finish').click();
   await page.addScriptTag({path:require.resolve('axe-core/axe.min.js')});
   for(const width of [1280,375,320]){
    await page.setViewportSize({width,height:900});assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=document.documentElement.clientWidth+1),route+'/'+width);
    assert.equal(await lab.locator('.ol-bc-scroll').getAttribute('tabindex'),'0');
    const audit=await page.evaluate(()=>axe.run(document.querySelector('[data-bc]'),{runOnly:{type:'tag',values:['wcag2a','wcag2aa','wcag21a','wcag21aa']}}));assert.deepEqual(audit.violations.map(v=>[v.id,v.nodes.map(n=>n.target)]),[],route+' populated tree/'+width);
   }
   if(route.includes('/learn/')){
    await page.waitForFunction(()=>Boolean(window.MathJax?.startup?.promise));await page.evaluate(()=>window.MathJax.startup.promise);
    assert.equal(await page.locator('.ol-lesson-body > h2').count(),11);
    const questions=page.locator('details').filter({has:page.locator('summary strong')});assert.equal(await questions.count(),7);
    for(const q of await questions.all())await q.locator('summary').click();
    assert.ok(await page.locator('mjx-container').count()>=20);assert.equal(await page.locator('mjx-merror').count(),0);
    const body=await page.locator('.ol-lesson-body').innerText();assert.ok(!body.includes(String.fromCharCode(92)+'(')&&!body.includes(String.fromCharCode(92)+'['),'No unrendered TeX');
    const response=await page.request.get(base+'/assets/code/optimization/opt012_example.py'),source=fs.readFileSync('assets/code/optimization/opt012_example.py','utf8');
    assert.equal(response.status(),200);assert.equal(await response.text(),source);assert.equal(await page.locator('.language-python code').textContent(),source);
    assert.equal(await page.locator('.ol-lesson-footer .ol-lesson-link').filter({hasText:'Next lesson'}).count(),0);
   }
   assert.equal(await page.locator('meta[name=robots]').getAttribute('content'),'index,follow');await page.close();
  }
  const context=await browser.newContext({javaScriptEnabled:false}),page=await context.newPage();
  await page.goto(base+routes[1]);assert.notEqual(await page.locator('[data-bc-controls]').getAttribute('disabled'),null);
  assert.ok(await page.locator('[data-bc-step]').isDisabled());assert.match(await page.locator('noscript').innerText(),/Default: the LP optimum is 35\/3/);
  await context.close();assert.deepEqual(errors,[]);
  console.log('PASS: OPT-012 exact global/local cuts, reoptimization, preserved points and plot, cut/no-cut comparison, status, keyboard, reflow, math, code identity and fallback.');
 }finally{await browser.close();}
})().catch(e=>{console.error(e);process.exitCode=1;});
