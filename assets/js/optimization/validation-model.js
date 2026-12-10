/* OPT-008: verified arithmetic, explicit policy coverage, no empirical claims. */
(function (root, factory) {
  'use strict';
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.OptimizationValidation = factory();
}(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';
  var DEFAULTS = Object.freeze({ time: 3, demand: 4, minimum: 2, price: 12, cost: 7,
    demandOn: true, minimumOn: true, units: 'hours' });
  var UNITS = Object.freeze(['hours', 'minutes', 'mismatch']);
  function score(n, s) { return n === 0 || s.price === s.cost ? 0 : (s.price - s.cost) * n; }
  function validate(s) {
    if (!s) throw new TypeError('Supply settings.');
    [['time', 6, 2], ['demand', 12, 1], ['minimum', 12, 1], ['price', 20, 1], ['cost', 20, 1]].forEach(function (r) {
      if (!Number.isFinite(s[r[0]]) || !Number.isInteger(s[r[0]] * r[2]) || s[r[0]] < 0 || s[r[0]] > r[1]) throw new RangeError('Invalid ' + r[0] + '.');
    });
    if (!UNITS.includes(s.units)) throw new RangeError('Choose hours, minutes or mismatch.');
    ['demandOn', 'minimumOn'].forEach(function (key) { if (typeof s[key] !== 'boolean') throw new TypeError(key + ' must be boolean.'); });
    return Object.freeze({ time: s.time, demand: s.demand, minimum: s.minimum, price: s.price,
      cost: s.cost, demandOn: s.demandOn, minimumOn: s.minimumOn, units: s.units });
  }
  function solve(s, declared) {
    if (!declared && s.units === 'mismatch') return Object.freeze({ valid: false, status: 'Invalid units',
      feasible: null, optimizers: Object.freeze([]), value: null });
    var feasible = [];
    for (var n = 0; n <= 12; n++) {
      var timePass = (declared || s.units === 'minutes') ? 30 * n <= 60 * s.time : 0.5 * n <= s.time;
      if (timePass && (!(declared || s.demandOn) || n <= s.demand) && (!(declared || s.minimumOn) || n >= s.minimum)) feasible.push(n);
    }
    var values = feasible.map(function (n) { return score(n, s); });
    var value = values.length ? Math.max.apply(null, values) : null;
    return Object.freeze({ valid: true, status: feasible.length ? 'Optimal' : 'Infeasible', feasible: Object.freeze(feasible),
      optimizers: Object.freeze(feasible.filter(function (n, i) { return values[i] === value; })), value: value });
  }
  function audit(n, settings) {
    if (!Number.isFinite(n)) throw new TypeError('Candidate must be a finite number.');
    var s = validate(settings);
    // Audit declared physical rules; ignore formulation switches and unit labels.
    var checks = Object.freeze({ domain: Number.isInteger(n) && n >= 0 && n <= 12,
      time: 30 * n <= 60 * s.time, demand: n <= s.demand, minimum: n >= s.minimum });
    return Object.freeze({ n: n, score: score(n, s), checks: checks,
      feasible: Object.keys(checks).every(function (key) { return checks[key]; }) });
  }
  function analyze(settings) {
    var s = validate(settings), encoded = solve(s, false), reference = solve(s, true);
    var extra = encoded.valid ? encoded.feasible.filter(function (n) { return !audit(n, s).feasible; }) : null;
    var coverage = ['demand', 'minimum'].map(function (key) {
      var explicit = s[key + 'On'], implied = encoded.valid && encoded.feasible.length > 0 &&
        encoded.feasible.every(function (n) { return key === 'demand' ? n <= s.demand : n >= s.minimum; });
      return Object.freeze({ id: key, explicit: explicit, implied: implied,
        status: explicit ? 'Explicit' : !encoded.valid ? 'Not evaluated: invalid units' :
          !encoded.feasible.length ? 'Not explicit; no feasible decision to test' :
          implied ? 'Not explicit; implied at current settings' : 'Omitted; admits policy violations' });
    });
    var conflicts = [];
    if (s.minimum > s.demand) conflicts.push('Minimum ' + s.minimum + ' exceeds demand ' + s.demand + '.');
    if (30 * s.minimum > 60 * s.time) conflicts.push('Minimum needs ' + (30 * s.minimum) + ' minutes; only ' + (60 * s.time) + ' are available.');
    var scenarios = [
      ['Current', s.time, s.demand],
      ['One more hour', Math.min(6, s.time + 1), s.demand],
      ['Two more demand kits', s.time, Math.min(12, s.demand + 2)],
      ['Two fewer hours', Math.max(0, s.time - 2), s.demand]
    ].map(function (q) {
      var r = solve(Object.assign({}, s, { time: q[1], demand: q[2] }), true);
      return Object.freeze({ label: q[0], time: q[1], demand: q[2], result: r });
    });
    return Object.freeze({ settings: s, encoded: encoded, reference: reference, extraDecisions: extra === null ? null : Object.freeze(extra),
      equivalent: encoded.valid ? extra.length === 0 && encoded.feasible.length === reference.feasible.length : null,
      optimalAudits: Object.freeze(encoded.optimizers.map(function (n) { return audit(n, s); })),
      coverage: Object.freeze(coverage), conflicts: Object.freeze(conflicts), scenarios: Object.freeze(scenarios) });
  }
  return Object.freeze({ DEFAULTS: DEFAULTS, UNITS: UNITS, validate: validate, analyze: analyze, audit: audit });
}));
