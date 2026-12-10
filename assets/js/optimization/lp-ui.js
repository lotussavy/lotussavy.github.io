(function () {
  'use strict';
  var model = window.OptimizationLP;
  if (!model) return;
  document.querySelectorAll('[data-lp]').forEach(function (root) {
    var get = function (name) { return root.querySelector('[data-lp-' + name + ']'); };
    var inputs = {}, toggles = {}, controls = get('controls'), preset = get('preset');
    root.querySelectorAll('[data-lp-input]').forEach(function (el) { inputs[el.dataset.lpInput] = el; });
    root.querySelectorAll('[data-lp-toggle]').forEach(function (el) { toggles[el.dataset.lpToggle] = el; });
    function number(n) { return String(Number(n.toFixed(6))); }
    function point(p) { return '(' + p.map(number).join(', ') + ')'; }
    function say(name, value) { get(name).textContent = value; }
    function read() {
      var s = {};
      Object.keys(inputs).forEach(function (key) { s[key] = Number(inputs[key].value); });
      Object.keys(toggles).forEach(function (key) { s[key] = toggles[key].checked; });
      if (!Number.isFinite(s.x) || !Number.isFinite(s.y)) throw new Error('Invalid candidate.');
      model.validate(s);
      return s;
    }
    function svg(tag, attrs) {
      var el = document.createElementNS('http://www.w3.org/2000/svg', tag);
      Object.keys(attrs).forEach(function (key) { el.setAttribute(key, attrs[key]); });
      return el;
    }
    function xy(p) { return [68 + 43.2 * p[0], 456 - 43.2 * p[1]]; }
    function drawLine(group, points, color, dash, width) {
      if (points.length < 2) return;
      var p = xy(points[0]), q = xy(points[points.length - 1]);
      group.appendChild(svg('line', { x1: p[0], y1: p[1], x2: q[0], y2: q[1], stroke: color,
        'stroke-width': width || 2.5, 'stroke-dasharray': dash || 'none' }));
    }
    function drawShape(group, result) {
      var region = result.region, vertices = region.vertices;
      if (region.dimension === 2) group.appendChild(svg('polygon', {
        points: vertices.map(function (p) { return xy(p).join(','); }).join(' '),
        fill: '#dff3e9', stroke: '#165e47', 'stroke-width': 3 }));
      else if (region.dimension === 1) drawLine(group, vertices, '#165e47', '', 7);
      else if (region.dimension === 0) {
        var p = xy(vertices[0]); group.appendChild(svg('circle', { cx: p[0], cy: p[1], r: 8, fill: '#165e47' }));
      }
    }
    function row(table, cells) {
      var tr = document.createElement('tr');
      cells.forEach(function (value, i) {
        var el = document.createElement(i === 0 ? 'th' : 'td');
        if (i === 0) el.scope = 'row';
        el.textContent = value; tr.appendChild(el);
      });
      table.appendChild(tr);
    }
    function render() {
      try {
        var s = read(), result = model.analyze(s), selected = model.evaluatePoint(s.x, s.y, s);
        get('error').hidden = true;
        Object.keys(inputs).forEach(function (key) { root.querySelector('[data-lp-output="' + key + '"]').textContent = number(s[key]); });
        ['time', 'staff', 'minimum'].forEach(function (key) { inputs[key].disabled = !s[key + 'On']; });
        var formula = s.a + 'x + ' + s.b + 'y', location = point([s.x, s.y]);
        say('formula', formula);
        say('selected', location + ': ' + (selected.feasible ? selected.optimal ? 'optimal' : 'feasible' : 'infeasible') + '; ' + number(selected.score) + ' points' + (selected.feasible ? '' : ' (excluded)'));
        say('value', result.value === null ? 'No feasible value' : number(result.value) + ' points');
        say('solution', result.status);
        get('select').disabled = result.value === null;
        var winners = result.optimalVertices.map(point).join(' and ');
        var optimalSet = result.value === null ? 'None: the feasible set is empty.' : result.optimalDimension === 0 ? winners + ' hours.' : result.optimalDimension === 1 ? 'Every point on the segment between ' + winners + ' hours, including its endpoints.' : 'Every feasible point, including edges and interior (constant zero objective).';
        say('set', 'All optimal decisions: ' + optimalSet);
        say('region', 'Feasible set: ' + result.region.status.toLowerCase() + '. ' + (result.region.dimension === 2 ? 'The polygon includes its edges and interior.' : result.region.dimension === 1 ? 'A line segment is feasible even though its area is zero.' : result.region.dimension === 0 ? 'One feasible decision remains.' : 'There is no point satisfying every rule.'));
        var table = get('vertices'); table.replaceChildren();
        result.region.vertices.forEach(function (p, i) { row(table, [point(p), number(result.values[i]), Math.abs(result.values[i] - result.value) <= model.EPS ? 'Yes' : 'No']); });
        if (!result.region.vertices.length) row(table, ['No feasible vertices', '—', 'No optimizer']);
        var checks = get('checks'); checks.replaceChildren();
        selected.checks.forEach(function (c) {
          var unit = c.id === 'staff' ? ' staff-hours' : ' hours';
          var substitution = !c.enabled ? 'Excluded' : c.id === 'domain' ? '0 ≤ x, y ≤ 10' : number(c.lhs) + ' ' + c.sense + ' ' + number(c.rhs) + unit;
          var status = !c.enabled ? 'Off; no check applied' : !c.feasible ? 'Fail' + (c.id === 'domain' ? '; outside bounds' : '; violation ' + number(-c.slack) + unit) : c.id === 'domain' ? 'Pass; ' + (c.tight ? 'on a bound' : 'inside bounds') : c.tight ? 'Pass; tight (slack 0)' : 'Pass; slack ' + number(c.slack) + unit;
          row(checks, [c.label, substitution, status]);
        });
        ['shape', 'lines', 'levels', 'optimal', 'marker'].forEach(function (name) { get(name).replaceChildren(); });
        drawShape(get('shape'), result);
        var colors = { time: '#0c667a', staff: '#66479a', minimum: '#8c5017' }, dashes = { time: '', staff: '8 5', minimum: '2 5' };
        result.region.rules.forEach(function (r) { if (r.enabled) drawLine(get('lines'), r.boundary, colors[r.id], dashes[r.id]); });
        var constant = s.a === 0 && s.b === 0;
        if (!constant) {
          drawLine(get('levels'), model.levelLine(s.a, s.b, selected.score), '#9a4217', '3 5');
          if (result.value !== null) drawLine(get('levels'), model.levelLine(s.a, s.b, result.value), '#142f45', '12 4 2 4', 3);
        }
        if (result.optimalDimension === 1) drawLine(get('optimal'), result.optimalVertices, '#142f45', '', 6);
        result.optimalVertices.forEach(function (p) {
          var c = xy(p), x = c[0], y = c[1];
          get('optimal').appendChild(svg('path', { d: 'M' + x + ' ' + (y - 8) + 'L' + (x + 8) + ' ' + y + 'L' + x + ' ' + (y + 8) + 'L' + (x - 8) + ' ' + y + 'Z', fill: '#142f45', stroke: '#fff', 'stroke-width': 2 }));
        });
        var p = xy([s.x, s.y]);
        get('marker').appendChild(svg('circle', { cx: p[0], cy: p[1], r: 7, fill: '#e89b3d', stroke: '#392b17', 'stroke-width': 2 }));
        var label = svg('text', { x: Math.min(p[0] + 12, 420), y: Math.max(p[1] - 13, 43) });
        label.textContent = (selected.feasible ? '✓ ' : '× ') + location; get('marker').appendChild(label);
        say('level-note', constant ? 'The objective is zero everywhere. There is no distinguished objective line or direction of improvement.' : 'Objective level ' + formula + ' = ' + number(selected.score) + ' passes through your point' + (selected.feasible ? '' : ', but an infeasible point cannot compete') + '. ' + (result.value === null ? 'An empty feasible set has no supporting optimum line.' : 'The maximum feasible level is ' + number(result.value) + '; both lines have the same direction.'));
        say('interpretation', !selected.feasible ? 'Your point fails at least one rule; its arithmetic score is excluded from the optimization.' : selected.optimal ? (result.optimalDimension > 0 ? 'Your point is optimal. Other points tie: read the entire optimal set above, not just the listed vertices.' : 'Your point attains the certified maximum. The unique optimizer satisfies all rules.') : 'Your point is feasible, but its score ' + number(selected.score) + ' is below the maximum ' + number(result.value) + '. A tight constraint alone does not prove optimality.');
        var summary = get('selected').textContent + '. ' + result.status + '. Maximum: ' + get('value').textContent + '. ' + get('set').textContent;
        say('status', summary);
        root.querySelector('#ol-lp-chart-desc').textContent = summary + ' Vertex scores and every rule check appear in the following tables.';
        return result;
      } catch (error) { get('error').hidden = false; return null; }
    }
    function apply(name) {
      var variants = { default: {}, favor: { a: 1, b: 3, x: 0, y: 8 }, edge: { a: 2, b: 1 }, zero: { a: 0, b: 0, x: 1, y: 1 }, empty: { minimumOn: true, minimum: 9 }, line: { minimumOn: true, minimum: 8, x: 1, y: 7 }, point: { time: 0, minimumOn: true, minimum: 0, x: 0, y: 0 } };
      if (!Object.prototype.hasOwnProperty.call(variants, name)) { get('error').hidden = false; return; }
      var s = Object.assign({}, model.DEFAULTS, { x: 3, y: 4 }, variants[name]);
      Object.keys(inputs).forEach(function (key) { inputs[key].value = s[key]; });
      Object.keys(toggles).forEach(function (key) { toggles[key].checked = s[key]; });
      preset.value = name; render();
    }
    Object.keys(inputs).forEach(function (key) { inputs[key].addEventListener('input', function () { preset.value = 'custom'; render(); }); });
    Object.keys(toggles).forEach(function (key) { toggles[key].addEventListener('change', function () { preset.value = 'custom'; render(); }); });
    preset.addEventListener('change', function () { apply(preset.value); });
    get('reset').addEventListener('click', function () { apply('default'); });
    get('select').addEventListener('click', function () {
      var result = render();
      if (!result || !result.optimalVertices.length) return;
      var p = result.optimalVertices[0]; inputs.x.value = p[0]; inputs.y.value = p[1]; render();
    });
    controls.disabled = false; render();
  });
}());
