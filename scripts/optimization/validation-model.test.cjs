'use strict';
const test=require('node:test'),assert=require('node:assert/strict');
const m=require('../../assets/js/optimization/validation-model.js'),base=m.DEFAULTS;
// Independent closed-form oracle: derive interval bounds and use the sign of
// the margin; never enumerate candidates or call production audit/solve.
function oracle(s,declared){
  if(!declared && s.units==='mismatch')return {valid:false,feasible:null,optimizers:[],value:null};
  const lower=declared||s.minimumOn?s.minimum:0;
  const upper=Math.min(12,Math.floor(2*s.time),declared||s.demandOn?s.demand:12);
  if(lower>upper)return {valid:true,feasible:[],optimizers:[],value:null};
  const feasible=Array.from({length:upper-lower+1},(_,i)=>lower+i),margin=s.price-s.cost;
  const optimizers=margin>0?[upper]:margin<0?[lower]:feasible;
  return {valid:true,feasible,optimizers,value:margin===0||optimizers[0]===0?0:margin*optimizers[0]};
}
test('default model and declared policy share an exactly certified optimum',()=>{
  const r=m.analyze(base);
  assert.deepEqual(r.encoded.feasible,[2,3,4]);assert.deepEqual(r.encoded.optimizers,[4]);assert.equal(r.encoded.value,20);
  assert.deepEqual(r.reference,r.encoded);assert.equal(r.equivalent,true);assert.deepEqual(r.extraDecisions,[]);
  assert.equal(m.audit(4,base).feasible,true);assert.equal(r.optimalAudits[0].feasible,true);
  assert.equal(5*4,20);assert.ok(r.reference.feasible.every(n=>n<=4));
});
test('79,092 sampled formulations agree with independent bounds/sign certificates and policy checks',()=>{
  let count=0;
  for(let time=0;time<=6;time+=0.5)for(let demand=0;demand<=12;demand++)for(let minimum=0;minimum<=12;minimum++)
    for(let flags=0;flags<4;flags++)for(const units of m.UNITS)for(const price of [0,7,12]){
      const s={time,demand,minimum,price,cost:7,demandOn:Boolean(flags&1),minimumOn:Boolean(flags&2),units},r=m.analyze(s);
      for(const [name,declared] of [['encoded',false],['reference',true]]){
        const expected=oracle(s,declared),actual=r[name];
        assert.equal(actual.valid,expected.valid);assert.equal(actual.value,expected.value,JSON.stringify(s));
        assert.deepEqual(actual.feasible,expected.feasible);assert.deepEqual(actual.optimizers,expected.optimizers);
      }
      const pass=n=>Number.isInteger(n)&&n>=0&&n<=12&&n<=2*time&&n<=demand&&n>=minimum;
      for(const n of [0,2,4,6,12,2.5])assert.equal(m.audit(n,s).feasible,pass(n));
      if(r.encoded.valid)assert.deepEqual(r.extraDecisions,r.encoded.feasible.filter(n=>!pass(n)));
      count++;
    }
  assert.equal(count,79092);
});
test('hours and minutes are equivalent; invalid dimensions are not reported as infeasibility',()=>{
  const hours=m.analyze(base),minutes=m.analyze({...base,units:'minutes'}),bad=m.analyze({...base,units:'mismatch'});
  assert.deepEqual(hours.encoded,minutes.encoded);assert.deepEqual(hours.reference,minutes.reference);
  assert.equal(bad.encoded.status,'Invalid units');assert.equal(bad.encoded.feasible,null);assert.equal(bad.encoded.value,null);
  assert.equal(bad.equivalent,null);assert.deepEqual(bad.reference,hours.reference);assert.equal(m.audit(4,{...base,units:'mismatch'}).feasible,true);
});
test('missing demand/minimum and a matching answer are detected independently of solver success',()=>{
  const demand=m.analyze({...base,demandOn:false});
  assert.equal(demand.encoded.value,30);assert.deepEqual(demand.encoded.optimizers,[6]);
  assert.equal(demand.optimalAudits[0].checks.demand,false);assert.deepEqual(demand.extraDecisions,[5,6]);
  const hidden=m.analyze({...base,minimumOn:false});
  assert.deepEqual(hidden.encoded.optimizers,hidden.reference.optimizers);assert.equal(hidden.equivalent,false);
  assert.deepEqual(hidden.extraDecisions,[0,1]);assert.equal(hidden.coverage.find(c=>c.id==='minimum').explicit,false);
  const loss=m.analyze({...base,price:5,minimumOn:false});
  assert.deepEqual(loss.encoded.optimizers,[0]);assert.equal(loss.reference.value,-4);assert.equal(loss.optimalAudits[0].checks.minimum,false);
  const redundant=m.analyze({...base,time:1,demandOn:false});
  assert.equal(redundant.equivalent,true);assert.equal(redundant.coverage.find(c=>c.id==='demand').implied,true);
});
test('conflicting requirements have direct witnesses; dropping a rule changes the question',()=>{
  const demand=m.analyze({...base,minimum:5});
  assert.equal(demand.reference.status,'Infeasible');assert.equal(demand.reference.value,null);
  assert.equal(demand.conflicts.length,1);assert.match(demand.conflicts[0],/exceeds demand/);
  const time=m.analyze({...base,minimum:7,demand:10});
  assert.match(time.conflicts[0],/210 minutes.*180/);
  const broken=m.analyze({...base,minimum:5,minimumOn:false});
  assert.equal(broken.encoded.status,'Optimal');assert.equal(broken.reference.status,'Infeasible');
  assert.ok(broken.optimalAudits.every(p=>!p.feasible));
});
test('negative/zero margins preserve requirements and all ties; sensitivity stays hypothetical',()=>{
  const negative=m.analyze({...base,price:5});assert.equal(negative.encoded.value,-4);assert.deepEqual(negative.encoded.optimizers,[2]);
  const tied=m.analyze({...base,price:7});assert.deepEqual(tied.encoded.optimizers,[2,3,4]);assert.equal(tied.encoded.value,0);
  const mixedAudit=m.analyze({...base,price:7,minimumOn:false});assert.deepEqual(mixedAudit.encoded.optimizers,[0,1,2,3,4]);
  assert.equal(mixedAudit.optimalAudits.filter(p=>p.feasible).length,3);
  assert.deepEqual(m.analyze(base).scenarios.map(s=>s.result.value),[20,20,30,10]);
  assert.deepEqual(m.analyze({...base,units:'mismatch',demandOn:false}).scenarios.map(s=>s.result.value),[20,20,30,10]);
  const zero=m.analyze({...base,time:0,demand:0,minimum:0,price:5});assert.deepEqual(zero.reference.optimizers,[0]);assert.equal(zero.reference.value,0);
});
test('malformed types/ranges are rejected and candidate domain checks remain distinct',()=>{
  for(const bad of [{time:0.25},{demand:13},{minimum:-1},{price:21},{cost:'7'},{demandOn:1},{units:'seconds'}])assert.throws(()=>m.analyze({...base,...bad}));
  assert.throws(()=>m.analyze(null));for(const bad of [NaN,Infinity,'4',undefined])assert.throws(()=>m.audit(bad,base));
  assert.equal(m.audit(2.5,base).checks.domain,false);assert.equal(m.audit(13,base).checks.domain,false);
});
test('results are deterministic and immutable without changing caller settings',()=>{
  const s={...base},r=m.analyze(s);assert.deepEqual(s,base);assert.deepEqual(r,m.analyze(s));
  assert.throws(()=>{r.encoded.optimizers.push(5);},TypeError);
  assert.throws(()=>{r.coverage[0].status='changed';},TypeError);
  assert.throws(()=>{r.scenarios[0].result.feasible.push(5);},TypeError);
});
