'use strict';
const assert = require('node:assert/strict');
const fs = require('node:fs');
const { chromium } = require('playwright');

(async () => {
  const browser = await chromium.launch({ headless: true });
  const base = process.env.OPTIMIZATION_SITE_URL || 'http://127.0.0.1:8765';
  const errors = [], results = [];
  async function slider(locator, value) {
    await locator.evaluate((input, value) => { input.value = String(value); input.dispatchEvent(new Event('input', { bubbles: true })); }, value);
  }
  try {
    for (const route of ['/optimization/labs/domains/', '/optimization/learn/modeling/variables-and-domains/']) {
      const page = await browser.newPage(); page.on('pageerror', e => errors.push(e.message));
      const response = await page.goto(base + route, { waitUntil: 'domcontentloaded' });
      assert.equal(response.status(), 200);
      const lab = page.locator('[data-domains]'), kind = lab.getByLabel('Decision domain', { exact: true });
      const cap = lab.locator('[data-dm-cap]'), candidate = lab.locator('[data-dm-candidate]');
      await page.waitForFunction(() => !document.querySelector('[data-dm-controls]').disabled);
      assert.equal(await kind.inputValue(), 'continuous');
      assert.equal(await lab.locator('[data-dm-selected]').innerText(), 'Feasible');
      assert.equal(await lab.locator('[data-dm-best]').innerText(), '2.5 hours; 12.5 points');
      assert.equal(await lab.locator('[data-dm-rows] tr').count(), 3);
      await kind.selectOption('integer');
      assert.equal(await candidate.inputValue(), '2.5', 'Domain changes preserve the candidate');
      assert.equal(await lab.locator('[data-dm-selected]').innerText(), 'Infeasible');
      assert.match(await lab.locator('[data-dm-domain-check]').innerText(), /^Fail:/);
      assert.match(await lab.locator('[data-dm-limit-check]').innerText(), /^Pass:/);
      assert.equal(await lab.locator('[data-dm-best]').innerText(), '2 and 3 hours; 12 points');
      await lab.getByRole('button', { name: 'Select an optimal x', exact: true }).click();
      assert.equal(await candidate.inputValue(), '2');
      await kind.selectOption('binary');
      assert.equal(await lab.locator('[data-dm-selected]').innerText(), 'Infeasible');
      await lab.getByRole('button', { name: 'Select an optimal x', exact: true }).click();
      assert.equal(await candidate.inputValue(), '1');
      assert.equal(await lab.locator('[data-dm-best]').innerText(), '1 hour; 8 points');
      await slider(cap, 0.5);
      assert.match(await lab.locator('[data-dm-domain-check]').innerText(), /^Pass:/);
      assert.match(await lab.locator('[data-dm-limit-check]').innerText(), /^Fail:/);
      assert.equal(await lab.locator('[data-dm-best]').innerText(), '0 hours; 0 points');
      await lab.getByRole('button', { name: 'Reset explorer', exact: true }).click();
      await slider(cap, 2.5); await slider(candidate, 3); await kind.selectOption('integer');
      assert.match(await lab.locator('[data-dm-limit-check]').innerText(), /^Fail:/);
      assert.equal(await lab.locator('[data-dm-best]').innerText(), '2 hours; 12 points');
      await slider(cap, 0);
      for (const domain of ['continuous', 'integer', 'binary']) {
        await kind.selectOption(domain);
        await lab.getByRole('button', { name: 'Select an optimal x', exact: true }).click();
        assert.equal(await candidate.inputValue(), '0');
        assert.equal(await lab.locator('[data-dm-selected]').innerText(), 'Feasible');
        assert.equal(await lab.locator('[data-dm-best]').innerText(), '0 hours; 0 points');
        assert.ok((await lab.locator('[data-dm-rows]').innerText()).includes('{0}'));
      }
      await lab.getByRole('button', { name: 'Reset explorer', exact: true }).click();
      await candidate.press('ArrowRight');
      assert.equal(await candidate.inputValue(), '2.75');
      assert.match(await lab.locator('[data-dm-status]').innerText(), /x = 2.75/);
      const previous = await lab.locator('[data-dm-rows]').innerText();
      await kind.evaluate(select => { select.value = ''; select.dispatchEvent(new Event('change', { bubbles: true })); });
      assert.equal(await lab.locator('[data-dm-error]').isVisible(), true);
      assert.equal(await lab.locator('[data-dm-rows]').innerText(), previous);
      await lab.getByRole('button', { name: 'Select an optimal x', exact: true }).click();
      assert.equal(await lab.locator('[data-dm-error]').isVisible(), true);
      await lab.getByRole('button', { name: 'Reset explorer', exact: true }).click();
      assert.equal(await lab.locator('[data-dm-error]').isVisible(), false);
      assert.equal(await candidate.inputValue(), '2.5');
      assert.equal(await cap.inputValue(), '4');
      if (route.includes('/learn/')) {
        await page.waitForFunction(() => Boolean(window.MathJax?.startup?.promise));
        await page.evaluate(() => window.MathJax.startup.promise);
        assert.equal(await page.locator('.ol-lesson-body > h2').count(), 11);
        const quizzes = page.locator('details').filter({ has: page.locator('summary strong') });
        assert.equal(await quizzes.count(), 5);
        for (const detail of await quizzes.all()) { await detail.locator('summary').click(); assert.equal(await detail.getAttribute('open'), ''); }
        assert.ok(await page.locator('mjx-container').count() >= 20);
        assert.equal(await page.locator('mjx-merror').count(), 0);
        const download = await page.request.get(base + '/assets/code/optimization/opt005_example.py');
        assert.equal(download.status(), 200);
        assert.equal(await download.text(), fs.readFileSync('assets/code/optimization/opt005_example.py', 'utf8'));
        assert.equal(await page.locator('.ol-lesson-footer .ol-lesson-link').filter({ hasText: 'Next lesson' }).count(), 0);
      }
      assert.equal(await page.locator('meta[name=robots]').count(), 1);
      assert.equal(await page.locator('meta[name=robots]').getAttribute('content'), 'index,follow');
      for (const width of [375, 320]) {
        await page.setViewportSize({ width, height: 900 });
        assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= document.documentElement.clientWidth + 1), route + '/' + width);
        for (const scroller of await lab.locator('.dm-scroll').all()) assert.equal(await scroller.getAttribute('tabindex'), '0');
      }
      await page.emulateMedia({ reducedMotion: 'reduce' });
      assert.equal(await page.locator('.research-header-flow').evaluate(e => getComputedStyle(e).animationName), 'none');
      results.push({ route, passed: true }); await page.close();
    }
    const context = await browser.newContext({ javaScriptEnabled: false }), page = await context.newPage();
    await page.goto(base + '/optimization/labs/domains/');
    assert.equal(await page.locator('[data-dm-domain]').isDisabled(), true);
    assert.equal(await page.locator('[data-dm-rows] tr').count(), 3);
    assert.match(await page.locator('noscript').innerText(), /integer x=2 or 3 gives 12/);
    await context.close(); assert.deepEqual(errors, []);
    console.log('PASS: OPT-005 lesson/activity; domains, independent rule checks, ties, rounding, zero/sub-hour limits, keyboard, reset/error recovery, math, mobile and static fallback');
  } finally {
    fs.writeFileSync('/tmp/optimization-opt005-browser.json', JSON.stringify({ results, errors }, null, 2));
    await browser.close();
  }
})().catch(error => { console.error(error); process.exitCode = 1; });
