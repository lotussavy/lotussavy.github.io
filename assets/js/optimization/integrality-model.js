/* OPT-007: compare domains on one original bounded linear model. */
(function (root, factory) {
  'use strict';
  if (typeof module === 'object' && module.exports) module.exports = factory(require('./lp-model.js'));
  else root.OptimizationIntegrality = factory(root.OptimizationLP);
}(typeof globalThis !== 'undefined' ? globalThis : this, function (lp) {
  'use strict';
  var EPS = 1e-9, KINDS = Object.freeze(['lp', 'mixed', 'integer']);
  var DEFAULTS = Object.freeze({ time: 5.5, staff: 7, minimum: 0.5, minimumOn: false, a: 4, b: 3 });
  function validate(s) {
    if (!s) throw new TypeError('Supply model settings.');
    [['time', 10], ['staff', 15], ['minimum', 10], ['a', 6], ['b', 6]].forEach(function (item) {
      var v = s[item[0]], step = item[0] === 'a' || item[0] === 'b' ? 1 : 2;
      if (!Number.isFinite(v) || !Number.isInteger(v * step) || v < 0 || v > item[1]) throw new RangeError('Invalid ' + item[0] + '.');
    });
    if (typeof s.minimumOn !== 'boolean') throw new TypeError('minimumOn must be boolean.');
    return Object.freeze({ time: s.time, staff: s.staff, minimum: s.minimum, minimumOn: s.minimumOn, a: s.a, b: s.b });
  }
  function freeze(points) { return Object.freeze(points.map(function (p) { return Object.freeze(p); })); }
  function score(x, y, s) { return s.a * x + s.b * y; }
  function allowed(x, y, s) {
    return x >= -EPS && y >= -EPS && x <= 5 + EPS && y <= 5 + EPS &&
      x + y <= s.time + EPS && 2 * x + y <= s.staff + EPS && (!s.minimumOn || x + y >= s.minimum - EPS);
  }
  function analyze(settings) {
    var s = validate(settings);
    // X=2x, Y=2y maps our 0–5 box and half-hour limits to verified LAB-C inputs.
    var relaxed = lp.analyze({ time: 2 * s.time, staff: 2 * s.staff, minimum: 2 * s.minimum,
      timeOn: true, staffOn: true, minimumOn: s.minimumOn, a: s.a, b: s.b });
    var vertices = freeze(relaxed.region.vertices.map(function (p) { return [p[0] / 2, p[1] / 2]; }));
    var lpBest = relaxed.value === null ? null : relaxed.value / 2;
    var slices = [], points = [];
    for (var x = 0; x <= 5; x++) {
      var lower = Math.max(0, s.minimumOn ? s.minimum - x : 0);
      var upper = Math.min(5, s.time - x, s.staff - 2 * x);
      if (lower <= upper + EPS) slices.push([x, lower, upper]);
      for (var y = 0; y <= 5; y++) if (allowed(x, y, s)) points.push([x, y]);
    }
    var mixedBest = slices.length ? Math.max.apply(null, slices.map(function (p) { return score(p[0], p[2], s); })) : null;
    var integerBest = points.length ? Math.max.apply(null, points.map(function (p) { return score(p[0], p[1], s); })) : null;
    var mixedOpt = slices.filter(function (p) { return Math.abs(score(p[0], p[2], s) - mixedBest) <= EPS; }).map(function (p) {
      return [p[0], s.b === 0 ? p[1] : p[2], p[2]];
    });
    var integerOpt = points.filter(function (p) { return Math.abs(score(p[0], p[1], s) - integerBest) <= EPS; });
    var models = Object.freeze({
      lp: Object.freeze({ value: lpBest, optimalVertices: freeze(relaxed.optimalVertices.map(function (p) { return [p[0] / 2, p[1] / 2]; })), optimalDimension: relaxed.optimalDimension, gap: lpBest === null ? null : 0 }),
      mixed: Object.freeze({ value: mixedBest, optimalSlices: freeze(mixedOpt), gap: mixedBest === null ? null : lpBest - mixedBest }),
      integer: Object.freeze({ value: integerBest, optimalPoints: freeze(integerOpt), gap: integerBest === null ? null : lpBest - integerBest })
    });
    return Object.freeze({ settings: s, vertices: vertices, dimension: relaxed.region.dimension,
      slices: freeze(slices), integerPoints: freeze(points), models: models });
  }
  function evaluatePoint(x, y, kind, settings) {
    if (!KINDS.includes(kind)) throw new RangeError('Choose lp, mixed or integer.');
    if (!Number.isFinite(x) || !Number.isFinite(y)) throw new TypeError('Coordinates must be finite.');
    var s = validate(settings), inDomain = (kind === 'lp' || Math.abs(x - Math.round(x)) <= EPS) &&
      (kind !== 'integer' || Math.abs(y - Math.round(y)) <= EPS);
    var checks = Object.freeze({ domain: inDomain, bounds: x >= -EPS && y >= -EPS && x <= 5 + EPS && y <= 5 + EPS,
      time: x + y <= s.time + EPS, staff: 2 * x + y <= s.staff + EPS,
      minimum: !s.minimumOn || x + y >= s.minimum - EPS });
    var feasible = Object.keys(checks).every(function (key) { return checks[key]; });
    var value = score(x, y, s), best = analyze(s).models[kind].value;
    return Object.freeze({ x: x, y: y, checks: checks, score: value, feasible: feasible,
      optimal: feasible && best !== null && Math.abs(value - best) <= EPS });
  }
  return Object.freeze({ EPS: EPS, KINDS: KINDS, DEFAULTS: DEFAULTS, validate: validate, analyze: analyze, evaluatePoint: evaluatePoint });
}));
