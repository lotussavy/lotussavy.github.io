(function (root, factory) {
  'use strict';
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.OptimizationEnumeration = factory();
}(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';
  function freeze(value) {
    if (value && typeof value === 'object') { Object.values(value).forEach(freeze); Object.freeze(value); }
    return value;
  }
  var ITEMS = freeze([
    { id: 'A', weight: 2, value: 3 }, { id: 'B', weight: 3, value: 4 },
    { id: 'C', weight: 4, value: 5 }, { id: 'D', weight: 5, value: 8 },
    { id: 'E', weight: 6, value: 9 }, { id: 'F', weight: 7, value: 10 },
    { id: 'G', weight: 8, value: 11 }, { id: 'H', weight: 9, value: 12 }
  ]);
  var DEFAULTS = freeze({ n: 4, capacity: 7, required: false, order: 'ascending' });
  function integer(x, lo, hi, label) {
    if (!Number.isInteger(x) || x < lo || x > hi) throw new RangeError(label + ' is outside its supported integer range.');
  }
  function settings(changes) {
    if (!changes || typeof changes !== 'object' || Array.isArray(changes)) throw new TypeError('Supply settings.');
    Object.keys(changes).forEach(function (k) { if (!Object.hasOwn(DEFAULTS, k)) throw new TypeError('Unknown setting.'); });
    var s = Object.assign({}, DEFAULTS, changes);
    integer(s.n, 1, 8, 'Project count'); integer(s.capacity, 0, 44, 'Capacity');
    if (typeof s.required !== 'boolean' || !['ascending', 'descending'].includes(s.order)) throw new TypeError('Unsupported rule or order.');
    return freeze(s);
  }
  function counts(n, m) {
    integer(n, 0, 60, 'Counting size'); integer(m, 2, 10, 'Choices per variable');
    var factorial = 1n;
    for (var i = 2; i <= n; i++) factorial *= BigInt(i);
    return freeze({ n: n, m: m, binary: 2n ** BigInt(n), assignments: BigInt(m) ** BigInt(n),
      permutations: factorial, nextMultipliers: { binary: 2n, assignments: BigInt(m), permutations: BigInt(n + 1) } });
  }
  function candidate(rank, changes) {
    var s = settings(changes), total = 2 ** s.n;
    integer(rank, 0, total - 1, 'Rank');
    var bits = rank.toString(2).padStart(s.n, '0'), weight = 0, value = 0, projects = [];
    // Deliberately recompute all n coordinates: no pruning or early exit.
    for (var i = 0; i < s.n; i++) if (bits[i] === '1') {
      weight += ITEMS[i].weight; value += ITEMS[i].value; projects.push(ITEMS[i].id);
    }
    var capacityPass = weight <= s.capacity, selectionPass = !s.required || projects.length > 0;
    return freeze({ rank: rank, bits: bits, projects: projects, weight: weight, value: value,
      capacityPass: capacityPass, selectionPass: selectionPass, feasible: capacityPass && selectionPass });
  }
  function search(changes, checked) {
    var s = settings(changes), total = 2 ** s.n;
    integer(checked, 0, total, 'Checked count');
    var rows = [], feasible = 0, value = null, ties = [];
    for (var step = 0; step < checked; step++) {
      var rank = s.order === 'ascending' ? step : total - 1 - step;
      var c = candidate(rank, s), improvement = false;
      if (c.feasible) {
        feasible++;
        if (value === null || c.value > value) { value = c.value; ties = [c.bits]; improvement = true; }
        else if (c.value === value) ties.push(c.bits);
      }
      rows.push(Object.assign({}, c, { step: step + 1, best: value, improvement: improvement }));
    }
    var complete = checked === total;
    return freeze({ settings: s, total: total, checked: checked, remaining: total - checked,
      feasible: feasible, rejected: checked - feasible, value: value, ties: ties, rows: rows, complete: complete,
      status: complete ? (value === null ? 'Infeasible' : 'Optimal') : checked === 0 ? 'Not started' : 'Incomplete',
      certificate: complete ? (value === null ? 'Every assignment checked; none satisfies all rules.' : 'Every assignment checked; no feasible assignment has a larger benefit.') : 'No global certificate: unchecked assignments remain.' });
  }
  return freeze({ ITEMS: ITEMS, DEFAULTS: DEFAULTS, settings: settings, counts: counts, candidate: candidate, search: search });
}));
