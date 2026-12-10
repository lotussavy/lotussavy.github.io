'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const m = require('../../assets/js/optimization/lp-model.js');
const base = m.DEFAULTS;
const key = p => p.map(v => Number(v.toFixed(7))).join(',');
const sorted = points => points.map(key).sort();

// Independent intersection enumeration: no polygon clipping or model calls.
function oracle(s) {
  const rows = [[-1, 0, 0], [0, -1, 0], [1, 0, 10], [0, 1, 10]];
  if (s.timeOn) rows.push([1, 1, s.time]);
  if (s.staffOn) rows.push([2, 1, s.staff]);
  if (s.minimumOn) rows.push([-1, -1, -s.minimum]);
  const points = new Map();
  for (let i = 0; i < rows.length; i++) for (let j = i + 1; j < rows.length; j++) {
    const [a, b, c] = rows[i], [d, e, f] = rows[j], det = a * e - b * d;
    if (!det) continue;
    const p = [(c * e - b * f) / det, (a * f - c * d) / det].map(v => v === 0 ? 0 : v);
    if (rows.every(([u, v, w]) => u * p[0] + v * p[1] <= w)) points.set(key(p), p);
  }
  return [...points.values()];
}

test('default optimum has an exact bound certificate; tight selected point is suboptimal', () => {
  const r = m.analyze(base);
  assert.deepEqual(sorted(r.region.vertices), sorted([[0, 0], [5, 0], [2, 6], [0, 8]]));
  assert.deepEqual(r.optimalVertices, [[2, 6]]); assert.equal(r.value, 18);
  assert.equal(3 * 2 + 2 * 6, (2 + 6) + (2 * 2 + 6));
  const p = m.evaluatePoint(3, 4, base);
  assert.equal(p.feasible, true); assert.equal(p.score, 17); assert.equal(p.optimal, false);
  assert.equal(p.checks.find(c => c.id === 'staff').tight, true);
});

test('all 49 objective directions agree with the four independently specified default corners', () => {
  const corners = [[0, 0], [5, 0], [2, 6], [0, 8]];
  for (let a = 0; a <= 6; a++) for (let b = 0; b <= 6; b++) {
    const values = corners.map(([x, y]) => a * x + b * y), value = Math.max(...values);
    const actual = m.analyze({ ...base, a, b });
    assert.equal(actual.value, value);
    assert.deepEqual(sorted(actual.optimalVertices), sorted(corners.filter((p, i) => values[i] === value)));
    assert.deepEqual(sorted(actual.region.vertices), sorted(corners));
  }
});

test('40,656 LP settings agree with independent boundary intersections and objective comparisons', () => {
  let count = 0;
  for (let flags = 0; flags < 8; flags++) for (let time = 0; time <= 20; time += 2)
    for (let staff = 0; staff <= 30; staff += 3) for (let minimum = 0; minimum <= 20; minimum += 4) {
      const s = { time, staff, minimum, timeOn: Boolean(flags & 1), staffOn: Boolean(flags & 2), minimumOn: Boolean(flags & 4) };
      const corners = oracle(s);
      for (const [a, b] of [[3, 2], [2, 1], [1, 1], [0, 0], [6, 0], [0, 6], [6, 6]]) {
        const values = corners.map(([x, y]) => a * x + b * y);
        const best = values.length ? Math.max(...values) : null;
        const actual = m.analyze({ ...s, a, b });
        assert.equal(actual.value, best, JSON.stringify({ ...s, a, b }));
        assert.deepEqual(sorted(actual.region.vertices), sorted(corners));
        assert.deepEqual(sorted(actual.optimalVertices), sorted(corners.filter((p, i) => values[i] === best)));
        count++;
      }
    }
  assert.equal(count, 40656);
});

test('the full optimal face includes nonvertex points; constant, empty, line and singleton cases stay distinct', () => {
  const edge = { ...base, a: 2, b: 1 };
  assert.equal(m.analyze(edge).optimalDimension, 1);
  assert.deepEqual(sorted(m.analyze(edge).optimalVertices), sorted([[2, 6], [5, 0]]));
  assert.equal(m.evaluatePoint(3, 4, edge).optimal, true);
  assert.equal(m.analyze({ ...base, a: 0, b: 0 }).optimalDimension, 2);
  assert.equal(m.evaluatePoint(1, 1, { ...base, a: 0, b: 0 }).optimal, true);
  assert.equal(m.analyze({ ...base, minimumOn: true, minimum: 9 }).value, null);
  assert.equal(m.analyze({ ...base, minimumOn: true, minimum: 9 }).optimalDimension, -1);
  assert.equal(m.analyze({ ...base, minimumOn: true, minimum: 8 }).region.dimension, 1);
  assert.equal(m.analyze({ ...base, time: 0 }).optimalDimension, 0);
  assert.deepEqual(m.analyze({ ...base, time: 0 }).optimalVertices, [[0, 0]]);
  assert.equal(m.analyze({ ...base, time: 0, a: 0, b: 0 }).optimalDimension, 0);
});

test('level lines support horizontal, vertical, zero and box-corner cases without division by zero', () => {
  assert.deepEqual(sorted(m.levelLine(0, 2, 6)), sorted([[0, 3], [10, 3]]));
  assert.deepEqual(sorted(m.levelLine(3, 0, 6)), sorted([[2, 0], [2, 10]]));
  assert.deepEqual(m.levelLine(0, 0, 0), []);
  assert.deepEqual(m.levelLine(1, 1, 0), [[0, 0]]);
  assert.deepEqual(m.levelLine(1, 1, 21), []);
  for (const p of m.levelLine(3, 2, 18)) assert.equal(3 * p[0] + 2 * p[1], 18);
  assert.throws(() => m.levelLine(NaN, 1, 0));
});

test('infeasible high scores cannot win; continuous candidates and disabled constraints are respected', () => {
  const bad = m.evaluatePoint(10, 10, base);
  assert.equal(bad.score, 50); assert.equal(bad.feasible, false); assert.equal(bad.optimal, false);
  assert.equal(m.evaluatePoint(0.1, 0.2, base).feasible, true);
  const relaxed = { ...base, timeOn: false, staffOn: false };
  assert.equal(m.analyze(relaxed).value, 50); assert.equal(m.evaluatePoint(10, 10, relaxed).optimal, true);
  assert.equal(m.evaluatePoint(11, 10, relaxed).feasible, false);
});

test('invalid settings, types and candidate coordinates fail explicitly', () => {
  for (const bad of [{ a: -1 }, { a: 7 }, { a: 0.5 }, { b: '2' }, { b: NaN }, { time: 21 }, { staffOn: 0 }]) assert.throws(() => m.analyze({ ...base, ...bad }));
  assert.throws(() => m.analyze(null));
  for (const value of [NaN, Infinity, '1', undefined]) assert.throws(() => m.evaluatePoint(value, 0, base));
});

test('nested outputs are immutable, deterministic and do not change caller settings', () => {
  const input = { ...base }, a = m.analyze(input), b = m.analyze(input);
  assert.deepEqual(a, b); assert.deepEqual(input, base);
  assert.throws(() => { a.optimalVertices[0][0] = 9; }, TypeError);
  assert.throws(() => { a.values.push(99); }, TypeError);
  assert.throws(() => { a.settings.a = 9; }, TypeError);
  assert.throws(() => { m.evaluatePoint(1, 1, input).checks[0].tight = true; }, TypeError);
});
