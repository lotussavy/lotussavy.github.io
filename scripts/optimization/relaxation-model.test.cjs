'use strict';
const test=require('node:test'),assert=require('node:assert/strict');
const m=require('../../assets/js/optimization/relaxation-model.js');
// Independent oracle: exhaustive sixth-lattice scan, no intersections.
test('every supported capacity/delivery setting and both senses match exact lattice oracle',()=>{
  for(let B=0;B<=12;B++)for(let D2=0;D2<=16;D2++)for(const sense of ['max','min']){
    const s={...m.DEFAULT,B,D2,sense}, r=m.solve(s), pts=[], integers=[];
    for(let X=0;X<=6*B;X++)for(let Y=0;Y<=6*B;Y++)
      if(2*X+Y<=6*B&&X+2*Y<=6*B&&X+Y>=3*D2){
        pts.push([X,Y]);if(X%6===0&&Y%6===0)integers.push([X,Y]);
      }
    const val=p=>3*p[0]+2*p[1], best=ps=>ps.length?(sense==='max'?Math.max:Math.min)(...ps.map(val)):null;
    assert.equal(r.lp.value,best(pts),JSON.stringify(s));
    assert.equal(r.ip.value,best(integers),JSON.stringify(s));
    assert.deepEqual(r.integers,integers);
    assert.deepEqual(r.ip.points,integers.filter(p=>val(p)===r.ip.value));
    for(const p of r.vertices)assert.ok(pts.some(q=>q[0]===p[0]&&q[1]===p[1]));
    if(r.ip.value!==null)assert.ok(sense==='max'?r.tightened>=r.ip.value:r.tightened<=r.ip.value);
  }
});
test('max, min, raw and integer-tightened certificates are separate',()=>{
  const r=m.solve(m.DEFAULT);
  assert.deepEqual(r.bounds,{lower:60,upper:70,tightLower:60,tightUpper:66});
  assert.equal(r.integralityGap,4);assert.equal(r.rawGap,10);assert.equal(r.tightGap,6);
  const opt=m.solve({...m.DEFAULT,x:3,y:1});
  assert.equal(opt.tightGap,0);assert.equal(opt.rawGap,4);
  const min=m.solve({...m.DEFAULT,sense:'min'});
  assert.deepEqual(min.bounds,{lower:42,upper:60,tightLower:42,tightUpper:60});
  assert.equal(min.ip.value,54);assert.equal(min.integralityGap,12);
});
test('missing bounds, infeasible relaxation, LP-only, singleton and zero',()=>{
  const lpOnly=m.solve({...m.DEFAULT,D2:9});assert.equal(lpOnly.lp.value,70);assert.equal(lpOnly.ip.value,null);assert.equal(lpOnly.bounds,null);assert.equal(lpOnly.integralityGap,null);
  const empty=m.solve({...m.DEFAULT,D2:10});assert.equal(empty.lp.value,null);assert.equal(empty.ip.value,null);
  const invalid=m.solve({...m.DEFAULT,x:12});assert.equal(invalid.candidate,null);assert.equal(invalid.rawGap,null);
  const zero=m.solve({B:0,D2:0,sense:'max',x:0,y:0});assert.equal(zero.tightGap,0);assert.equal(zero.relativeGap,null);
  const point=m.solve({...m.DEFAULT,B:6,D2:8});assert.deepEqual(point.vertices,[[12,12]]);assert.equal(point.tightGap,0);
});
test('invalid settings rejected',()=>{
  for(const s of [{B:13},{D2:1.5},{sense:'maximize'},{x:0.5},{y:-1}])assert.throws(()=>m.solve({...m.DEFAULT,...s}),RangeError);
});
