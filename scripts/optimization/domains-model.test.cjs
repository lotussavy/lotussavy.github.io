'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const m = require('../../assets/js/optimization/domains-model.js');

test('default domain comparisons preserve exact optimizers, ties and units', () => {
  const rows = m.compare(4);
  assert.deepEqual(rows.map(r => [r.domain, r.optimizers, r.value]), [
    ['continuous', [2.5], 12.5], ['integer', [2, 3], 12], ['binary', [1], 8]
  ]);
  assert.equal(rows[0].count, null);
  assert.deepEqual(rows[1].points, [0, 1, 2, 3, 4]);
  assert.equal(rows[2].count, 2);
});

test('all 13 supported time limits agree with independent completing-square certificates', () => {
  for (let half = 0; half <= 12; half++) {
    const cap = half / 2, k = Math.floor(cap);
    const continuousX = cap < 2.5 ? cap : 2.5;
    const integerX = k < 3 ? [k] : [2, 3];
    const binaryX = cap < 1 ? 0 : 1;
    for (const [kind, expected] of [['continuous', [continuousX]], ['integer', integerX], ['binary', [binaryX]]]) {
      const r = m.solve(kind, cap);
      assert.deepEqual(r.optimizers, expected, kind + '/' + cap);
      const expectedValue = 12.5 - 2 * (expected[0] - 2.5) ** 2;
      assert.equal(r.value, expectedValue, kind + '/' + cap);
      assert.ok(r.optimizers.every(x => m.evaluate(kind, cap, x).feasible));
    }
  }
});

test('all 975 control/domain combinations check membership and time independently', () => {
  let checked = 0;
  for (let half = 0; half <= 12; half++) for (let quarter = 0; quarter <= 24; quarter++) {
    const cap = half / 2, x = quarter / 4;
    for (const kind of m.DOMAINS) {
      const domainOK = kind === 'continuous' || (kind === 'integer' ? quarter % 4 === 0 : quarter === 0 || quarter === 4);
      const r = m.evaluate(kind, cap, x);
      assert.equal(r.domainOK, domainOK);
      assert.equal(r.limitOK, quarter <= 2 * half);
      assert.equal(r.feasible, domainOK && quarter <= 2 * half);
      assert.equal(r.score, 12.5 - 2 * (x - 2.5) ** 2);
      checked++;
    }
  }
  assert.equal(checked, 975);
});

test('nested feasible sets imply ordered maxima, including between control steps', () => {
  for (let eighth = 0; eighth <= 48; eighth++) {
    const cap = eighth / 8, [c, i, b] = m.compare(cap);
    assert.ok(c.value >= i.value && i.value >= b.value);
    assert.ok(b.points.every(x => i.points.includes(x)));
    assert.ok(i.points.every(x => x >= 0 && x <= cap));
    const sampled = [];
    for (let q = 0; q <= 48; q++) if (q / 8 <= cap) sampled.push(q / 8);
    assert.ok(sampled.every(x => m.score(x) <= c.value));
  }
  assert.equal(m.member('continuous', 2.6), true, 'Continuous membership is not the quarter-hour grid');
  assert.equal(m.member('integer', 2.0000000001), false, 'No rounding is used to invent integrality');
});

test('rounding a continuous optimizer can violate the unchanged time limit', () => {
  const c = m.solve('continuous', 2.5), rounded = Math.round(c.optimizers[0]);
  assert.equal(rounded, 3);
  assert.equal(m.evaluate('integer', 2.5, rounded).feasible, false);
  assert.deepEqual(m.solve('integer', 2.5).optimizers, [2]);
});

test('zero limit, sub-hour binary capacity, and tied integer optima remain distinct', () => {
  for (const kind of m.DOMAINS) {
    const r = m.solve(kind, 0);
    assert.deepEqual(r.optimizers, [0]); assert.equal(r.value, 0);
    assert.equal(r.finite, true); assert.equal(r.count, 1);
  }
  assert.deepEqual(m.solve('binary', 0.5).points, [0]);
  assert.deepEqual(m.solve('continuous', 0.5).optimizers, [0.5]);
  assert.deepEqual(m.solve('integer', 2.5).optimizers, [2]);
  assert.deepEqual(m.solve('integer', 3).optimizers, [2, 3]);
});

test('nonfinite inputs, wrong types and unsupported domains are rejected', () => {
  for (const bad of [-0.1, 6.1, NaN, Infinity, -Infinity, '2', null, true, [], {}]) {
    assert.throws(() => m.solve('continuous', bad));
    assert.throws(() => m.evaluate('integer', 4, bad));
    assert.throws(() => m.score(bad));
  }
  for (const bad of ['real', '', null, {}, 0]) {
    assert.throws(() => m.solve(bad, 4)); assert.throws(() => m.member(bad, 1));
  }
});

test('models and nested result arrays are immutable and deterministic', () => {
  const before = JSON.stringify(m.DEFAULTS), rows = m.compare(4);
  assert.equal(Object.isFrozen(m.DEFAULTS), true); assert.equal(Object.isFrozen(rows), true);
  for (const r of rows) {
    assert.equal(Object.isFrozen(r), true); assert.equal(Object.isFrozen(r.optimizers), true);
    if (r.points) assert.equal(Object.isFrozen(r.points), true);
  }
  assert.throws(() => rows[1].optimizers.push(4));
  assert.deepEqual(m.compare(4), rows);
  assert.equal(JSON.stringify(m.DEFAULTS), before);
});
