'use strict';
const test = require('node:test'), assert = require('node:assert/strict');
const m = require('../../assets/js/optimization/integrality-model.js'), base = m.DEFAULTS;
const sorted = points => points.map(p => p.map(v => v === 0 ? 0 : v).join(',')).sort();
// Independent oracle: direct boundary intersections and integer-x boundary
// intersections, not scaled LAB-C clipping or a min/max interval formula.
function oracle(s) {
  const rows = [[-1,0,0],[0,-1,0],[1,0,5],[0,1,5],[1,1,s.time],[2,1,s.staff]];
  if (s.minimumOn) rows.push([-1,-1,-s.minimum]);
  const pass = p => rows.every(([a,b,c]) => a*p[0]+b*p[1] <= c);
  const lp = new Map(), mixed = new Map(), integer = [];
  const key = p => p.map(v => v === 0 ? 0 : v).join(',');
  for (let i=0;i<rows.length;i++) for (let j=i+1;j<rows.length;j++) {
    const [a,b,c]=rows[i],[d,e,f]=rows[j],det=a*e-b*d;
    if (!det) continue;
    const p=[(c*e-b*f)/det,(a*f-c*d)/det].map(v=>v===0?0:v);
    if(pass(p)) lp.set(key(p),p);
  }
  for(let x=0;x<=5;x++) {
    for(const [a,b,c] of rows) if(b) { const p=[x,(c-a*x)/b]; if(pass(p)) mixed.set(key(p),p); }
    for(let y=0;y<=5;y++) if(pass([x,y])) integer.push([x,y]);
  }
  const result={};
  for(const [kind,points] of [['lp',[...lp.values()]],['mixed',[...mixed.values()]],['integer',integer]]) {
    const values=points.map(([x,y])=>s.a*x+s.b*y);
    const value=values.length?Math.max(...values):null;
    result[kind]={value,optimal:points.filter((p,i)=>values[i]===value)};
  }
  return result;
}
test('default LP, mixed and integer optima differ and the bound has an exact certificate',()=>{
  const r=m.analyze(base);
  assert.equal(r.models.lp.value,18);assert.deepEqual(r.models.lp.optimalVertices,[[1.5,4]]);
  assert.equal(r.models.mixed.value,17.5);assert.deepEqual(r.models.mixed.optimalSlices,[[1,4.5,4.5]]);
  assert.equal(r.models.integer.value,17);assert.deepEqual(r.models.integer.optimalPoints,[[2,3]]);
  assert.equal(r.models.mixed.gap,0.5);assert.equal(r.models.integer.gap,1);
  assert.equal(4*1.5+3*4,2*(1.5+4)+(2*1.5+4));
  assert.equal(2*base.time+base.staff,18);
});
test('all 49 default objective pairs agree with an independently constructed oracle and preserve nesting',()=>{
  for(let a=0;a<=6;a++) for(let b=0;b<=6;b++) {
    const s={...base,a,b},r=m.analyze(s),expected=oracle(s);
    for(const kind of m.KINDS) assert.equal(r.models[kind].value,expected[kind].value);
    assert.ok(r.models.lp.value>=r.models.mixed.value && r.models.mixed.value>=r.models.integer.value);
    assert.deepEqual(sorted(r.models.integer.optimalPoints),sorted(expected.integer.optimal));
  }
});
test('36,456 geometry/objective settings agree with independent LP, mixed and integer oracles',()=>{
  let count=0;
  for(const minimumOn of [false,true]) for(let time=0;time<=10;time+=0.5)
    for(let staff=0;staff<=15;staff+=0.5) for(const minimum of [0,0.5,5.5,10])
      for(const [a,b] of [[4,3],[1,0],[0,1],[0,0],[2,1],[1,2],[6,6]]) {
        const s={time,staff,minimum,minimumOn,a,b},expected=oracle(s),r=m.analyze(s);
        for(const kind of m.KINDS) {
          assert.equal(r.models[kind].value,expected[kind].value,JSON.stringify({kind,...s}));
          if(r.models[kind].value!==null) assert.ok(r.models.lp.value>=r.models[kind].value);
        }
        assert.deepEqual(sorted(r.models.lp.optimalVertices),sorted(expected.lp.optimal));
        assert.deepEqual(sorted(r.models.integer.optimalPoints),sorted(expected.integer.optimal));
        // Each mixed optimal slice has exactly the oracle's optimal endpoints.
        const endpoints=r.models.mixed.optimalSlices.flatMap(([x,lo,hi])=>lo===hi?[[x,lo]]:[[x,lo],[x,hi]]);
        assert.deepEqual(sorted(endpoints),sorted(expected.mixed.optimal));
        count++;
      }
  assert.equal(count,36456);
});
test('nearest rounding can violate resources and flooring can be feasible but suboptimal',()=>{
  const nearest=m.evaluatePoint(2,4,'integer',base);
  assert.equal(nearest.checks.domain,true);assert.equal(nearest.checks.time,false);assert.equal(nearest.checks.staff,false);
  assert.equal(nearest.feasible,false);
  const floor=m.evaluatePoint(1,4,'integer',base);
  assert.equal(floor.feasible,true);assert.equal(floor.score,16);assert.equal(floor.optimal,false);
  assert.equal(m.evaluatePoint(1,4.5,'mixed',base).optimal,true);
  assert.equal(m.evaluatePoint(1,4.5,'integer',base).checks.domain,false);
});
test('a feasible relaxation can have no integer solution; empty, line and singleton cases are distinct',()=>{
  const s={...base,time:0.5,minimum:0.5,minimumOn:true},r=m.analyze(s);
  assert.equal(r.dimension,1);assert.equal(r.models.lp.value,2);assert.equal(r.models.mixed.value,1.5);
  assert.equal(r.models.integer.value,null);assert.equal(r.models.integer.gap,null);
  assert.equal(m.analyze({...s,time:0}).models.lp.value,null);
  const point=m.analyze({...base,time:0});
  assert.equal(point.dimension,0);
  for(const kind of m.KINDS) assert.equal(point.models[kind].value,0);
  for(const kind of m.KINDS) assert.equal(m.analyze({...base,time:5}).models[kind].value,17);
});
test('zero-cost mixed intervals and tied integer points are all retained without joining integer x values',()=>{
  const s={...base,a:0,b:0,time:2,staff:4},r=m.analyze(s);
  assert.deepEqual(r.models.mixed.optimalSlices,[[0,0,2],[1,0,1],[2,0,0]]);
  assert.equal(r.models.lp.optimalDimension,2);assert.equal(r.models.integer.optimalPoints.length,6);
  assert.equal(m.evaluatePoint(1,0.5,'mixed',s).optimal,true);
  assert.equal(m.evaluatePoint(0.5,0.5,'mixed',s).feasible,false);
  assert.equal(m.evaluatePoint(0.5,0.5,'lp',s).optimal,true);
});
test('continuous off-grid candidates, validation and finite limits are explicit',()=>{
  assert.equal(m.evaluatePoint(1,0.123,'mixed',base).feasible,true);
  for(const bad of [{time:0.25},{staff:16},{a:1.5},{b:'3'},{minimumOn:1}]) assert.throws(()=>m.analyze({...base,...bad}));
  assert.throws(()=>m.analyze(null));assert.throws(()=>m.evaluatePoint(0,0,'binary',base));
  for(const bad of [NaN,Infinity,'1',undefined]) assert.throws(()=>m.evaluatePoint(bad,0,'lp',base));
  assert.equal(m.evaluatePoint(6,0,'integer',base).checks.bounds,false);
});
test('nested outputs are immutable and analysis leaves caller settings unchanged',()=>{
  const s={...base},r=m.analyze(s);assert.deepEqual(s,base);assert.deepEqual(r,m.analyze(s));
  assert.throws(()=>{r.models.mixed.optimalSlices[0][1]=3;},TypeError);
  assert.throws(()=>{r.integerPoints.push([5,5]);},TypeError);
  assert.throws(()=>{r.settings.time=2;},TypeError);
});
