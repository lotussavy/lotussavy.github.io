'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs');
const {chromium}=require('playwright');
(async()=>{
  const browser=await chromium.launch({headless:true}),base=process.env.OPTIMIZATION_SITE_URL||'http://127.0.0.1:8765';
  const results=[],errors=[];
  async function slider(el,value){await el.evaluate((input,v)=>{input.value=v;input.dispatchEvent(new Event('input',{bubbles:true}));},String(value));}
  try {
    for(const route of ['/optimization/learn/modeling/integer-and-mixed-integer-models/','/optimization/labs/integrality/']){
      const page=await browser.newPage({viewport:{width:1280,height:900}});page.on('pageerror',e=>errors.push(e.message));
      const response=await page.goto(base+route,{waitUntil:'domcontentloaded'});assert.equal(response.status(),200);
      await page.waitForFunction(()=>!document.querySelector('[data-im-controls]').disabled);
      const lab=page.locator('[data-im]'),kind=lab.getByLabel('Decision domains',{exact:true}),preset=lab.getByLabel('Reference scenario',{exact:true});
      const input=name=>lab.locator('[data-im-input="'+name+'"]');
      const best=lab.locator('[data-im-best]'),selected=lab.locator('[data-im-selected]');
      assert.equal(await best.innerText(),'18 points');
      assert.match(await lab.locator('[data-im-comparison]').innerText(),/17.5/);
      await kind.selectOption('mixed');assert.match(await selected.innerText(),/infeasible/);assert.equal(await best.innerText(),'17.5 points');
      assert.match(await lab.locator('[data-im-checks]').innerText(),/Integrality.*Fail/s);
      await lab.getByRole('button',{name:'Select an optimal decision',exact:true}).click();
      assert.equal(await input('x').inputValue(),'1');assert.equal(await input('y').inputValue(),'4.5');
      assert.match(await selected.innerText(),/optimal; 17.5 points/);
      assert.equal(await lab.locator('[data-im-shape] line').count(),4);
      await kind.selectOption('integer');assert.match(await selected.innerText(),/infeasible/);
      await lab.getByRole('button',{name:'Select an optimal decision',exact:true}).click();
      assert.equal(await input('x').inputValue(),'2');assert.equal(await input('y').inputValue(),'3');
      assert.equal(await best.innerText(),'17 points');assert.equal(await lab.locator('[data-im-gap]').innerText(),'1 point');
      assert.equal(await lab.locator('[data-im-shape] circle').count(),17);
      await lab.getByRole('button',{name:'Round LP decision',exact:true}).click();
      assert.equal(await input('x').inputValue(),'2');assert.equal(await input('y').inputValue(),'4');
      assert.match(await selected.innerText(),/infeasible; 20 points \(excluded\)/);
      assert.match(await lab.locator('[data-im-checks]').innerText(),/Time.*Fail.*Staffing.*Fail/s);
      await lab.getByRole('button',{name:'Floor LP decision',exact:true}).click();
      assert.match(await selected.innerText(),/\(1, 4\): feasible; 16 points/);
      assert.match(await lab.locator('[data-im-explanation]').innerText(),/feasible but loses 1 point/);
      await preset.selectOption('exact');
      for(const name of ['lp','mixed','integer']){await kind.selectOption(name);assert.equal(await best.innerText(),'17 points');assert.equal(await lab.locator('[data-im-gap]').innerText(),'0 points');}
      await preset.selectOption('thin');assert.equal(await best.innerText(),'No feasible value');
      assert.equal(await lab.getByRole('button',{name:'Select an optimal decision',exact:true}).isDisabled(),true);
      assert.equal(await lab.locator('[data-im-gap]').innerText(),'Undefined: infeasible');
      await kind.selectOption('lp');assert.equal(await best.innerText(),'2 points');
      await kind.selectOption('mixed');assert.equal(await best.innerText(),'1.5 points');
      await lab.getByRole('button',{name:'Select an optimal decision',exact:true}).click();assert.match(await selected.innerText(),/optimal; 1.5 points/);
      await preset.selectOption('empty');
      for(const name of ['lp','mixed','integer']){await kind.selectOption(name);assert.equal(await best.innerText(),'No feasible value');}
      assert.equal(await lab.getByRole('button',{name:'Round LP decision',exact:true}).isDisabled(),true);
      await kind.selectOption('mixed');await preset.selectOption('tie');
      assert.match(await selected.innerText(),/\(1, 0.5\): optimal; 0 points/);
      assert.match(await lab.locator('[data-im-all]').innerText(),/x=0, y∈\[0, 2\].*x=1, y∈\[0, 1\].*x=2, y=0/);
      assert.equal(await lab.locator('[data-im-optimal] line').count(),2);
      await slider(input('x'),0.5);assert.match(await selected.innerText(),/infeasible/);
      await kind.selectOption('lp');assert.match(await selected.innerText(),/optimal/);
      await preset.selectOption('zero');assert.match(await lab.locator('[data-im-all]').innerText(),/Every point in the LP region/);
      await lab.getByRole('button',{name:'Reset comparison',exact:true}).click();
      await input('x').press('ArrowRight');assert.equal(await input('x').inputValue(),'1.75');
      assert.match(await lab.locator('[data-im-status]').innerText(),/1.75/);
      const previous=await lab.locator('[data-im-comparison]').innerText();
      await kind.evaluate(el=>{el.value='';el.dispatchEvent(new Event('change',{bubbles:true}));});
      assert.equal(await lab.locator('[data-im-error]').isVisible(),true);assert.equal(await lab.locator('[data-im-comparison]').innerText(),previous);
      await lab.getByRole('button',{name:'Select an optimal decision',exact:true}).click();assert.equal(await lab.locator('[data-im-error]').isVisible(),true);
      await lab.getByRole('button',{name:'Reset comparison',exact:true}).click();
      assert.equal(await lab.locator('[data-im-error]').isVisible(),false);assert.equal(await input('x').inputValue(),'1.5');
      await lab.locator('details summary').click();assert.match(await lab.locator('[data-im-slices]').innerText(),/different integer-x intervals are not joined/);
      if(route.includes('/learn/')){
        await page.waitForFunction(()=>Boolean(window.MathJax?.startup?.promise));await page.evaluate(()=>window.MathJax.startup.promise);
        assert.equal(await page.locator('.ol-lesson-body > h2').count(),11);
        const quizzes=page.locator('details').filter({has:page.locator('summary strong')});assert.equal(await quizzes.count(),5);
        for(const q of await quizzes.all()){await q.locator('summary').click();assert.equal(await q.getAttribute('open'),'');}
        assert.ok(await page.locator('mjx-container').count()>=20);assert.equal(await page.locator('mjx-merror').count(),0);
        assert.equal(await page.locator('.ol-lesson-footer .ol-lesson-link').filter({hasText:'Next lesson'}).count(),0);
        const file=await page.request.get(base+'/assets/code/optimization/opt007_example.py');assert.equal(file.status(),200);assert.equal(await file.text(),fs.readFileSync('assets/code/optimization/opt007_example.py','utf8'));
      }
      assert.equal(await page.locator('meta[name=robots]').getAttribute('content'),'index,follow');
      for(const width of [375,320]){await page.setViewportSize({width,height:900});assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=document.documentElement.clientWidth+1),route+'/'+width);for(const scroller of await lab.locator('.ol-im-scroll').all())assert.equal(await scroller.getAttribute('tabindex'),'0');}
      await page.emulateMedia({reducedMotion:'reduce'});assert.equal(await page.locator('.research-header-flow').evaluate(el=>getComputedStyle(el).animationName),'none');
      results.push({route,passed:true});await page.close();
    }
    const context=await browser.newContext({javaScriptEnabled:false}),page=await context.newPage();
    await page.goto(base+'/optimization/labs/integrality/');assert.equal(await page.locator('[data-im-kind]').isDisabled(),true);assert.equal(await page.locator('[data-im-comparison] tr').count(),3);
    assert.match(await page.locator('noscript').innerText(),/mixed optimum \(1,4.5\), value17.5/);await context.close();assert.deepEqual(errors,[]);
    console.log('PASS: OPT-007/comparison; LP/MILP/ILP optima, rounding failures, integral relaxation, integer infeasibility, tied intervals, domain/rule checks, keyboard, reset/error recovery, math, mobile, static fallback and Python identity');
  }finally{fs.writeFileSync('/tmp/optimization-opt007-browser.json',JSON.stringify({results,errors},null,2));await browser.close();}
})().catch(error=>{console.error(error);process.exitCode=1;});
