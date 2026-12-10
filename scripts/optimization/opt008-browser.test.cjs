'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs');
const {chromium}=require('playwright');
(async()=>{
  const browser=await chromium.launch({headless:true}),base=process.env.OPTIMIZATION_SITE_URL||'http://127.0.0.1:8765';
  const results=[],errors=[];
  try{
    for(const route of ['/optimization/learn/modeling/model-assumptions-and-validation/','/optimization/labs/model-audit/']){
      const page=await browser.newPage({viewport:{width:1280,height:900}});page.on('pageerror',e=>errors.push(e.message));
      assert.equal((await page.goto(base+route,{waitUntil:'domcontentloaded'})).status(),200);
      await page.waitForFunction(()=>!document.querySelector('[data-va-controls]').disabled);
      const lab=page.locator('[data-va]'),preset=lab.getByLabel('Example audit case',{exact:true}),units=lab.getByLabel('Encoded time representation',{exact:true});
      const selected=lab.locator('[data-va-selected]'),reference=lab.locator('[data-va-reference]'),status=lab.locator('[data-va-model-status]');
      const choose=lab.getByRole('button',{name:'Select encoded optimum',exact:true});
      assert.equal(await status.innerText(),'Optimal');assert.equal(await reference.innerText(),'n=4; profit $20');
      assert.match(await selected.innerText(),/n=4: passes declared rules/);
      assert.equal(await lab.locator('[data-va-ledger] tr').count(),13);
      assert.deepEqual(await lab.locator('[data-va-scenarios] tr td:last-child').allTextContents(),['20','20','30','10']);
      await preset.selectOption('demand');
      assert.match(await selected.innerText(),/n=6: fails declared rules; arithmetic profit \$30/);
      assert.match(await lab.locator('[data-va-coverage]').innerText(),/Demand: Omitted; admits policy violations/);
      assert.match(await lab.locator('[data-va-checks]').innerText(),/Demand.*6 ≤ 4 kits.*Fail/s);
      assert.match(await lab.locator('[data-va-equivalence]').innerText(),/5, 6/);
      assert.match(await lab.locator('[data-va-optimizer-audit]').innerText(),/0 of 1/);
      await lab.getByRole('button',{name:'Restore formulation',exact:true}).click();
      assert.match(await selected.innerText(),/n=6: fails/);await choose.click();assert.match(await selected.innerText(),/n=4: passes/);
      await preset.selectOption('hidden');
      assert.equal(await reference.innerText(),'n=4; profit $20');
      assert.match(await lab.locator('[data-va-equivalence]').innerText(),/0, 1.*matching optimal value alone/s);
      assert.match(await lab.locator('[data-va-optimizer-audit]').innerText(),/1 of 1/);
      await preset.selectOption('minimum');
      assert.match(await selected.innerText(),/n=0: fails declared rules/);assert.equal(await reference.innerText(),'n=2; profit $-4');
      await lab.getByRole('button',{name:'Select declared-policy optimum',exact:true}).click();
      assert.match(await selected.innerText(),/n=2: passes declared rules; arithmetic profit \$-4/);
      await preset.selectOption('default');const before=await lab.locator('[data-va-comparison]').innerText();
      await units.selectOption('minutes');assert.equal(await lab.locator('[data-va-comparison]').innerText(),before);
      assert.match(await lab.locator('[data-va-equation]').innerText(),/30n ≤ 180 minutes/);
      await units.selectOption('mismatch');assert.equal(await status.innerText(),'Invalid units');
      assert.equal(await choose.isDisabled(),true);assert.equal(await reference.innerText(),'n=4; profit $20');
      assert.match(await lab.locator('[data-va-comparison]').innerText(),/Not computed/);
      assert.equal(await lab.locator('[data-va-encoded] circle').count(),0);
      assert.match(await lab.locator('[data-va-encoded]').textContent(),/Not computed: invalid units/);
      assert.match(await lab.locator('[data-va-units-note]').innerText(),/No encoded optimum or feasible set is computed/);
      await lab.getByRole('button',{name:'Restore formulation',exact:true}).click();assert.equal(await status.innerText(),'Optimal');
      await preset.selectOption('conflict');assert.equal(await status.innerText(),'Infeasible');
      assert.equal(await reference.innerText(),'Infeasible: no optimum');assert.equal(await choose.isDisabled(),true);
      assert.match(await lab.locator('[data-va-conflict]').innerText(),/Minimum 5 exceeds demand 4/);
      await lab.locator('[data-va-minimum-on]').uncheck();assert.equal(await status.innerText(),'Optimal');
      assert.equal(await reference.innerText(),'Infeasible: no optimum');
      await preset.selectOption('zero');
      assert.equal(await reference.innerText(),'n=2, 3, 4; profit $0');
      await lab.locator('[data-va-minimum-on]').uncheck();
      assert.match(await lab.locator('[data-va-optimizer-audit]').innerText(),/3 of 5/);
      await choose.click();assert.match(await selected.innerText(),/n=0: fails/);
      await lab.getByRole('button',{name:'Reset audit',exact:true}).click();
      await lab.locator('#ol-va-n').press('ArrowRight');assert.match(await selected.innerText(),/n=5: fails/);
      assert.match(await lab.locator('[data-va-status]').innerText(),/n=5/);
      const old=await lab.locator('[data-va-comparison]').innerText();
      await units.evaluate(el=>{el.value='';el.dispatchEvent(new Event('change',{bubbles:true}));});
      assert.equal(await lab.locator('[data-va-error]').isVisible(),true);assert.equal(await lab.locator('[data-va-comparison]').innerText(),old);
      await choose.click();assert.equal(await lab.locator('[data-va-error]').isVisible(),true);
      await lab.getByRole('button',{name:'Reset audit',exact:true}).click();assert.equal(await lab.locator('[data-va-error]').isVisible(),false);
      await lab.locator('summary').click();
      if(route.includes('/learn/')){
        await page.waitForFunction(()=>Boolean(window.MathJax?.startup?.promise));await page.evaluate(()=>window.MathJax.startup.promise);
        assert.equal(await page.locator('.ol-lesson-body > h2').count(),11);
        const questions=page.locator('details').filter({has:page.locator('summary strong')});assert.equal(await questions.count(),5);
        for(const question of await questions.all()){await question.locator('summary').click();assert.equal(await question.getAttribute('open'),'');}
        assert.ok(await page.locator('mjx-container').count()>=20);assert.equal(await page.locator('mjx-merror').count(),0);
        const file=await page.request.get(base+'/assets/code/optimization/opt008_example.py');assert.equal(file.status(),200);assert.equal(await file.text(),fs.readFileSync('assets/code/optimization/opt008_example.py','utf8'));
        assert.equal(await page.locator('.ol-lesson-footer .ol-lesson-link').filter({hasText:'Next lesson'}).count(),1);
      }
      assert.equal(await page.locator('meta[name=robots]').getAttribute('content'),'index,follow');
      for(const width of [375,320]){await page.setViewportSize({width,height:900});assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=document.documentElement.clientWidth+1),route+'/'+width);for(const scroller of await lab.locator('.ol-va-scroll').all())assert.equal(await scroller.getAttribute('tabindex'),'0');}
      await page.emulateMedia({reducedMotion:'reduce'});assert.equal(await page.locator('.research-header-flow').evaluate(el=>getComputedStyle(el).animationName),'none');
      results.push({route,passed:true});await page.close();
    }
    const context=await browser.newContext({javaScriptEnabled:false}),page=await context.newPage();
    await page.goto(base+'/optimization/labs/model-audit/');assert.equal(await page.locator('[data-va-units]').isDisabled(),true);
    assert.equal(await page.locator('[data-va-ledger] tr').count(),13);
    assert.match(await page.locator('noscript').innerText(),/default models allow counts2,3,4/);
    await context.close();assert.deepEqual(errors,[]);
    console.log('PASS: OPT-008/audit; policy omissions, matching-answer trap, units invariance/rejection, contradictions, loss/ties, independent audits, sensitivity, keyboard, reset/error recovery, math, mobile, static fallback and Python identity');
  }finally{fs.writeFileSync('/tmp/optimization-opt008-browser.json',JSON.stringify({results,errors},null,2));await browser.close();}
})().catch(error=>{console.error(error);process.exitCode=1;});
