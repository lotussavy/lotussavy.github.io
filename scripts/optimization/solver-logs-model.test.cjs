'use strict';
const test=require('node:test'),assert=require('node:assert/strict');
const m=require('../../assets/js/optimization/solver-logs-model.js');
function brute(items,capacity){
 let best=0;for(let mask=0;mask<2**items.length;mask++){
  let w=0,v=0;items.forEach(([a,b],i)=>{if(mask&(1<<i)){w+=a;v+=b;}});
  if(w<=capacity)best=Math.max(best,v);
 }return best;
}
function validateTrace(settings){
 const {items,capacity,sense,shift}=settings,sign=sense==='max'?1:-1;
 const optimal=sign*(brute(items,capacity)+shift)||0,rows=m.solve(settings);
 let prior=null;
 for(const [i,row] of rows.entries()){
  assert.equal(row.nodes,i);assert.ok(row.open>=0);
  assert.ok(sense==='max'?row.bound>=optimal:row.bound<=optimal);
  if(row.plan){
   let w=0,v=0;items.forEach(([a,b],j)=>{if(row.plan.mask&(1<<j)){w+=a;v+=b;}});
   assert.equal(row.plan.weight,w);assert.equal(row.plan.value,v);assert.ok(w<=capacity);
   assert.equal(row.inc,sign*(v+shift)||0);assert.ok(sense==='max'?row.inc<=optimal:row.inc>=optimal);
   assert.equal(row.absolute,Math.abs(row.bound-row.inc));
   assert.equal(row.relative,row.inc===0?(row.absolute===0?0:Infinity):row.absolute/Math.abs(row.inc));
  }else{assert.equal(row.inc,null);assert.equal(row.absolute,null);assert.equal(row.relative,null);}
  if(prior){
   assert.ok(sense==='max'?row.bound<=prior.bound:row.bound>=prior.bound);
   if(prior.inc!==null)assert.ok(row.inc!==null&&(sense==='max'?row.inc>=prior.inc:row.inc<=prior.inc));
   if(prior.absolute!==null)assert.ok(row.absolute<=prior.absolute);
  }prior=row;
 }
 assert.equal(rows.at(-1).inc,optimal);assert.equal(rows.at(-1).bound,optimal);
 assert.equal(rows.at(-1).absolute,0);assert.equal(rows.at(-1).relative,0);
 assert.ok(rows.slice(0,-1).every(r=>r.absolute!==0));
 return rows;
}
test('default and bound-only traces reproduce known intervals and stop rows',()=>{
 const base={items:m.presets.trap,capacity:10,sense:'max',shift:0,warm:true};
 let r=m.solve(base);assert.deepEqual([r[0].inc,r[0].bound,r[0].absolute,r.at(-1).nodes,r.at(-1).inc,r.at(-1).open],[19,22,3,9,22,3]);
 assert.deepEqual(m.stop(r,{limit:4,relativeBP:0,absolute:0}),{index:4,status:'NODE_LIMIT'});
 assert.deepEqual(m.stop(r,{limit:4,relativeBP:2000,absolute:0}),{index:0,status:'GAP_TARGET'});
 assert.deepEqual(m.stop(r,{limit:0,relativeBP:0,absolute:3}),{index:0,status:'GAP_TARGET'});
 assert.deepEqual(m.stop(r,{limit:9,relativeBP:0,absolute:0}),{index:9,status:'OPTIMAL'});
 r=m.solve({...base,items:m.presets.coincide});assert.deepEqual(r.map(x=>x.bound),[23,23,21,20,19,18,18,18,18,17,16,15]);assert.ok(r.every(x=>x.inc===15));
 r=m.solve({...base,warm:false});assert.ok(r.slice(0,9).every(x=>x.inc===null&&x.relative===null));
});
test('gap semantics distinguish signs, zero, missing, ordered bounds and precision',()=>{
 assert.deepEqual(m.gaps(0,0,'max'),{absolute:0,relative:0});
 assert.deepEqual(m.gaps(0,3,'max'),{absolute:3,relative:Infinity});
 assert.deepEqual(m.gaps(null,3,'max'),{absolute:null,relative:null});
 assert.deepEqual(m.gaps(3,null,'min'),{absolute:null,relative:null});
 assert.deepEqual(m.gaps(-2,2,'max'),{absolute:4,relative:2});
 assert.deepEqual(m.gaps(-1,2,'max'),{absolute:3,relative:3});
 assert.deepEqual(m.gaps(105,100,'min'),{absolute:5,relative:5/105});
 assert.throws(()=>m.gaps(10,9,'max'));assert.throws(()=>m.gaps(9,10,'min'));assert.throws(()=>m.gaps(3,4,'bad'));
});
test('all presets across capacities, shifts, senses, starts, and stop rules have valid certificates',()=>{
 let configurations=0,events=0,stops=0;
 for(const items of Object.values(m.presets))for(let capacity=0;capacity<=30;capacity++)
 for(const sense of ['max','min'])for(const shift of [0,-19,-20,-22])for(const warm of [false,true]){
  const rows=validateTrace({items,capacity,sense,shift,warm});configurations++;events+=rows.length;
  for(const limit of [0,1,4,10,20,127])for(const relativeBP of [0,100,500,1000,2000,5000])for(const absolute of [0,1,3]){
   const result=m.stop(rows,{limit,relativeBP,absolute});
   const expected=rows.find(r=>r.absolute===0 || (r.absolute!==null&&(r.absolute<=absolute || r.relative<=relativeBP/10000))||r.nodes>=limit);
   const status=expected.absolute===0?'OPTIMAL':expected.absolute!==null&&(expected.absolute<=absolute||expected.relative<=relativeBP/10000)?'GAP_TARGET':'NODE_LIMIT';
   assert.deepEqual(result,{index:expected.nodes,status});stops++;
  }
 }
 console.log('OPT-014 preset configurations '+configurations+', trace rows '+events+', termination combinations '+stops);
});
test('generated distinct instances, objective transformations and bounds agree with exhaustive enumeration',()=>{
 let state=20261225;const rand=n=>{state=(Math.imul(state,1664525)+1013904223)>>>0;return state%n;};
 for(let i=0;i<200;i++){
  const items=Array.from({length:1+rand(8)},()=>[1+rand(15),rand(31)]),capacity=rand(30),warm=Boolean(rand(2));
  const a=validateTrace({items,capacity,sense:'max',shift:0,warm});
  const shift=rand(81)-40,b=validateTrace({items,capacity,sense:'min',shift,warm});
  assert.equal(a.length,b.length);
  for(let j=0;j<a.length;j++){
   assert.equal(a[j].absolute,b[j].absolute);assert.equal(a[j].event,b[j].event);
   assert.deepEqual(a[j].plan,b[j].plan);assert.equal(b[j].bound,-(a[j].bound+shift)||0);
  }
 }
});
test('reject invalid settings and tolerance limits; zero exact proof wins over node limit',()=>{
 const x={items:m.presets.zero,capacity:10,sense:'max',shift:0,warm:true};
 for(const bad of [{capacity:-1},{items:[[0,1]]},{items:[[1,-1]]},{shift:1.1},{warm:1},{sense:'foo'}])assert.throws(()=>m.solve({...x,...bad}));
 const r=m.solve(x);assert.deepEqual(m.stop(r,{limit:0,relativeBP:0,absolute:0}),{index:0,status:'OPTIMAL'});
 assert.throws(()=>m.stop(r,{limit:-1,relativeBP:0,absolute:0}));
 const z=m.solve({...x,items:m.presets.trap,shift:-19});assert.equal(z[0].relative,Infinity);
 assert.deepEqual(m.stop(z,{limit:0,relativeBP:5000,absolute:0}),{index:0,status:'NODE_LIMIT'});
 assert.deepEqual(m.stop(z,{limit:0,relativeBP:0,absolute:3}),{index:0,status:'GAP_TARGET'});
});
