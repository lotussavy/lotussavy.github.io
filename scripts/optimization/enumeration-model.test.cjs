'use strict';
const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs');
const m=require('../../assets/js/optimization/enumeration-model.js');
// Independent fixtures and capacity-state recurrence, not bit-rank generation.
const data=[[2,3],[3,4],[4,5],[5,8],[6,9],[7,10],[8,11],[9,12]];
function oracle(n,cap,required){
  let states=new Map([[0,{count:1,value:0,ties:['']}]]);
  for(const [w,v] of data.slice(0,n)){
    const next=new Map();
    function insert(weight,count,value,ties){
      if(weight>cap)return;
      const old=next.get(weight);
      if(!old){next.set(weight,{count,value,ties});return;}
      old.count+=count;
      if(value>old.value){old.value=value;old.ties=ties;}
      else if(value===old.value)old.ties.push(...ties);
    }
    for(const [weight,s] of states){
      insert(weight,s.count,s.value,s.ties.map(x=>x+'0'));
      insert(weight+w,s.count,s.value+v,s.ties.map(x=>x+'1'));
    }
    states=next;
  }
  const feasible=[...states].filter(([w])=>!required||w>0);
  const count=feasible.reduce((a,[,s])=>a+s.count,0);
  const value=feasible.length?Math.max(...feasible.map(([,s])=>s.value)):null;
  return {count,value,ties:feasible.filter(([,s])=>s.value===value).flatMap(([,s])=>s.ties).sort()};
}
function cartesian(n){let a=[''];for(let i=0;i<n;i++)a=a.flatMap(x=>[x+'0',x+'1']);return a;}

test('exact candidate counts and next-size multipliers cover 549 settings, including empty spaces and large integers',()=>{
  for(let n=0;n<=60;n++)for(let d=2;d<=10;d++){
    const r=m.counts(n,d);let binary=1n,assignments=1n,factorial=1n;
    for(let j=0;j<n;j++){binary*=2n;assignments*=BigInt(d);factorial*=BigInt(j+1);}
    assert.deepEqual([r.binary,r.assignments,r.permutations],[binary,assignments,factorial]);
    assert.deepEqual(r.nextMultipliers,{binary:2n,assignments:BigInt(d),permutations:BigInt(n+1)});
  }
  assert.equal(m.counts(60,10).binary,1152921504606846976n);
  assert.deepEqual([m.counts(0,3).binary,m.counts(0,3).assignments,m.counts(0,3).permutations],[1n,1n,1n]);
});

test('original default has 16 candidates, nine feasible and the certified unique optimizer A,D',()=>{
  assert.deepEqual(m.ITEMS.map(x=>[x.weight,x.value]),data);
  const r=m.search({},16);
  assert.equal(r.status,'Optimal');assert.equal(r.feasible,9);assert.equal(r.rejected,7);assert.equal(r.value,11);
  assert.deepEqual(r.ties,['1001']);assert.match(r.certificate,/Every assignment checked/);
  assert.deepEqual(m.candidate(9,{}).projects,['A','D']);assert.equal(m.candidate(9,{}).weight,7);
});

test('every binary assignment is covered once in either order and every rule is evaluated',()=>{
  for(let n=1;n<=8;n++)for(const order of ['ascending','descending']){
    const r=m.search({n,capacity:44,order},2**n),expected=cartesian(n);
    if(order==='descending')expected.reverse();
    assert.deepEqual(r.rows.map(q=>q.bits),expected);assert.equal(new Set(r.rows.map(q=>q.rank)).size,2**n);
    assert.equal(r.feasible,2**n);assert.equal(r.rows.length,r.total);
    for(const q of r.rows)assert.equal(q.capacityPass&&q.selectionPass,q.feasible);
  }
});

