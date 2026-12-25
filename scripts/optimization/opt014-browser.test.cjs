'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs');
const {chromium}=require('playwright');
(async()=>{
 const browser=await chromium.launch({headless:true}),base=process.env.OPTIMIZATION_SITE_URL||'http://127.0.0.1:8765',errors=[];
 const routes=['/optimization/learn/algorithms/optimality-gap-and-solver-logs/','/optimization/labs/solver-logs/'];
 try{
  for(const route of routes){
   const page=await browser.newPage({viewport:{width:1280,height:900},reducedMotion:'reduce'});
   page.on('pageerror',e=>errors.push(e.message));
   assert.equal((await page.goto(base+route,{waitUntil:'domcontentloaded'})).status(),200);
   const lab=page.locator('[data-sl]'),get=k=>lab.locator('[data-sl-'+k+']');
   await page.waitForFunction(()=>!document.querySelector('[data-sl-controls]').disabled);
   const value=async(k,v)=>assert.equal(await get(k).innerText(),String(v),k);
   const status=async re=>assert.match(await get('status').innerText(),re);
   await value('inc',19);await value('bound',22);await value('gap',3);await value('relative-gap','15.79%');
   await value('step-text','0 / 9');await status(/Ready/);
   await get('next').focus();await get('next').press('Enter');await value('step-text','1 / 9');
   await get('step').focus();await get('step').press('End');await value('inc',22);await value('bound',22);await status(/OPTIMAL/);
   await value('relative-gap','0%');await value('gap',0);assert.equal(await get('log').locator('tr').count(),10);
   assert.match(await get('track').getAttribute('aria-label'),/interval from 22 to 22/);
   assert.equal(await get('run').isDisabled(),true);await get('step').press('Home');await value('inc',19);
   await get('run').click();await status(/OPTIMAL/);await get('reset').click();await value('step-text','0 / 9');
   await get('limit').selectOption('4');await get('run').click();await status(/NODE_LIMIT.*feasible solution, proof incomplete/);
   await value('step-text','4 / 4');await value('relative-gap','15.79%');
   await get('relative').selectOption('2000');await status(/GAP_TARGET.*exact optimality not proved/);
   await value('step-text','0 / 0');assert.ok(await get('run').isDisabled());
   await get('relative').selectOption('0');await get('absolute').selectOption('3');await status(/GAP_TARGET/);
   await get('absolute').selectOption('0');await get('warm').uncheck();await value('inc','Not available');
   await value('relative-gap','Not available');await get('run').click();await status(/NODE_LIMIT.*infeasibility not proved/);
   assert.equal(await get('band').isVisible(),false);assert.match(await get('track').getAttribute('aria-label'),/no incumbent/);
   await get('warm').check();await get('limit').selectOption('127');await get('sense').selectOption('min');
   await value('inc',-19);await value('bound',-22);await value('relative-gap','15.79%');
   assert.match(await get('inc-label').innerText(),/upper bound/);assert.match(await get('bound-label').innerText(),/lower bound/);
   await get('run').click();await status(/OPTIMAL/);await value('inc',-22);
   await get('sense').selectOption('max');await get('shift').selectOption('-19');await value('inc',0);await value('bound',3);
   await value('relative-gap','∞ (undefined finite %)');await get('relative').selectOption('5000');await status(/Ready/);
   await get('absolute').selectOption('3');await status(/GAP_TARGET/);
   await get('absolute').selectOption('0');await get('relative').selectOption('0');await get('shift').selectOption('-20');
   await value('inc',-1);await value('bound',2);await value('relative-gap','300.00%');assert.match(await get('explanation').innerText(),/straddle zero/);
   await get('shift').selectOption('-22');await get('run').click();await value('inc',0);await value('relative-gap','0%');await status(/OPTIMAL/);
   await get('shift').selectOption('0');await get('preset').selectOption('zero');await value('inc',0);await value('bound',0);await status(/OPTIMAL/);
   await get('preset').selectOption('coincide');await value('inc',15);await value('bound',23);
   await get('step').focus();await get('step').press('End');await value('step-text','11 / 11');await value('inc',15);await value('bound',15);await status(/OPTIMAL/);
   await lab.locator('details > summary').click();assert.equal(await get('items').locator('tr').count(),6);
   await page.addScriptTag({path:require.resolve('axe-core/axe.min.js')});
   for(const width of [1280,375,320]){
    await page.setViewportSize({width,height:900});
    assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=document.documentElement.clientWidth+1),route+'/'+width);
    for(const wrap of await lab.locator('.ol-sl-scroll').all())assert.equal(await wrap.getAttribute('tabindex'),'0');
    const audit=await page.evaluate(()=>axe.run(document.querySelector('[data-sl]'),{runOnly:{type:'tag',values:['wcag2a','wcag2aa','wcag21a','wcag21aa']}}));
    assert.deepEqual(audit.violations.map(v=>[v.id,v.nodes.map(n=>n.target)]),[],route+' populated logs/'+width);
   }
   if(route.includes('/learn/')){
    await page.waitForFunction(()=>Boolean(window.MathJax?.startup?.promise));await page.evaluate(()=>window.MathJax.startup.promise);
    assert.equal(await page.locator('.ol-lesson-body > h2').count(),11);
    const questions=page.locator('details').filter({has:page.locator('summary strong')});assert.equal(await questions.count(),8);
    for(const q of await questions.all())await q.locator('summary').click();
    assert.ok(await page.locator('mjx-container').count()>=20);assert.equal(await page.locator('mjx-merror').count(),0);
    const body=await page.locator('.ol-lesson-body').innerText();assert.ok(!body.includes(String.fromCharCode(92)+'(')&&!body.includes(String.fromCharCode(92)+'['),'No unrendered TeX');
    const response=await page.request.get(base+'/assets/code/optimization/opt014_example.py'),source=fs.readFileSync('assets/code/optimization/opt014_example.py','utf8');
    assert.equal(response.status(),200);assert.equal(await response.text(),source);assert.equal(await page.locator('.language-python code').textContent(),source);
    assert.equal(await page.locator('.ol-lesson-footer .ol-lesson-link').filter({hasText:'Next lesson'}).count(),0);
   }
   assert.equal(await page.locator('meta[name=robots]').getAttribute('content'),'index,follow');await page.close();
  }
  const context=await browser.newContext({javaScriptEnabled:false}),page=await context.newPage();
  for(const route of routes){
   await page.goto(base+route);const lab=page.locator('[data-sl]');
   assert.notEqual(await lab.locator('[data-sl-controls]').getAttribute('disabled'),null);
   for(const control of await lab.locator('select,input,button').all())assert.ok(await control.isDisabled());
   assert.match(await lab.locator('noscript').innerText(),/nine nodes, B,C achieves 22/);
   assert.equal(await lab.locator('[data-sl-inc]').innerText(),'19');
  }
  await context.close();assert.deepEqual(errors,[]);
  console.log('PASS: OPT-014 exact, gap-target and node-limit stops; bound-only improvement, cold start, min/max, signed and zero gaps, replay controls, populated accessibility/reflow, math, code identity and fallback.');
 }finally{await browser.close();}
})().catch(e=>{console.error(e);process.exitCode=1;});
