(function () {
  'use strict';
  var model = window.OptimizationValidation;
  if (!model) return;
  document.querySelectorAll('[data-va]').forEach(function (root) {
    var get = function (name) { return root.querySelector('[data-va-' + name + ']'); };
    var inputs = {}, units = get('units'), preset = get('case');
    root.querySelectorAll('[data-va-input]').forEach(function (el) { inputs[el.dataset.vaInput] = el; });
    var number = function (v) { return String(Number(v.toFixed(6))); };
    var list = function (values) { return values.length ? values.map(number).join(', ') : 'None'; };
    function say(key, text) { get(key).textContent = text; }
    function read() {
      var s = { units: units.value, demandOn: get('demand-on').checked, minimumOn: get('minimum-on').checked };
      Object.keys(inputs).forEach(function (key) { s[key] = Number(inputs[key].value); });
      if (!Number.isFinite(s.n)) throw new Error('Invalid candidate.');
      model.validate(s); return s;
    }
    function row(table, cells) {
      var tr = document.createElement('tr');
      cells.forEach(function (value, i) { var el = document.createElement(i === 0 ? 'th' : 'td'); if (!i) el.scope = 'row'; el.textContent = value; tr.appendChild(el); }); table.appendChild(tr);
    }
    function svg(tag, attrs) {
      var el = document.createElementNS('http://www.w3.org/2000/svg', tag);
      Object.keys(attrs).forEach(function (key) { el.setAttribute(key, attrs[key]); }); return el;
    }
    function draw(group, result, y, color) {
      group.replaceChildren();
      if (!result.valid) { var t = svg('text', { x: 180, y: y + 5, fill: '#7a1c1c' }); t.textContent = 'Not computed: invalid units'; group.appendChild(t); return; }
      for (var n = 0; n <= 12; n++) {
        var x = 90 + 32 * n;
        if (result.feasible.includes(n)) group.appendChild(svg('circle', { cx: x, cy: y, r: 5, fill: color }));
        else { var mark = svg('text', { x: x, y: y + 5, fill: '#7a1c1c', 'text-anchor': 'middle' }); mark.textContent = '×'; group.appendChild(mark); }
        if (result.optimizers.includes(n)) group.appendChild(svg('path', { d: 'M' + x + ' ' + (y - 8) + 'L' + (x + 8) + ' ' + y + 'L' + x + ' ' + (y + 8) + 'L' + (x - 8) + ' ' + y + 'Z', fill: '#142f45', stroke: '#fff', 'stroke-width': 1 }));
      }
    }
    function render() {
      try {
        var s = read(), r = model.analyze(s), a = model.audit(s.n, s);
        get('error').hidden = true;
        Object.keys(inputs).forEach(function (key) { root.querySelector('[data-va-output="' + key + '"]').textContent = number(s[key]); });
        say('model-status', r.encoded.status);
        say('selected', 'n=' + number(s.n) + ': ' + (a.feasible ? 'passes' : 'fails') + ' declared rules; arithmetic profit $' + number(a.score));
        say('reference', r.reference.value === null ? 'Infeasible: no optimum' : 'n=' + list(r.reference.optimizers) + '; profit $' + number(r.reference.value));
        say('equation', 'Encoded time: ' + (s.units === 'hours' ? '0.5n ≤ ' + number(s.time) + ' hours' : s.units === 'minutes' ? '30n ≤ ' + number(60 * s.time) + ' minutes' : '30n minutes ≤ ' + number(s.time) + ' hours (inconsistent)') + '. Profit = (' + s.price + ' − ' + s.cost + ')n dollars.');
        say('units-note', s.units === 'mismatch' ? 'Unit check failed. Convert the right side to 60T minutes or the per-kit coefficient to 0.5 hours before solving. No encoded optimum or feasible set is computed.' : 'Unit check passed: both sides are ' + s.units + '. Converting hours to minutes does not change the feasible counts or optimum.');
        say('coverage', r.coverage.map(function (c) { return (c.id === 'demand' ? 'Demand' : 'Minimum') + ': ' + c.status + '.'; }).join(' '));
        say('equivalence', r.equivalent === null ? 'Policy-set comparison is not computed for an invalid unit expression.' : r.equivalent ? 'Encoded and declared feasible sets match at these synthetic inputs. This does not establish real-world validity.' : 'Encoded-only counts that fail declared policy: ' + list(r.extraDecisions) + '. A matching optimal value alone would not establish policy equivalence.');
        var pass = r.optimalAudits.filter(function (q) { return q.feasible; }).length;
        say('optimizer-audit', r.encoded.optimizers.length ? pass + ' of ' + r.encoded.optimizers.length + ' encoded optimizers ' + (pass === 1 ? 'passes' : 'pass') + ' the declared rules.' : 'No encoded optimizer to audit.');
        say('conflict', r.conflicts.length ? 'Declared-policy contradiction: ' + r.conflicts.join(' ') + ' Review the requirements; deleting a rule changes the question.' : 'No contradiction between the declared minimum, demand and time capacity.');
        get('select').disabled = !r.encoded.optimizers.length; get('reference-select').disabled = !r.reference.optimizers.length;
        var table = get('comparison'); table.replaceChildren();
        [['Encoded formulation', r.encoded], ['Declared policy', r.reference]].forEach(function (q) { row(table, [q[0], q[1].status, q[1].valid ? list(q[1].feasible) : 'Not computed', q[1].valid ? list(q[1].optimizers) : 'Not computed', q[1].value === null ? '—' : number(q[1].value)]); });
        var checks = get('checks'); checks.replaceChildren();
        [['Domain', 'Integer ' + number(s.n) + ' in [0,12]', a.checks.domain], ['Physical time', number(30 * s.n) + ' ≤ ' + number(60 * s.time) + ' minutes', a.checks.time],
          ['Demand', number(s.n) + ' ≤ ' + s.demand + ' kits', a.checks.demand], ['Minimum', number(s.n) + ' ≥ ' + s.minimum + ' kits', a.checks.minimum]
        ].forEach(function (q) { row(checks, [q[0], q[1], q[2] ? 'Pass' : 'Fail']); });
        var ledger = get('ledger'); ledger.replaceChildren();
        for (var n = 0; n <= 12; n++) {
          var audit = model.audit(n, s), encoded = !r.encoded.valid ? 'Not computed' : !r.encoded.feasible.includes(n) ? 'Fail' : r.encoded.optimizers.includes(n) ? 'Pass; optimal' : 'Pass';
          row(ledger, [number(n), number(audit.score), encoded, !audit.feasible ? 'Fail' : r.reference.optimizers.includes(n) ? 'Pass; optimal' : 'Pass']);
        }
        var scenarios = get('scenarios'); scenarios.replaceChildren();
        r.scenarios.forEach(function (q) { row(scenarios, [q.label, number(q.time), q.demand, list(q.result.optimizers), q.result.value === null ? 'Infeasible' : number(q.result.value)]); });
        draw(get('encoded'), r.encoded, 70, '#096b70'); draw(get('declared'), r.reference, 170, '#165e47');
        var x = 90 + 32 * s.n; get('marker').replaceChildren(svg('line', { x1: x, y1: 38, x2: x, y2: 205, stroke: '#9a4217', 'stroke-width': 2, 'stroke-dasharray': '5 4' }));
        var summary = 'Encoded status: ' + r.encoded.status + '. ' + get('selected').textContent + '. Declared optimum: ' + get('reference').textContent + '. ' + get('optimizer-audit').textContent;
        say('status', summary); root.querySelector('#ol-va-chart-desc').textContent = summary + ' Every count and rule is listed below.';
        return r;
      } catch (error) { get('error').hidden = false; return null; }
    }
    function apply(name) {
      var variants = { default: {}, demand: { demandOn: false, n: 6 }, minimum: { minimumOn: false, price: 5, n: 0 }, hidden: { minimumOn: false }, conflict: { minimum: 5 }, units: { units: 'mismatch' }, minutes: { units: 'minutes' }, zero: { price: 7 } };
      if (!Object.prototype.hasOwnProperty.call(variants, name)) { get('error').hidden = false; return; }
      var s = Object.assign({}, model.DEFAULTS, { n: 4 }, variants[name]);
      Object.keys(inputs).forEach(function (key) { inputs[key].value = s[key]; }); units.value = s.units;
      get('demand-on').checked = s.demandOn; get('minimum-on').checked = s.minimumOn; preset.value = name; render();
    }
    Object.keys(inputs).forEach(function (key) { inputs[key].addEventListener('input', function () { preset.value = 'custom'; render(); }); });
    ['units', 'demand-on', 'minimum-on'].forEach(function (key) { get(key).addEventListener('change', function () { preset.value = 'custom'; render(); }); });
    preset.addEventListener('change', function () { apply(preset.value); }); get('reset').addEventListener('click', function () { apply('default'); });
    get('restore').addEventListener('click', function () { get('demand-on').checked = get('minimum-on').checked = true; units.value = 'hours'; preset.value = 'custom'; render(); });
    [['select', 'encoded'], ['reference-select', 'reference']].forEach(function (pair) { get(pair[0]).addEventListener('click', function () {
      var r = render(); if (r && r[pair[1]].optimizers.length) { inputs.n.value = r[pair[1]].optimizers[0]; render(); }
    }); });
    get('controls').disabled = false; render();
  });
}());
