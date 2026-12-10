'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs');
const {chromium}=require('playwright');
(async()=>{
  const browser=await chromium.launch({headless:true}),base=process.env.OPTIMIZATION_SITE_URL||'http://127.0.0.1:8765';
  const results=[],errors=[];
  try{
    for(const route of ['/optimization/learn/algorithms/enumeration-search-and-complexity/','/optimization/labs/enumeration/']){
      const page=await browser.newPage({viewport:{width:1280,height:900}});page.on('pageerror',e=>errors.push(e.message));
      assert.equal((await page.goto(base+route,{waitUntil:'domcontentloaded'})).status(),200);
      await page.waitForFunction(()=>!document.querySelector('[data-en-controls]').disabled);
      const lab=page.locator('[data-en]'),status=lab.locator('[data-en-search-status]'),checked=lab.locator('[data-en-checked]'),value=lab.locator('[data-en-incumbent]');
      const step=lab.getByRole('button',{name:'Step one candidate',exact:true}),batch=lab.getByRole('button',{name:'Check next 4',exact:true}),complete=lab.getByRole('button',{name:'Complete search',exact:true});
      const preset=lab.getByLabel('Search example',{exact:true}),order=lab.getByLabel('Enumeration order',{exact:true});
      const restart=lab.getByRole('button',{name:'Restart search',exact:true}),reset=lab.getByRole('button',{name:'Reset all',exact:true});
      assert.equal(await status.innerText(),'Not started');assert.equal(await checked.innerText(),'0 / 16');assert.equal(await value.innerText(),'None found');
      assert.equal(await lab.locator('[data-en-count-binary]').innerText(),'1,024');
      assert.equal(await lab.locator('[data-en-count-assignments]').innerText(),'59,049');
      assert.equal(await lab.locator('[data-en-count-permutations]').innerText(),'3,628,800');
      await step.click();assert.equal(await value.innerText(),'0 benefit points');assert.equal(await lab.locator('[data-en-point]').getAttribute('visibility'),'visible');
      await restart.click();await batch.click();await batch.click();
      assert.equal(await checked.innerText(),'8 / 16');assert.equal(await value.innerText(),'9 benefit points');
      assert.match(await status.innerText(),/Incomplete/);assert.equal(await lab.locator('[data-en-ledger] tr').count(),8);
      assert.match(await lab.locator('[data-en-bar-desc]').textContent(),/5 feasible found, 3 rejected, 8 unchecked/);
      assert.match(await lab.locator('[data-en-work]').innerText(),/32 coordinate inspections/);
      await step.click();await step.click();assert.equal(await value.innerText(),'11 benefit points');
      assert.equal(await status.innerText(),'Incomplete');assert.match(await lab.locator('[data-en-certificate]').innerText(),/No global certificate/);
      await complete.click();assert.equal(await status.innerText(),'Optimal');assert.equal(await checked.innerText(),'16 / 16');
      assert.equal(await lab.locator('[data-en-ties]').innerText(),'All optimal assignments: 1001');
      assert.match(await lab.locator('[data-en-bar-desc]').textContent(),/9 feasible found, 7 rejected, 0 unchecked/);
      assert.match(await lab.locator('[data-en-chart-desc]').textContent(),/best benefit is 11/);
      assert.equal(await lab.locator('[data-en-marker]').getAttribute('x1'),'500');assert.equal(await complete.isDisabled(),true);
      // The count panel never edits or resets the project search.
      await lab.locator('#ol-en-count-n').press('End');await lab.locator('#ol-en-count-m').press('End');
      assert.equal(await lab.locator('[data-en-count-binary]').innerText(),'1,152,921,504,606,846,976');assert.equal(await status.innerText(),'Optimal');
      assert.match(await lab.locator('[data-en-count-growth]').innerText(),/ordering count by 61/);
      await lab.locator('#ol-en-count-n').press('Home');assert.equal(await lab.locator('[data-en-count-permutations]').innerText(),'1');
      await preset.selectOption('reverse');assert.equal(await checked.innerText(),'0 / 16');
      await step.click();assert.equal(await value.innerText(),'None found');assert.equal(await status.innerText(),'Incomplete');
      assert.equal(await lab.locator('[data-en-point]').getAttribute('visibility'),'hidden');assert.equal(await lab.locator('[data-en-line]').getAttribute('d'),'');
      await complete.click();assert.equal(await lab.locator('[data-en-ties]').innerText(),'All optimal assignments: 1001');
      await preset.selectOption('ties');await complete.click();assert.equal(await value.innerText(),'8 benefit points');
      assert.equal(await lab.locator('[data-en-ties]').innerText(),'All optimal assignments: 0001, 1010');
      await preset.selectOption('impossible');await batch.click();assert.equal(await value.innerText(),'None found');assert.equal(await status.innerText(),'Incomplete');
      await complete.click();assert.equal(await status.innerText(),'Infeasible');assert.match(await lab.locator('[data-en-certificate]').innerText(),/none satisfies/);
      await lab.locator('[data-en-required]').uncheck();assert.equal(await status.innerText(),'Not started');
      await complete.click();assert.equal(await value.innerText(),'0 benefit points');assert.equal(await status.innerText(),'Optimal');
      await preset.selectOption('large');await complete.click();assert.equal(await checked.innerText(),'256 / 256');
      assert.equal(await value.innerText(),'30 benefit points');assert.equal(await lab.locator('[data-en-items] tr').count(),8);
      assert.equal(await lab.locator('[data-en-ledger] tr').count(),256);
      await reset.click();await lab.locator('#ol-en-n').press('ArrowRight');assert.equal(await checked.innerText(),'0 / 32');
      await step.press('Enter');assert.equal(await checked.innerText(),'1 / 32');
      await order.selectOption('descending');assert.equal(await checked.innerText(),'0 / 32');
      // User-initiated playback, pause stability, input invalidation and motion preference.
      await reset.click();await lab.getByRole('button',{name:'Play search',exact:true}).click();
      await page.waitForFunction(()=>document.querySelector('[data-en-checked]').textContent!=='0 / 16');
      await lab.getByRole('button',{name:'Pause search',exact:true}).click();const paused=await checked.innerText();
      await page.waitForTimeout(650);assert.equal(await checked.innerText(),paused);
      await lab.getByRole('button',{name:'Play search',exact:true}).click();await order.selectOption('descending');
      assert.equal(await checked.innerText(),'0 / 16');assert.equal(await lab.getByRole('button',{name:'Play search',exact:true}).isEnabled(),true);
      await page.emulateMedia({reducedMotion:'reduce'});
      // Media-query change events are asynchronous; observe the rendered response.
      await page.waitForFunction(()=>window.matchMedia('(prefers-reduced-motion: reduce)').matches&&document.querySelector('[data-en-play]').disabled);
      assert.equal(await lab.getByRole('button',{name:'Play search',exact:true}).isDisabled(),true);
      assert.match(await lab.locator('[data-en-motion-note]').innerText(),/Reduced motion/);await step.click();assert.equal(await checked.innerText(),'1 / 16');
      const before=await lab.locator('[data-en-ledger]').innerText();
      await order.evaluate(el=>{el.value='';el.dispatchEvent(new Event('change',{bubbles:true}));});
      assert.equal(await lab.locator('[data-en-error]').isVisible(),true);assert.equal(await lab.locator('[data-en-ledger]').innerText(),before);
      assert.equal(await status.innerText(),'Paused — invalid inputs');
      await step.click();assert.equal(await lab.locator('[data-en-error]').isVisible(),true);
      await reset.click();assert.equal(await lab.locator('[data-en-error]').isVisible(),false);assert.equal(await checked.innerText(),'0 / 16');
      for(const summary of await lab.locator('summary').all())await summary.click();
      if(route.includes('/learn/')){
        await page.waitForFunction(()=>Boolean(window.MathJax?.startup?.promise));await page.evaluate(()=>window.MathJax.startup.promise);
        assert.equal(await page.locator('.ol-lesson-body > h2').count(),11);
        const questions=page.locator('details').filter({has:page.locator('summary strong')});assert.equal(await questions.count(),5);
        for(const question of await questions.all()){await question.locator('summary').click();assert.equal(await question.getAttribute('open'),'');}
        assert.ok(await page.locator('mjx-container').count()>=20);assert.equal(await page.locator('mjx-merror').count(),0);
        const response=await page.request.get(base+'/assets/code/optimization/opt009_example.py');assert.equal(response.status(),200);
        const source=fs.readFileSync('assets/code/optimization/opt009_example.py','utf8');assert.equal(await response.text(),source);
        assert.equal(await page.locator('.language-python code').textContent(),source);
        assert.equal(await page.locator('.ol-lesson-footer .ol-lesson-link').filter({hasText:'Next lesson'}).count(),0);
      }
      assert.equal(await page.locator('meta[name=robots]').getAttribute('content'),'index,follow');
      for(const width of [375,320]){await page.setViewportSize({width,height:900});assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=document.documentElement.clientWidth+1),route+'/'+width);for(const scroller of await lab.locator('.ol-en-scroll').all())assert.equal(await scroller.getAttribute('tabindex'),'0');}
      results.push({route,passed:true});await page.close();
    }
    const context=await browser.newContext({javaScriptEnabled:false}),page=await context.newPage();
    await page.goto(base+'/optimization/labs/enumeration/');assert.equal(await page.locator('[data-en-case]').isDisabled(),true);
    await page.getByText('Worked default result (also available without JavaScript)',{exact:true}).click();
    assert.match(await page.locator('.ol-en').innerText(),/unique maximum is A,D/);assert.match(await page.locator('noscript').innerText(),/16 candidates, nine feasible/);
    await context.close();assert.deepEqual(errors,[]);
    console.log('PASS: OPT-009/explorer; exact counts, independent panels, search prefixes and certificates, ties, both orders, empty/infeasible cases, play/pause, input invalidation, error recovery, keyboard, reduced motion, math, mobile, source identity and static fallback');
  }finally{fs.writeFileSync('/tmp/optimization-opt009-browser.json',JSON.stringify({results,errors},null,2));await browser.close();}
})().catch(error=>{console.error(error);process.exitCode=1;});
