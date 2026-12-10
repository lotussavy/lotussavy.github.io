(function () {
  'use strict';
  var model = window.OptimizationEnumeration;
  if (!model) return;
  document.querySelectorAll('[data-en]').forEach(function (root) {
    var get = function (key) { return root.querySelector('[data-en-' + key + ']'); };
    var checked = 0, timer = null, current = null, motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    function say(key, value) { get(key).textContent = value; }
    function row(body, values) {
      var tr = document.createElement('tr');
      values.forEach(function (value, i) { var el = document.createElement(i ? 'td' : 'th'); if (!i) el.scope = 'row'; el.textContent = value; tr.appendChild(el); });
      body.appendChild(tr);
    }
    function read() { return model.settings({ n: Number(get('n').value), capacity: Number(get('capacity').value), required: get('required').checked, order: get('order').value }); }
    function pause() { if (timer !== null) window.clearInterval(timer); timer = null; }
    function renderCounts() {
      try {
        var n = Number(get('count-n').value), m = Number(get('count-m').value), c = model.counts(n, m);
        get('count-error').hidden = true;
        say('count-n-output', n); say('count-m-output', m);
        ['binary', 'assignments', 'permutations'].forEach(function (key) { say('count-' + key, c[key].toLocaleString('en-US')); });
        say('count-growth', 'Adding one decision multiplies the binary count by 2, the ' + m + '-choice count by ' + m + ', and the ordering count by ' + (n + 1) + '. These are exact counts, not measured runtimes.');
        var body = get('count-table'); body.replaceChildren();
        Array.from(new Set([0, 5, 10, 20, n])).sort(function (a, b) { return a - b; }).forEach(function (size) {
          var q = model.counts(size, m); row(body, [size, q.binary.toLocaleString('en-US'), q.assignments.toLocaleString('en-US'), q.permutations.toLocaleString('en-US')]);
        });
        say('count-status', 'Counting size ' + n + ': ' + c.binary + ' binary assignments; ' + c.assignments + ' assignments with ' + m + ' choices; ' + c.permutations + ' unrestricted orderings.');
      } catch (error) { get('count-error').hidden = false; }
    }
    function render() {
      try {
        var s = read(), r = model.search(s, checked); current = r;
        get('error').hidden = true; say('n-output', s.n); say('capacity-output', s.capacity);
        say('search-status', (timer !== null ? 'Playing — ' : '') + r.status);
        say('checked', r.checked + ' / ' + r.total); say('remaining', r.remaining);
        say('incumbent', r.value === null ? 'None found' : r.value + ' benefit points');
        say('certificate', r.certificate);
        say('ties', r.ties.length ? (r.complete ? 'All optimal assignments: ' : 'All tied best assignments found so far: ') + r.ties.join(', ') : 'No feasible assignment found in this record.');
        say('rule', 'Maximize total benefit. Effort ≤ ' + s.capacity + ' units; ' + (s.required ? 'select at least one project.' : 'the empty selection is allowed.') + ' Bit order: ' + model.ITEMS.slice(0, s.n).map(function (i) { return i.id; }).join(', ') + '.');
        say('work', r.checked * s.n + ' coordinate inspections so far (' + r.checked + ' assignments × ' + s.n + ' coordinates); ' + r.total * s.n + ' for this complete direct loop. UI rendering and wall-clock time are not measured.');
        var last = r.rows[r.rows.length - 1];
        say('last', last ? 'Last checked: ' + last.bits + ' (' + (last.projects.join(', ') || 'empty') + '), effort ' + last.weight + ', benefit ' + last.value + '. Capacity: ' + (last.capacityPass ? 'Pass' : 'Fail') + '; selection rule: ' + (last.selectionPass ? 'Pass' : 'Fail') + '.' : 'No assignment evaluated yet.');
        var items = get('items'); items.replaceChildren();
        model.ITEMS.slice(0, s.n).forEach(function (i) { row(items, [i.id, i.weight, i.value]); });
        var ledger = get('ledger'); ledger.replaceChildren();
        r.rows.forEach(function (q) { row(ledger, [q.step, q.bits, q.projects.join(', ') || 'Empty', q.weight, q.value, q.feasible ? 'Feasible' : 'Rejected: ' + (!q.capacityPass ? 'effort' : 'nonempty rule'), q.best === null ? 'None found' : q.best]); });
        if (!r.rows.length) row(ledger, ['—', '—', 'No candidates checked', '—', '—', 'Not evaluated', 'None found']);
        ['step', 'batch', 'complete', 'play'].forEach(function (key) { get(key).disabled = r.complete || (key === 'play' && motion.matches); });
        get('play').textContent = timer !== null ? 'Pause search' : 'Play search';
        say('motion-note', motion.matches ? 'Reduced motion: automatic playback is disabled. Step, Check next 4 and Complete search remain available.' : 'Play checks one assignment every 500 ms. Pause stops playback; manual steps remain available. No autoplay.');
        // Stacked bar shows counts, not traversal order. Exact counts are in text.
        var scale = 440 / r.total, a = r.feasible * scale, b = r.rejected * scale;
        get('bar-feasible').setAttribute('width', a); get('bar-rejected').setAttribute('x', 60 + a); get('bar-rejected').setAttribute('width', b);
        get('bar-pending').setAttribute('x', 60 + a + b); get('bar-pending').setAttribute('width', r.remaining * scale);
        say('bar-desc', r.feasible + ' feasible found, ' + r.rejected + ' rejected, ' + r.remaining + ' unchecked out of ' + r.total + ' assignments. This bar groups counts, not search sequence.');
        var max = model.ITEMS.slice(0, s.n).reduce(function (sum, i) { return sum + i.value; }, 0), path = '', prior = null;
        r.rows.forEach(function (q) {
          if (q.best === null) return;
          var x = 60 + 440 * q.step / r.total, y = 200 - 150 * q.best / max;
          path += prior === null ? 'M' + x + ' ' + y : 'H' + x + 'V' + y; prior = q.best;
        });
        get('line').setAttribute('d', path); var x = 60 + 440 * r.checked / r.total;
        get('point').setAttribute('visibility', r.value === null ? 'hidden' : 'visible');
        get('point').setAttribute('cx', x); get('point').setAttribute('cy', r.value === null ? 200 : 200 - 150 * r.value / max);
        get('marker').setAttribute('x1', x); get('marker').setAttribute('x2', x);
        say('chart-max', max); say('chart-total', r.total);
        say('chart-desc', r.value === null ? 'No feasible incumbent has been found. The trace begins only after a feasible assignment is checked.' : 'After ' + r.checked + ' of ' + r.total + ' checks, best benefit is ' + r.value + '. The staircase shows the best feasible value so far; blank future steps are unchecked. The full numerical trace is below.');
        say('status', r.status + '. Checked ' + r.checked + ' of ' + r.total + '; feasible found ' + r.feasible + ', rejected ' + r.rejected + '. ' + get('incumbent').textContent + '. ' + r.certificate);
        return r;
      } catch (error) { pause(); get('error').hidden = false; get('play').textContent = 'Play search'; say('search-status', 'Paused — invalid inputs'); return null; }
    }
    function advance(amount) { if (!render()) return; checked = Math.min(current.total, checked + amount); if (checked === current.total) pause(); render(); }
    function restart() { pause(); checked = 0; render(); }
    function apply(name) {
      var choices = { default: {}, ties: { capacity: 6 }, impossible: { capacity: 0, required: true }, empty: { capacity: 0 }, reverse: { order: 'descending' }, large: { n: 8, capacity: 20 } };
      if (!Object.hasOwn(choices, name)) { pause(); get('error').hidden = false; return; }
      var s = Object.assign({}, model.DEFAULTS, choices[name]);
      get('n').value = s.n; get('capacity').value = s.capacity; get('required').checked = s.required; get('order').value = s.order; get('case').value = name; restart();
    }
    ['n', 'capacity'].forEach(function (key) { get(key).addEventListener('input', function () { get('case').value = 'custom'; restart(); }); });
    ['order', 'required'].forEach(function (key) { get(key).addEventListener('change', function () { get('case').value = 'custom'; restart(); }); });
    ['count-n', 'count-m'].forEach(function (key) { get(key).addEventListener('input', renderCounts); });
    get('case').addEventListener('change', function () { apply(get('case').value); });
    get('step').addEventListener('click', function () { pause(); advance(1); });
    get('batch').addEventListener('click', function () { pause(); advance(4); });
    get('complete').addEventListener('click', function () { pause(); if (render()) advance(current.total); });
    get('restart').addEventListener('click', restart);
    get('reset').addEventListener('click', function () { get('count-n').value = 10; get('count-m').value = 3; renderCounts(); apply('default'); });
    get('play').addEventListener('click', function () {
      if (timer !== null) { pause(); render(); return; }
      if (motion.matches || !render() || current.complete) return;
      timer = window.setInterval(function () { advance(1); }, 500); render();
    });
    motion.addEventListener('change', function () { pause(); render(); });
    document.addEventListener('visibilitychange', function () { if (document.hidden) { pause(); render(); } });
    window.addEventListener('pagehide', function () { pause(); render(); });
    get('count-controls').disabled = false; get('controls').disabled = false; renderCounts(); render();
  });
}());