test('all 720 supported project/capacity/rule models and both orders match independent capacity DP including complete ties',()=>{
  let models=0;
  for(let n=1;n<=8;n++)for(let capacity=0;capacity<=44;capacity++)for(const required of [false,true]){
    const expected=oracle(n,capacity,required);models++;
    for(const order of ['ascending','descending']){
      const r=m.search({n,capacity,required,order},2**n);
      assert.equal(r.feasible,expected.count);assert.equal(r.value,expected.value);
      assert.deepEqual([...r.ties].sort(),expected.ties);
      assert.equal(r.status,expected.value===null?'Infeasible':'Optimal');
      assert.equal(r.remaining,0);assert.equal(r.complete,true);
    }
  }
  assert.equal(models,720);
});

test('8,288 partial/complete records match independent Cartesian prefixes with monotone incumbents and honest certificates',()=>{
  let records=0;
  for(let n=1;n<=8;n++)for(const capacity of [0,6,7,44])for(const required of [false,true])for(const order of ['ascending','descending']){
    const candidates=cartesian(n);if(order==='descending')candidates.reverse();
    let value=null,ties=[],found=0;
    for(let k=0;k<=candidates.length;k++){
      if(k){
        const bits=candidates[k-1],selected=[...bits].map(Number);
        const weight=selected.reduce((a,b,i)=>a+b*data[i][0],0),score=selected.reduce((a,b,i)=>a+b*data[i][1],0);
        if(weight<=capacity&&(!required||selected.some(Boolean))){found++;if(value===null||score>value){value=score;ties=[bits];}else if(score===value)ties.push(bits);}
      }
      const r=m.search({n,capacity,required,order},k);records++;
      assert.equal(r.value,value);assert.equal(r.feasible,found);assert.deepEqual(r.ties,ties);
      assert.deepEqual(r.rows.map(q=>q.bits),candidates.slice(0,k));
      assert.equal(r.complete,k===2**n);assert.equal(r.remaining,2**n-k);
      if(!r.complete)assert.match(r.certificate,/No global certificate/);
    }
  }
  assert.equal(records,8288);
});

test('a matching optimum, a missing incumbent, zero and full tied optima have distinct states',()=>{
  assert.equal(m.search({},8).value,9);assert.equal(m.search({},8).feasible,5);
  assert.equal(m.search({},10).value,11);assert.equal(m.search({},10).status,'Incomplete');
  assert.equal(m.search({order:'descending'},1).value,null);assert.equal(m.search({order:'descending'},1).status,'Incomplete');
  assert.deepEqual(m.search({capacity:6},16).ties,['0001','1010']);
  assert.equal(m.search({capacity:0},16).value,0);assert.equal(m.search({capacity:0,required:true},16).value,null);
  assert.equal(m.search({capacity:0,required:true},8).status,'Incomplete');assert.equal(m.search({capacity:0,required:true},16).status,'Infeasible');
});

test('unsupported inputs are rejected and all returned data are immutable',()=>{
  for(const x of [NaN,Infinity,1.5,-1,61,'4',true])assert.throws(()=>m.counts(x,3));
  for(const x of [1,11,2.5,'3',null])assert.throws(()=>m.counts(4,x));
  for(const s of [null,[],{n:0},{n:9},{capacity:-1},{capacity:45},{capacity:'7'},{required:1},{order:'random'},{extra:1}])assert.throws(()=>m.search(s,0));
  for(const k of [-1,17,1.2,'4',NaN])assert.throws(()=>m.search({},k));
  assert.throws(()=>m.candidate(16,{}));
  const input={n:4,capacity:6},before=JSON.stringify(input),r=m.search(input,16);
  assert.equal(JSON.stringify(input),before);
  assert.throws(()=>r.ties.push('bad'));assert.throws(()=>{r.rows[0].best=8;});assert.throws(()=>{m.ITEMS[0].weight=9;});
});

test('displayed Python is exactly the downloadable source and all five assessments exist',()=>{
  const page=fs.readFileSync('optimization/learn/algorithms/enumeration-search-and-complexity.md','utf8');
  const source=fs.readFileSync('assets/code/optimization/opt009_example.py','utf8');
  assert.equal(page.match(/```python\n([\s\S]*?)```/)[1],source);
  assert.equal((page.match(/^## /gm)||[]).length,11);
  assert.equal((page.match(/<summary><strong>[1-5]\./g)||[]).length,5);
  assert.ok((page.match(/\\\\\(/g)||[]).length>=20);
});
