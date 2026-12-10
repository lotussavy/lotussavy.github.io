/* OPT-005. Original synthetic one-variable model; no solver dependency. */
(function (root, factory) {
  'use strict';
  var model = factory();
  if (typeof module === 'object' && module.exports) module.exports = model;
  else root.OptimizationDomains = model;
}(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';
  var DOMAINS = Object.freeze(['continuous', 'integer', 'binary']);
  var DEFAULTS = Object.freeze({ domain: 'continuous', cap: 4, candidate: 2.5 });
  function domain(kind) {
    if (DOMAINS.indexOf(kind) < 0) throw new TypeError('Choose continuous, integer or binary.');
  }
  function number(value, name) {
    if (typeof value !== 'number' || !Number.isFinite(value) || value < 0 || value > 6) {
      throw new RangeError(name + ' must be a finite number from 0 to 6.');
    }
  }
  function score(x) { number(x, 'Candidate'); return 10 * x - 2 * x * x; }
  function member(kind, x) {
    domain(kind); number(x, 'Candidate');
    return kind === 'continuous' || (kind === 'integer' ? Number.isInteger(x) : x === 0 || x === 1);
  }
  function evaluate(kind, cap, x) {
    domain(kind); number(cap, 'Time limit'); number(x, 'Candidate');
    var domainOK = member(kind, x), limitOK = x <= cap;
    return Object.freeze({ domain: kind, cap: cap, x: x, score: score(x),
      domainOK: domainOK, limitOK: limitOK, feasible: domainOK && limitOK });
  }
  function solve(kind, cap) {
    domain(kind); number(cap, 'Time limit');
    var points = null, optimizers, value, method;
    if (kind === 'continuous') {
      var best = Math.min(2.5, cap);
      optimizers = [best]; value = score(best);
      if (cap === 0) points = [0];
      method = 'Analytic bound over the entire real interval';
    } else {
      points = [];
      for (var x = 0; x <= (kind === 'binary' ? 1 : 6); x++) if (x <= cap) points.push(x);
      value = -Infinity; optimizers = [];
      points.forEach(function (x) {
        var candidate = score(x);
        if (candidate > value) { value = candidate; optimizers = [x]; }
        else if (candidate === value) optimizers.push(x);
      });
      method = 'Exhaustive enumeration of all ' + points.length + ' feasible choices';
    }
    return Object.freeze({ domain: kind, cap: cap, value: value,
      optimizers: Object.freeze(optimizers), points: points === null ? null : Object.freeze(points),
      finite: points !== null, count: points === null ? null : points.length, method: method });
  }
  function compare(cap) {
    number(cap, 'Time limit');
    return Object.freeze(DOMAINS.map(function (kind) { return solve(kind, cap); }));
  }
  return Object.freeze({ version: '1.0.0', DOMAINS: DOMAINS, DEFAULTS: DEFAULTS,
    score: score, member: member, evaluate: evaluate, solve: solve, compare: compare });
}));
