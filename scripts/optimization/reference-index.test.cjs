'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const m = require('../../assets/js/optimization/search-model.js');
const terms = require('../../_data/optimization_glossary.json');
const site = path.resolve(__dirname, '../../_site');
const data = JSON.parse(fs.readFileSync(path.join(site, 'optimization/search-index.json'), 'utf8'));
const index = m.prepareEntries(data.entries);

test('generated catalog contains exactly the current glossary and every released lesson/activity', () => {
  assert.equal(data.version, 1); assert.equal(index.length, 102);
  assert.equal(index.filter(e => e.kind === 'term').length, 74);
  assert.equal(index.filter(e => e.kind === 'lesson').length, 14);
  assert.equal(index.filter(e => e.kind === 'lab').length, 14);
  for (const entry of index) {
    assert.ok(!entry.url.includes('template-preview') && !entry.url.includes('profit-preview'));
    const [route, anchor] = entry.url.split('#');
    const file = path.join(site, route, 'index.html');
    assert.ok(fs.existsSync(file), route);
    if (anchor) assert.ok(fs.readFileSync(file, 'utf8').includes('id="' + anchor + '"'), anchor);
  }
});

test('every glossary definition is consistent between HTML-source data and the generated search catalog', () => {
  for (const term of terms) {
    const entry = data.entries.find(e => e.id === 'term:' + term.id);
    assert.equal(entry.title, term.title); assert.equal(entry.summary, term.definition);
    assert.deepEqual(entry.aliases, term.aliases);
    assert.equal(m.search(index, term.title, 'term')[0].entry.id, 'term:' + term.id);
  }
});

test('published index provides expected aliases, lesson IDs and scoped results', () => {
  for (const [query, id] of [['incumbent', 'term:best-known-solution'], ['binding constraint', 'term:tight-constraint'], ['tradeoff', 'term:trade-off'], ['OPT003', 'page:OPT-003'], ['OPT-003', 'page:OPT-003']]) {
    assert.equal(m.search(index, query, 'all')[0].entry.id, id, query);
  }
  assert.equal(m.search(index, 'budget', 'lesson')[0].entry.id, 'page:OPT-002');
  assert.equal(m.search(index, 'OPT005', 'lesson')[0].entry.id, 'page:OPT-005');
  assert.equal(m.search(index, 'Domain Explorer', 'lab')[0].entry.id, 'page:OPT-005-ACTIVITY');
  assert.equal(m.search(index, 'OPT006', 'lesson')[0].entry.id, 'page:OPT-006');
  assert.equal(m.search(index, 'Linear Programming Explorer', 'lab')[0].entry.id, 'page:OPT-006-ACTIVITY');
  assert.equal(m.search(index, 'optimal edge', 'term')[0].entry.id, 'term:optimal-face');
  assert.equal(m.search(index, 'OPT007', 'lesson')[0].entry.id, 'page:OPT-007');
  assert.equal(m.search(index, 'Integrality Comparison', 'lab')[0].entry.id, 'page:OPT-007-ACTIVITY');
  assert.equal(m.search(index, 'MILP', 'term')[0].entry.id, 'term:mixed-integer-linear-program');
  assert.equal(m.search(index, 'OPT008', 'lesson')[0].entry.id, 'page:OPT-008');
  assert.equal(m.search(index, 'Model Audit Lab', 'lab')[0].entry.id, 'page:OPT-008-ACTIVITY');
  assert.equal(m.search(index, 'units check', 'term')[0].entry.id, 'term:dimensional-consistency');
  assert.equal(m.search(index, 'OPT009', 'lesson')[0].entry.id, 'page:OPT-009');
  assert.equal(m.search(index, 'Enumeration Explorer', 'lab')[0].entry.id, 'page:OPT-009-ACTIVITY');
  assert.equal(m.search(index, 'OPT010', 'lesson')[0].entry.id, 'page:OPT-010');
  assert.equal(m.search(index, 'LP Relaxation Explorer', 'lab')[0].entry.id, 'page:OPT-010-ACTIVITY');
  assert.equal(m.search(index, 'OPT011', 'lesson')[0].entry.id, 'page:OPT-011');
  assert.equal(m.search(index, 'Branch-and-Bound Tree', 'lab')[0].entry.id, 'page:OPT-011-ACTIVITY');
  assert.equal(m.search(index, 'OPT012', 'lesson')[0].entry.id, 'page:OPT-012');
  assert.equal(m.search(index, 'Branch-and-Cut Explorer', 'lab')[0].entry.id, 'page:OPT-012-ACTIVITY');
  assert.equal(m.search(index, 'OPT013', 'lesson')[0].entry.id, 'page:OPT-013');
  assert.equal(m.search(index, 'Heuristic vs Exact Explorer', 'lab')[0].entry.id, 'page:OPT-013-ACTIVITY');
  assert.equal(m.search(index, 'OPT014', 'lesson')[0].entry.id, 'page:OPT-014');
  assert.equal(m.search(index, 'Annotated Solver Log Explorer', 'lab')[0].entry.id, 'page:OPT-014-ACTIVITY');
  assert.equal(m.search(index, 'BestBd', 'term')[0].entry.id, 'term:global-objective-bound');
  assert.equal(m.search(index, 'greedy algorithm', 'term')[0].entry.id, 'term:greedy-heuristic');
  assert.equal(m.search(index, 'heuristic seed', 'term')[0].entry.id, 'term:warm-start');
  assert.equal(m.search(index, 'valid inequality', 'term')[0].entry.id, 'term:valid-inequality');
  assert.equal(m.search(index, 'fathoming', 'term')[0].entry.id, 'term:fathoming');
  assert.equal(m.search(index, 'integer-tightened bound', 'term')[0].entry.id, 'term:integer-objective-bound');
  assert.equal(m.search(index, 'big O', 'term')[0].entry.id, 'term:big-o-notation');
  assert.ok(m.search(index, 'budget', 'lab').some(hit => hit.entry.id === 'page:OPT-002-ACTIVITY'));
  assert.equal(m.search(index, 'unreleasedquizzicalterm', 'all').length, 0);
});

test('every MVP route is indexable at one canonical URL; previews stay off the sitemap', () => {
  const routes = ['/optimization/', '/optimization/start/', '/optimization/about/',
    '/optimization/concepts/', '/optimization/search/',
    ...data.entries.filter(e => e.kind !== 'term').map(e => e.url)];
  const sitemap = fs.readFileSync(path.join(site, 'sitemap.xml'), 'utf8');
  assert.equal(routes.length, 33);
  for (const route of routes) {
    const html = fs.readFileSync(path.join(site, route, 'index.html'), 'utf8');
    assert.equal((html.match(/<meta name="robots"/g) || []).length, 1, route);
    assert.match(html, /<meta name="robots" content="index,follow"/);
    assert.equal((html.match(/rel="canonical"/g) || []).length, 1, route);
    assert.ok(html.includes('href="https://lotussavy.github.io' + route + '"'), route);
    assert.ok(sitemap.includes('<loc>https://lotussavy.github.io' + route + '</loc>'), route);
    assert.equal((html.match(/<h1\b/g) || []).length, 1, route);
  }
  for (const route of ['/optimization/learn/template-preview/', '/optimization/labs/profit-preview/']) {
    assert.ok(!sitemap.includes('<loc>https://lotussavy.github.io' + route + '</loc>'));
  }
  assert.match(fs.readFileSync(path.join(site, 'optimization/learn/template-preview/index.html'), 'utf8'), /content="noindex,nofollow"/);
});
