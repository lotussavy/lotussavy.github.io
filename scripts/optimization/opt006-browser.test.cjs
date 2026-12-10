'use strict';
const assert = require('node:assert/strict');
const fs = require('node:fs');
const { chromium } = require('playwright');
(async () => {
  const browser = await chromium.launch({ headless: true });
  const base = process.env.OPTIMIZATION_SITE_URL || 'http://127.0.0.1:8765';
  const routes = ['/optimization/learn/modeling/linear-programs-and-geometry/', '/optimization/labs/linear-programming/'];
  const results = [], errors = [];
  async function slider(el, value) {
    await el.evaluate((input, v) => { input.value = v; input.dispatchEvent(new Event('input', { bubbles: true })); }, String(value));
  }
  try {
    for (const route of routes) {
      const page = await browser.newPage({ viewport: { width: 1280, height: 900 } });
      page.on('pageerror', e => errors.push(e.message));
      const response = await page.goto(base + route, { waitUntil: 'domcontentloaded' });
      assert.equal(response.status(), 200);
      const lab = page.locator('[data-lp]');
      await page.waitForFunction(() => !document.querySelector('[data-lp-controls]').disabled);
      const input = name => lab.locator('[data-lp-input="' + name + '"]');
      const preset = lab.getByLabel('Example scenario', { exact: true });
      const value = lab.locator('[data-lp-value]'), solution = lab.locator('[data-lp-solution]');
      assert.equal(await value.innerText(), '18 points');
      assert.match(await lab.locator('[data-lp-selected]').innerText(), /\(3, 4\): feasible; 17 points/);
      assert.match(await lab.locator('[data-lp-checks]').innerText(), /Staffing.*10 ≤ 10 staff-hours.*tight/s);
      const corners = await lab.locator('[data-lp-vertices] th').allTextContents();
      await slider(input('b'), 3);
      assert.deepEqual(await lab.locator('[data-lp-vertices] th').allTextContents(), corners);
      assert.equal(await solution.innerText(), 'Entire optimal segment');
      await preset.selectOption('edge');
      assert.equal(await value.innerText(), '10 points');
      assert.equal(await solution.innerText(), 'Entire optimal segment');
      assert.match(await lab.locator('[data-lp-set]').innerText(), /Every point.*\(5, 0\).*\(2, 6\)|Every point.*\(2, 6\).*\(5, 0\)/);
      assert.match(await lab.locator('[data-lp-selected]').innerText(), /\(3, 4\): optimal; 10 points/);
      assert.equal(await lab.locator('[data-lp-vertices] tr').filter({ hasText: 'Yes' }).count(), 2);
      await preset.selectOption('zero');
      assert.equal(await solution.innerText(), 'Entire feasible region is optimal');
      assert.match(await lab.locator('[data-lp-selected]').innerText(), /\(1, 1\): optimal; 0 points/);
      assert.equal(await lab.locator('[data-lp-levels] line').count(), 0);
      assert.match(await lab.locator('[data-lp-level-note]').innerText(), /no distinguished objective line/);
      await preset.selectOption('favor');
      assert.equal(await value.innerText(), '24 points');
      assert.match(await lab.locator('[data-lp-set]').innerText(), /\(0, 8\)/);
      await preset.selectOption('empty');
      assert.equal(await value.innerText(), 'No feasible value');
      assert.equal(await solution.innerText(), 'Infeasible: no optimizer');
      assert.equal(await lab.getByRole('button', { name: 'Select an optimal point', exact: true }).isDisabled(), true);
      assert.equal(await lab.locator('[data-lp-optimal] path').count(), 0);
      await preset.selectOption('line');
      assert.equal(await value.innerText(), '18 points');
      assert.match(await lab.locator('[data-lp-region]').innerText(), /nonempty line segment/);
      assert.equal(await lab.locator('[data-lp-vertices] tr').count(), 2);
      await preset.selectOption('point');
      assert.equal(await solution.innerText(), 'Unique optimal point');
      assert.equal(await value.innerText(), '0 points');
      assert.equal(await lab.locator('[data-lp-vertices] tr').count(), 1);
      await lab.getByRole('button', { name: 'Reset explorer', exact: true }).click();
      await lab.getByRole('button', { name: 'Select an optimal point', exact: true }).click();
      assert.equal(await input('x').inputValue(), '2'); assert.equal(await input('y').inputValue(), '6');
      assert.match(await lab.locator('[data-lp-selected]').innerText(), /optimal; 18 points/);
      await slider(input('x'), 10); await slider(input('y'), 10);
      assert.match(await lab.locator('[data-lp-selected]').innerText(), /infeasible; 50 points \(excluded\)/);
      assert.equal(await value.innerText(), '18 points');
      await lab.locator('[data-lp-toggle="staffOn"]').uncheck();
      assert.equal(await input('staff').isDisabled(), true);
      assert.match(await lab.locator('[data-lp-checks]').innerText(), /Staffing.*Excluded.*Off/s);
      await lab.getByRole('button', { name: 'Reset explorer', exact: true }).click();
      await input('x').press('ArrowRight'); assert.equal(await input('x').inputValue(), '3.5');
      assert.match(await lab.locator('[data-lp-status]').innerText(), /\(3.5, 4\)/);
      // Horizontal and vertical objective levels both draw without NaN geometry.
      await slider(input('a'), 0); assert.equal(await lab.locator('[data-lp-levels] line').count(), 2);
      await slider(input('a'), 3); await slider(input('b'), 0); assert.equal(await lab.locator('[data-lp-levels] line').count(), 2);
      assert.equal(await lab.locator('svg [x1="NaN"],svg [y1="NaN"]').count(), 0);
      const previous = await lab.locator('[data-lp-vertices]').innerText();
      await preset.evaluate(el => { el.value = ''; el.dispatchEvent(new Event('change', { bubbles: true })); });
      assert.equal(await lab.locator('[data-lp-error]').isVisible(), true);
      assert.equal(await lab.locator('[data-lp-vertices]').innerText(), previous);
      await lab.getByRole('button', { name: 'Reset explorer', exact: true }).click();
      assert.equal(await lab.locator('[data-lp-error]').isVisible(), false);
      assert.equal(await input('a').inputValue(), '3'); assert.equal(await input('b').inputValue(), '2');
      assert.equal(await input('x').inputValue(), '3'); assert.equal(await input('y').inputValue(), '4');
      if (route.includes('/learn/')) {
        await page.waitForFunction(() => Boolean(window.MathJax?.startup?.promise));
        await page.evaluate(() => window.MathJax.startup.promise);
        assert.equal(await page.locator('.ol-lesson-body > h2').count(), 11);
        const quizzes = page.locator('details').filter({ has: page.locator('summary strong') });
        assert.equal(await quizzes.count(), 5);
        for (const detail of await quizzes.all()) { await detail.locator('summary').click(); assert.equal(await detail.getAttribute('open'), ''); }
        assert.ok(await page.locator('mjx-container').count() >= 20);
        assert.equal(await page.locator('mjx-merror').count(), 0);
        const download = await page.request.get(base + '/assets/code/optimization/opt006_example.py');
        assert.equal(download.status(), 200);
        assert.equal(await download.text(), fs.readFileSync('assets/code/optimization/opt006_example.py', 'utf8'));
        assert.equal(await page.locator('.ol-lesson-footer .ol-lesson-link').filter({ hasText: 'Next lesson' }).count(), 1);
      }
      assert.equal(await page.locator('meta[name=robots]').count(), 1);
      assert.equal(await page.locator('meta[name=robots]').getAttribute('content'), 'index,follow');
      for (const width of [375, 320]) {
        await page.setViewportSize({ width, height: 900 });
        assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= document.documentElement.clientWidth + 1), route + '/' + width);
        for (const scroller of await lab.locator('.ol-lp-scroll').all()) assert.equal(await scroller.getAttribute('tabindex'), '0');
      }
      await page.emulateMedia({ reducedMotion: 'reduce' });
      assert.equal(await page.locator('.research-header-flow').evaluate(el => getComputedStyle(el).animationName), 'none');
      results.push({ route, passed: true }); await page.close();
    }
    const context = await browser.newContext({ javaScriptEnabled: false }), page = await context.newPage();
    await page.goto(base + '/optimization/labs/linear-programming/');
    assert.equal(await page.locator('[data-lp-preset]').isDisabled(), true);
    assert.equal(await page.locator('[data-lp-vertices] tr').count(), 4);
    assert.match(await page.locator('noscript').innerText(), /unique optimizer is \(2,6\), value 18/);
    await context.close(); assert.deepEqual(errors, []);
    console.log('PASS: OPT-006/LAB-C; unique/edge/zero optima, empty/line/point sets, independent rule checks, objective lines, keyboard, reset/error recovery, math, mobile, static fallback and source-identical Python');
  } finally {
    fs.writeFileSync('/tmp/optimization-opt006-browser.json', JSON.stringify({ results, errors }, null, 2));
    await browser.close();
  }
})().catch(error => { console.error(error); process.exitCode = 1; });
