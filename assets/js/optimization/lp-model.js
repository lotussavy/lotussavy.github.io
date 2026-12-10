/* LAB-C: bounded continuous LP; reuse LAB-B geometry, add a linear objective. */
(function (root, factory) {
  'use strict';
  if (typeof module === 'object' && module.exports) module.exports = factory(require('./feasibility-model.js'));
  else root.OptimizationLP = factory(root.OptimizationFeasibility);
}(typeof globalThis !== 'undefined' ? globalThis : this, function (geometry) {
  'use strict';
  var EPS = geometry.EPS;
  var DEFAULTS = Object.freeze(Object.assign({}, geometry.DEFAULTS, { a: 3, b: 2 }));
  function validate(settings) {
    var s = geometry.validate(settings);
    ['a', 'b'].forEach(function (key) {
      if (!Number.isInteger(settings[key]) || settings[key] < 0 || settings[key] > 6) {
        throw new RangeError(key + ' must be an integer from 0 to 6.');
      }
    });
    return Object.freeze(Object.assign({}, s, { a: settings.a, b: settings.b }));
  }
  function score(x, y, s) { return s.a * x + s.b * y; }
  function analyze(settings) {
    var s = validate(settings), region = geometry.analyze(s);
    var values = Object.freeze(region.vertices.map(function (p) { return score(p[0], p[1], s); }));
    var value = values.length ? Math.max.apply(null, values) : null;
    var winners = Object.freeze(region.vertices.filter(function (p, i) { return Math.abs(values[i] - value) <= EPS; }));
    var dimension = !winners.length ? -1 : winners.length === 1 ? 0 : s.a === 0 && s.b === 0 ? region.dimension : 1;
    return Object.freeze({ settings: s, region: region, values: values, value: value,
      optimalVertices: winners, optimalDimension: dimension,
      status: value === null ? 'Infeasible: no optimizer' : dimension === 0 ? 'Unique optimal point' : dimension === 1 ? 'Entire optimal segment' : 'Entire feasible region is optimal' });
  }
  function evaluatePoint(x, y, settings) {
    var s = validate(settings), point = geometry.evaluatePoint(x, y, s), result = analyze(s);
    var value = score(x, y, s);
    return Object.freeze(Object.assign({}, point, { score: value,
      optimal: point.feasible && result.value !== null && Math.abs(value - result.value) <= EPS }));
  }
  function levelLine(a, b, value) {
    if (![a, b, value].every(Number.isFinite)) throw new TypeError('Level-line inputs must be finite numbers.');
    if (a === 0 && b === 0) return Object.freeze([]);
    var points = [];
    if (b !== 0) [0, 10].forEach(function (x) { points.push([x, (value - a * x) / b]); });
    if (a !== 0) [0, 10].forEach(function (y) { points.push([(value - b * y) / a, y]); });
    return Object.freeze(points.filter(function (p, i) {
      return p.every(function (v) { return v >= -EPS && v <= 10 + EPS; }) && !points.slice(0, i).some(function (q) {
        return Math.abs(p[0] - q[0]) <= EPS && Math.abs(p[1] - q[1]) <= EPS;
      });
    }).map(function (p) { return Object.freeze(p.map(function (v) { return Math.abs(v) < EPS ? 0 : v; })); }));
  }
  return Object.freeze({ EPS: EPS, DEFAULTS: DEFAULTS, validate: validate, analyze: analyze,
    evaluatePoint: evaluatePoint, levelLine: levelLine });
}));
