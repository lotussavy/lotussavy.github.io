(function () {
  'use strict';
  var model = window.OptimizationIntegrality;
  if (!model) return;
  document.querySelectorAll('[data-im]').forEach(function (root) {
    var get = function (name) { return root.querySelector('[data-im-' + name + ']'); };
    var inputs = {}, kind = get('kind'), preset = get('preset');
    root.querySelectorAll('[data-im-input]').forEach(function (el) { inputs[el.dataset.imInput] = el; });
    var n = function (v) { return String(Number(v.toFixed(6))); };
    var points = function (v) { return n(v) + (v === 1 ? ' point' : ' points'); };
    var p = function (point) { return '(' + point.map(n).join(', ') + ')'; };
    var labels = { lp: 'LP: x,y real', mixed: 'Mixed: x integer, y real', integer: 'Integer: x,y integer' };
    function say(key, value) { get(key).textContent = value; }
    function read() {
      var s = { minimumOn: get('minimum-on').checked };
      Object.keys(inputs).forEach(function (key) { s[key] = Number(inputs[key].value); });
      if (!model.KINDS.includes(kind.value)) throw new Error('Invalid domain.');
      model.validate(s); return s;
    }
    function interval(q) { return 'x=' + n(q[0]) + ', ' + (q[1] === q[2] ? 'y=' + n(q[1]) : 'y∈[' + n(q[1]) + ', ' + n(q[2]) + ']'); }
    function description(result, key) {
      var r = result.models[key];
      if (r.value === null) return 'None: infeasible';
      if (key === 'integer') return r.optimalPoints.map(p).join('; ');
      if (key === 'mixed') return r.optimalSlices.map(interval).join('; ');
      if (r.optimalDimension === 2) return 'Every point in the LP region';
      if (r.optimalDimension === 1) return 'Entire segment between ' + r.optimalVertices.map(p).join(' and ');
      return r.optimalVertices.map(p).join('; ');
    }
    function row(table, cells) {
      var tr = document.createElement('tr');
      cells.forEach(function (value, i) { var el = document.createElement(i === 0 ? 'th' : 'td'); if (!i) el.scope = 'row'; el.textContent = value; tr.appendChild(el); });
      table.appendChild(tr);
    }
    function svg(tag, attrs) {
      var el = document.createElementNS('http://www.w3.org/2000/svg', tag);
      Object.keys(attrs).forEach(function (key) { el.setAttribute(key, attrs[key]); }); return el;
    }
    function xy(q) { return [68 + 86.4 * q[0], 456 - 86.4 * q[1]]; }
    function dot(group, q, color, radius) { var c = xy(q); group.appendChild(svg('circle', { cx: c[0], cy: c[1], r: radius || 4, fill: color })); }
    function line(group, a, b, color, width) { var u = xy(a), v = xy(b); group.appendChild(svg('line', { x1: u[0], y1: u[1], x2: v[0], y2: v[1], stroke: color, 'stroke-width': width || 3 })); }
    function diamond(q) { var c = xy(q), x = c[0], y = c[1]; get('optimal').appendChild(svg('path', { d: 'M' + x + ' ' + (y - 8) + 'L' + (x + 8) + ' ' + y + 'L' + x + ' ' + (y + 8) + 'L' + (x - 8) + ' ' + y + 'Z', fill: '#142f45', stroke: '#fff', 'stroke-width': 1.5 })); }
    function render() {
      try {
        var s = read(), result = model.analyze(s), key = kind.value, best = result.models[key];
        var selected = model.evaluatePoint(s.x, s.y, key, s);
        get('error').hidden = true;
        Object.keys(inputs).forEach(function (key) { root.querySelector('[data-im-output="' + key + '"]').textContent = n(s[key]); });
        inputs.minimum.disabled = !s.minimumOn;
        say('formula', s.a + 'x + ' + s.b + 'y');
        say('selected', p([s.x, s.y]) + ': ' + (selected.feasible ? selected.optimal ? 'optimal' : 'feasible' : 'infeasible') + '; ' + points(selected.score) + (selected.feasible ? '' : ' (excluded)'));
        say('best', best.value === null ? 'No feasible value' : points(best.value));
        say('gap', best.gap === null ? 'Undefined: infeasible' : points(best.gap));
        say('all', 'All optimal decisions: ' + description(result, key) + '.');
        say('explanation', best.value === null ? 'This domain has no feasible decision. A feasible LP relaxation does not establish integer feasibility.' : !selected.feasible ? 'Your candidate fails at least one rule. Its arithmetic score cannot compete; check integrality and resources separately.' : selected.optimal ? 'Your decision attains this model’s certified optimum. The LP comparison is an upper bound for this maximization; the displayed gap compares known optimal values, not solver termination.' : 'Your candidate is feasible but loses ' + points(best.value - selected.score) + ' to the optimum. Rounding that preserves feasibility need not preserve optimality.');
        get('select').disabled = best.value === null;
        get('round').disabled = get('floor').disabled = result.models.lp.value === null;
        var table = get('comparison'); table.replaceChildren();
        model.KINDS.forEach(function (key) { var r = result.models[key]; row(table, [labels[key], description(result, key), r.value === null ? 'Infeasible' : n(r.value), r.gap === null ? 'Undefined' : n(r.gap)]); });
        var checks = get('checks'); checks.replaceChildren();
        [['Integrality', labels[key], selected.checks.domain], ['Bounds', '0 ≤ x,y ≤ 5', selected.checks.bounds],
          ['Time', n(s.x + s.y) + ' ≤ ' + n(s.time) + ' hours', selected.checks.time],
          ['Staffing', n(2 * s.x + s.y) + ' ≤ ' + n(s.staff) + ' staff-hours', selected.checks.staff],
          ['Minimum', s.minimumOn ? n(s.x + s.y) + ' ≥ ' + n(s.minimum) + ' hours' : 'Excluded', selected.checks.minimum]
        ].forEach(function (r) { row(checks, [r[0], r[1], r[0] === 'Minimum' && !s.minimumOn ? 'Off' : r[2] ? 'Pass' : 'Fail']); });
        ['region', 'shape', 'optimal', 'marker'].forEach(function (name) { get(name).replaceChildren(); });
        var vertices = result.vertices;
        if (result.dimension === 2) get('region').appendChild(svg('polygon', { points: vertices.map(function (q) { return xy(q).join(','); }).join(' '), fill: key === 'lp' ? '#dff3e9' : '#eef4f7', stroke: key === 'lp' ? '#165e47' : '#667b89', 'stroke-width': 2.5 }));
        else if (result.dimension === 1) line(get('region'), vertices[0], vertices[1], '#667b89', 4);
        else if (result.dimension === 0) dot(get('region'), vertices[0], '#667b89', 6);
        if (key === 'mixed') result.slices.forEach(function (q) { line(get('shape'), [q[0], q[1]], [q[0], q[2]], '#66479a', 4); dot(get('shape'), [q[0], q[1]], '#66479a'); dot(get('shape'), [q[0], q[2]], '#66479a'); });
        if (key === 'integer') result.integerPoints.forEach(function (q) { dot(get('shape'), q, '#0c667a', 4); });
        if (key === 'lp') {
          if (best.optimalDimension === 1) line(get('optimal'), best.optimalVertices[0], best.optimalVertices[1], '#142f45', 6);
          best.optimalVertices.forEach(diamond);
        } else if (key === 'mixed') best.optimalSlices.forEach(function (q) { if (q[1] !== q[2]) line(get('optimal'), [q[0], q[1]], [q[0], q[2]], '#142f45', 6); diamond([q[0], q[1]]); if (q[1] !== q[2]) diamond([q[0], q[2]]); });
        else best.optimalPoints.forEach(diamond);
        var c = xy([s.x, s.y]); get('marker').appendChild(svg('circle', { cx: c[0], cy: c[1], r: 6, fill: '#e89b3d', stroke: '#392b17', 'stroke-width': 2 }));
        var mark = svg('text', { x: Math.min(c[0] + 10, 420), y: Math.max(c[1] - 12, 43) }); mark.textContent = (selected.feasible ? '✓ ' : '× ') + p([s.x, s.y]); get('marker').appendChild(mark);
        say('shape-note', 'Current feasible set: ' + (key === 'lp' ? result.dimension === -1 ? 'empty LP region.' : 'all points of the LP region, including boundaries.' : key === 'mixed' ? result.slices.length + ' vertical intervals at integer x. Points between those x values are excluded.' : result.integerPoints.length + ' listed integer points; the pale polygon is only a relaxation.'));
        say('slices', 'Mixed feasible intervals: ' + (result.slices.length ? result.slices.map(interval).join('; ') : 'none') + '. Each interval is included in full; different integer-x intervals are not joined.');
        say('points', 'Integer feasible points: ' + (result.integerPoints.length ? result.integerPoints.map(p).join('; ') : 'none') + '.');
        var summary = labels[key] + '. ' + get('selected').textContent + '. Optimum: ' + get('best').textContent + '. ' + get('all').textContent;
        say('status', summary); root.querySelector('#ol-im-chart-desc').textContent = summary + ' Equivalent feasible sets and rule checks follow in text.';
        return result;
      } catch (error) { get('error').hidden = false; return null; }
    }
    function apply(name) {
      var variants = { default: {}, exact: { time: 5, staff: 7, x: 2, y: 3 }, thin: { time: 0.5, minimum: 0.5, minimumOn: true, x: 0, y: 0.5 }, empty: { time: 0, minimum: 0.5, minimumOn: true, x: 0, y: 0 }, tie: { a: 0, b: 0, time: 2, staff: 4, x: 1, y: 0.5 }, zero: { a: 0, b: 0 } };
      if (!Object.prototype.hasOwnProperty.call(variants, name)) { get('error').hidden = false; return; }
      var s = Object.assign({}, model.DEFAULTS, { x: 1.5, y: 4 }, variants[name]);
      Object.keys(inputs).forEach(function (key) { inputs[key].value = s[key]; }); get('minimum-on').checked = s.minimumOn; preset.value = name; render();
    }
    Object.keys(inputs).forEach(function (key) { inputs[key].addEventListener('input', function () { preset.value = 'custom'; render(); }); });
    get('minimum-on').addEventListener('change', function () { preset.value = 'custom'; render(); });
    kind.addEventListener('change', render); preset.addEventListener('change', function () { apply(preset.value); });
    get('reset').addEventListener('click', function () { kind.value = 'lp'; apply('default'); });
    get('select').addEventListener('click', function () {
      var result = render(); if (!result) return;
      var r = result.models[kind.value], q;
      if (r.value === null) return;
      if (kind.value === 'lp') q = r.optimalVertices[0];
      else if (kind.value === 'mixed') q = [r.optimalSlices[0][0], r.optimalSlices[0][1]];
      else q = r.optimalPoints[0];
      inputs.x.value = q[0]; inputs.y.value = q[1]; render();
    });
    ['round', 'floor'].forEach(function (name) { get(name).addEventListener('click', function () {
      var result = render(); if (!result || result.models.lp.value === null) return;
      var q = result.models.lp.optimalVertices[0], fn = name === 'round' ? Math.round : Math.floor;
      inputs.x.value = kind.value === 'lp' ? q[0] : fn(q[0]); inputs.y.value = kind.value === 'integer' ? fn(q[1]) : q[1]; render();
    }); });
    get('controls').disabled = false; render();
  });
}());
