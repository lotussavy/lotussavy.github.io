(function () {
  'use strict';
  var model = window.OptimizationDomains;
  var names = { continuous: 'Continuous', integer: 'Integer', binary: 'Binary' };
  document.querySelectorAll('[data-domains]').forEach(function (root) {
    if (!model) return;
    function get(key) { return root.querySelector('[data-dm-' + key + ']'); }
    function text(key, value) { get(key).textContent = value; }
    function fmt(x) { return String(Number(x.toFixed(6))); }
    function list(xs) { return xs.map(fmt).join(' and '); }
    function duration(x) { var value = fmt(x); return value + (value === '1' ? ' hour' : ' hours'); }
    function durations(xs) { return list(xs) + (xs.length === 1 && fmt(xs[0]) === '1' ? ' hour' : ' hours'); }
    function svg(tag, attrs) {
      var node = document.createElementNS('http://www.w3.org/2000/svg', tag);
      Object.keys(attrs).forEach(function (key) { node.setAttribute(key, attrs[key]); });
      return node;
    }
    function render() {
      var kind = get('domain').value, cap = Number(get('cap').value), x = Number(get('candidate').value);
      var selected, comparison;
      try {
        selected = model.evaluate(kind, cap, x); comparison = model.compare(cap);
      } catch (error) {
        get('error').hidden = false; text('error', error.message + ' The last valid results remain below.');
        return;
      }
      get('error').hidden = true;
      text('candidate-value', fmt(x)); text('cap-value', fmt(cap));
      text('selected', selected.feasible ? 'Feasible' : 'Infeasible');
      text('score', fmt(selected.score) + ' points (formula value)');
      text('domain-check', selected.domainOK ? 'Pass: x belongs to the ' + kind + ' domain.' : 'Fail: ' + fmt(x) + ' is not in the ' + kind + ' domain.');
      text('limit-check', (selected.limitOK ? 'Pass: ' : 'Fail: ') + fmt(x) + (selected.limitOK ? ' ≤ ' : ' > ') + duration(cap) + '.');
      var active = comparison.filter(function (r) { return r.domain === kind; })[0];
      text('best', durations(active.optimizers) + '; ' + fmt(active.value) + ' points');
      text('interpretation', kind === 'continuous'
        ? 'Any real runtime in [0, ' + fmt(cap) + '] is allowed. The quarter-hour slider is only a way to sample this interval.'
        : kind === 'integer'
          ? 'Only whole-hour runtimes up to ' + fmt(cap) + ' are allowed. A fractional candidate is excluded even if it fits the time limit.'
          : 'Binary means skip (0 hours) or run exactly one hour (1 hour). It is not a switch between zero and the full time limit.');
      get('rows').replaceChildren();
      comparison.forEach(function (r) {
        var tr = document.createElement('tr');
        if (r.domain === kind) tr.className = 'dm-active';
        var allowed = r.points === null ? 'All real x in [0, ' + fmt(cap) + '] (infinitely many)' : '{' + r.points.map(fmt).join(', ') + '}';
        [names[r.domain] + (r.domain === kind ? ' (selected)' : ''), allowed, list(r.optimizers), fmt(r.value), r.method].forEach(function (value, index) {
          var cell = document.createElement(index ? 'td' : 'th');
          if (!index) cell.scope = 'row';
          cell.textContent = value; tr.append(cell);
        });
        get('rows').append(tr);
      });
      get('marks').replaceChildren();
      comparison.forEach(function (r, index) {
        var y = 44 + index * 62, start = 108, scale = 62;
        if (r.domain === 'continuous') {
          get('marks').append(svg('line', { x1: start, x2: start + scale * cap, y1: y, y2: y, stroke: '#096b70', 'stroke-width': 7 }));
          [0, cap].forEach(function (at) { get('marks').append(svg('circle', { cx: start + scale * at, cy: y, r: 5, fill: '#096b70' })); });
        } else {
          r.points.forEach(function (at) {
            get('marks').append(svg('circle', { cx: start + scale * at, cy: y, r: 6, fill: '#096b70', stroke: '#173b52', 'stroke-width': 1 }));
          });
        }
        var px = start + scale * x;
        if (model.evaluate(r.domain, cap, x).feasible) {
          get('marks').append(svg('circle', { cx: px, cy: y, r: 10, fill: 'none', stroke: '#66418c', 'stroke-width': 3 }));
        } else {
          get('marks').append(svg('path', { d: 'M' + (px - 7) + ' ' + (y - 7) + 'l14 14m0-14l-14 14', stroke: '#8a3029', 'stroke-width': 3, fill: 'none' }));
        }
      });
      var summary = 'At x = ' + duration(x) + ' with time limit ' + fmt(cap) + ', the ' + kind + ' decision is ' + (selected.feasible ? 'feasible' : 'infeasible') +
        '. Formula value: ' + fmt(selected.score) + ' points. All optimal ' + kind + ' runtimes: ' + durations(active.optimizers) + '; optimal score ' + fmt(active.value) + ' points.';
      if (!selected.feasible) summary += ' The selected formula value cannot compete as a feasible solution.';
      text('status', summary);
      get('chart').querySelector('desc').textContent = summary + ' Solid segment: all real feasible times. Filled dots: discrete feasible times. An outlined circle means the candidate is allowed in that row; a cross means excluded. The table lists every discrete value.';
    }
    get('domain').addEventListener('change', render);
    get('cap').addEventListener('input', render);
    get('candidate').addEventListener('input', render);
    get('optimum').addEventListener('click', function () {
      try {
        get('candidate').value = model.solve(get('domain').value, Number(get('cap').value)).optimizers[0]; render();
      } catch (error) {
        get('error').hidden = false; text('error', error.message + ' Reset the explorer to recover.');
      }
    });
    get('reset').addEventListener('click', function () {
      get('domain').value = model.DEFAULTS.domain; get('cap').value = model.DEFAULTS.cap; get('candidate').value = model.DEFAULTS.candidate; render();
    });
    get('controls').disabled = false; render();
  });
}());
