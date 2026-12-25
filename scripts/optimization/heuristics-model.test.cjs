'use strict';
const test=require('node:test'),assert=require('node:assert/strict');
const m=require('../../assets/js/optimization/heuristics-model.js');
const makePlan=(items,mask)=>{
  const p=items.filter((_,i)=>Math.floor(mask/2**i)%2);
  return {mask,weight:p.reduce((s,v)=>s+v[0],0),value:p.reduce((s,v)=>s+v[1],0)};
};
function oracle(items,B){
  // Dynamic programming over integer capacity; distinct from mask evaluation.
  let dp=Array(B+1).fill(0);
  for(const [w,v] of items)for(let b=B;b>=w;b--)dp[b]=Math.max(dp[b],dp[b-w]+v);
  return dp[B];
}
test('default greedy trap has no improving one-add/swap, but exact prefix attains the bound',()=>{
  const it=m.presets.trap,h=m.heuristic(it,10,'density',true);
  assert.deepEqual(h.constructed,{mask:41,weight:10,value:19});assert.deepEqual(h.final,h.constructed);
  assert.deepEqual(h.local.map(e=>[e.changed,e.checks]),[[false,12]]);
  assert.deepEqual(m.lpBound(it,10),{num:114,den:5,floor:22,parts:[{i:0,take:6,w:6,value:14},{i:1,take:4,w:5,value:11}]});
  assert.equal(m.enumerate(it,10,6).certified,false);
  const e=m.enumerate(it,10,7);
  assert.equal(e.certified,true);assert.equal(e.complete,false);assert.deepEqual(e.best,{mask:6,weight:10,value:22});
  assert.equal(m.enumerate(it,10,64).best.value,22);
});
test('local improvement and coincidental optimum distinguish proof from a good plan',()=>{
  const it=m.presets.improve,h=m.heuristic(it,10,'density',true);
  assert.deepEqual([h.constructed.value,h.final.value,h.neighborChecks],[23,25,24]);
  assert.deepEqual(h.local.map(x=>x.changed),[true,false]);
  assert.equal(m.enumerate(it,10,0,h.final.mask).certified,true);
  const c=m.presets.coincide,g=m.heuristic(c,10,'density',true);
  assert.equal(g.final.value,15);assert.equal(m.enumerate(c,10,0,g.final.mask).upper,23);
  assert.equal(m.enumerate(c,10,0,g.final.mask).certified,false);
  assert.equal(m.enumerate(c,10,64,g.final.mask).upper,15);
});
test('every preset, capacity, rule, improvement and seeded prefix is feasible and independently correct',()=>{
  let configs=0,events=0,sweeps=0,certs=0;
  for(const items of Object.values(m.presets))for(let B=0;B<=30;B++){
    const total=2**items.length,plans=Array.from({length:total},(_,i)=>makePlan(items,i));
    const opt=oracle(items,B);
    const lp=m.lpBound(items,B);
    assert.ok(lp.floor>=opt);assert.equal(lp.floor,Math.floor(lp.num/lp.den));
    for(const policy of m.policies)for(const improve of [false,true]){
      const h=m.heuristic(items,B,policy,improve);
      for(const g of h.greedy){assert.deepEqual(g.plan,plans[g.plan.mask]);assert.ok(g.plan.weight<=B);}
      assert.equal(h.itemChecks,items.length);assert.ok(h.final.weight<=B);
      assert.ok(h.final.value>=h.constructed.value&&h.final.value<=opt);
      let checks=0;
      for(const step of h.local){
        checks+=step.checks;sweeps++;
        const p=plans.filter(q=>{
          const from=step.from.mask,to=q.mask;
          let add=0,remove=0;
          for(let i=0;i<items.length;i++){
            if((to&(1<<i))&&!(from&(1<<i)))add++;
            if((from&(1<<i))&&!(to&(1<<i)))remove++;
          }
          return add===1&&remove<=1;
        });
        assert.equal(step.checks,p.length);
        const valid=p.filter(q=>q.weight<=B&&q.value>step.from.value).sort((a,b)=>b.value-a.value||a.mask-b.mask);
        assert.deepEqual(step.to,valid[0]||step.from);assert.equal(step.changed,valid.length>0);
      }
      assert.equal(checks,h.neighborChecks);
      if(improve)assert.equal(h.local.at(-1).changed,false);
      for(const seed of [0,h.final.mask])for(const k of [0,1,7,16,32,63,64]){
        const s=m.enumerate(items,B,k,seed);configs++;
        let reference=plans[seed];
        assert.equal(s.events.length,k);assert.equal(s.total,64);
        for(let j=0;j<k;j++){
          const q=plans[j],feasible=q.weight<=B;
          const update=feasible&&(q.value>reference.value||q.value===reference.value&&q.mask<reference.mask);
          if(update)reference=q;
          assert.deepEqual(s.events[j],{candidate:q,feasible,changed:update,best:reference});events++;
        }
        assert.deepEqual(s.best,reference);assert.ok(s.best.value<=opt&&opt<=s.upper);
        assert.equal(s.gap,s.upper-s.best.value);assert.equal(s.certified,s.gap===0);
        if(s.certified){assert.equal(s.best.value,opt);certs++;}
        if(k===total){assert.equal(s.best.value,opt);assert.equal(s.upper,opt);assert.equal(s.complete,true);}
      }
    }
  }
  console.log('OPT-013: '+configs+' prefix configurations, '+events+' subset events, '+sweeps+' local sweeps, '+certs+' certified search prefixes.');
});
test('random instances and all prefix budgets agree with independent DP; ties deterministic',()=>{
  let seed=12345;const rand=n=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%n;};
  for(let t=0;t<160;t++){
    const items=Array.from({length:1+rand(9)},()=>[1+rand(20),rand(35)]),B=rand(45);
    const total=2**items.length,opt=oracle(items,B),h=m.heuristic(items,B,'density',true);
    assert.ok(h.final.value<=opt);assert.ok(m.lpBound(items,B).floor>=opt);
    const full=m.enumerate(items,B,total,h.final.mask);
    assert.equal(full.best.value,opt);assert.equal(full.best.mask,Array.from({length:total},(_,i)=>makePlan(items,i)).find(p=>p.weight<=B&&p.value===opt).mask);
    let before=-1;
    for(const e of full.events){assert.ok(e.best.value>=before);before=e.best.value;}
  }
  const z=m.enumerate(m.presets.zero,0,0);assert.equal(z.certified,true);assert.equal(z.gap,0);
  assert.equal(m.enumerate([[2,4],[2,4]],2,4,2).best.mask,1);
});
test('reject invalid instances, policy, infeasible seed and unsupported budget',()=>{
  assert.throws(()=>m.heuristic([[0,2]],1,'density',false),RangeError);
  assert.throws(()=>m.heuristic([[1,-1]],1,'density',false),RangeError);
  assert.throws(()=>m.heuristic([[1,2]],1,'unknown',false),RangeError);
  assert.throws(()=>m.enumerate([[1,2]],0,1,1),RangeError);
  assert.throws(()=>m.enumerate([[1,2]],1,3),RangeError);
  assert.throws(()=>m.enumerate([[1,2]],1,-1),RangeError);
  assert.throws(()=>m.lpBound([[1,2]],-1),RangeError);
});
