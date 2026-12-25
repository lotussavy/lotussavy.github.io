'use strict';
const test=require('node:test'),assert=require('node:assert/strict');
const m=require('../../assets/js/optimization/branch-and-cut-model.js'),bb=require('../../assets/js/optimization/branch-and-bound-model.js');
const base={B:7,D2:7,sense:'max',order:'right',policy:'capacity'};
const policies=['none','capacity','delivery','variable','local','all'];
const feasible=(X,Y,B,D2,[lx,ux,ly,uy],cuts=[])=>X>=6*lx&&X<=6*ux&&Y>=6*ly&&Y<=6*uy&&2*X+Y<=6*B&&X+2*Y<=6*B&&X+Y>=3*D2&&cuts.every(c=>c.a*X+c.b*Y<=6*c.r);
function oracle(B,D2,box,cuts,sense,stride){
 let best=null,points=[];
 for(let X=6*box[0];X<=6*box[1];X+=stride)for(let Y=6*box[2];Y<=6*box[3];Y+=stride){
  if(!feasible(X,Y,B,D2,box,cuts))continue;const z=3*X+2*Y;points.push([X,Y,z]);
  if(!best||(sense==='max'?z>best.z:z<best.z))best={X,Y,z};
 }
 return {best,points};
}
test('global capacity cut closes fractional root, no-cut matches OPT-011 and partial root still branches',()=>{
 const t=m.solve(base), e=t.events[0];assert.equal(e.type,'cut');assert.equal(e.cut.label,'x + y ≤ 4');assert.equal(e.cut.scope,'global');
 assert.equal(e.before.best.z,70);assert.equal(e.after.best.z,66);assert.equal(t.incumbent.z,66);assert.equal(t.solved,1);assert.equal(t.lpSolves,2);
 const plain=m.solve({...base,policy:'none'});assert.equal(plain.solved,3);assert.equal(plain.lpSolves,3);
 const partial=m.solve({...base,sense:'min',policy:'variable'});assert.equal(partial.events[0].after.best.z,45);assert.equal(partial.solved,7);assert.equal(partial.lpSolves,8);assert.equal(partial.incumbent.z,54);
});
test('local cuts occur after branching and are never transferred to an unrelated subtree',()=>{
 const t=m.solve({...base,sense:'min',policy:'local'}),cuts=t.events.filter(e=>e.type==='cut');
 assert.equal(t.solved,5);assert.equal(t.lpSolves,7);assert.equal(t.cutCount,2);assert.equal(t.incumbent.z,54);
 assert.deepEqual(cuts.map(e=>[e.node.id,e.cut.scope,e.cut.label,e.before.best.z,e.after.best.z]),[[2,'local','x ≥ 1',45,48],[4,'local','x ≥ 2',51,54]]);
 assert.equal(feasible(6,18,7,7,[0,7,0,7]),true);
 assert.equal(cuts[1].cut.a*6+cuts[1].cut.b*18<=6*cuts[1].cut.r,false);
});
test('valid cut infeasibility, empty root, integral root and zero have honest terminal status',()=>{
 const lpOnly=m.solve({...base,D2:9});assert.equal(lpOnly.events[0].type,'cut');assert.ok(lpOnly.events[0].before.best);assert.equal(lpOnly.events[0].after.best,null);assert.equal(lpOnly.events.at(-1).terminal,'infeasible');
 const empty=m.solve({...base,D2:10});assert.equal(empty.cutCount,0);assert.equal(empty.lpSolves,1);assert.equal(empty.events.at(-1).terminal,'infeasible');
 for(const [B,D2,z] of [[6,8,60],[0,0,0]]){const t=m.solve({...base,B,D2});assert.equal(t.cutCount,0);assert.equal(t.lpSolves,1);assert.equal(t.incumbent.z,z);}
});
test('all 5,304 configurations: independent exact LP and integer oracles prove every cut, node and certificate',()=>{
 let events=0,cuts=0,local=0;
 for(let B=0;B<=12;B++)for(let D2=0;D2<=16;D2++)for(const sense of ['max','min']){
  const box=[0,B,0,B],exact=oracle(B,D2,box,[],sense,6).best,improves=(a,b)=>sense==='max'?a>b:a<b;
  for(const order of ['left','right'])for(const policy of policies){
   const t=m.solve({B,D2,sense,order,policy}),seen=new Map(),done=new Set();
   let active=[{id:1,box,cuts:[],inherited:null}],previous=null,processed=0,lpSolves=0,cutCount=0,solvedCurrent=false;
   for(const e of t.events){
    const n=e.node,old=active[0];assert.equal(n.id,old.id);assert.deepEqual(n.box,old.box);
    if(!solvedCurrent){lpSolves++;solvedCurrent=true;}
    const expected=oracle(B,D2,n.box,e.type==='cut'?e.priorCuts:n.cuts,sense,1).best;
    assert.deepEqual(e.before.best,expected);
    assert.deepEqual(e.after.best,oracle(B,D2,n.box,n.cuts,sense,1).best);
    const original=oracle(B,D2,n.box,[],sense,6);
    const cutIP=oracle(B,D2,n.box,n.cuts,sense,6);
    assert.deepEqual(cutIP.points,original.points);
    if(e.type==='cut'){
     assert.deepEqual(e.priorCuts,old.cuts);assert.deepEqual(n.cuts,[...old.cuts,e.cut]);
     assert.ok(m.violated(e.cut,e.before.best));assert.ok(original.points.every(([X,Y])=>!m.violated(e.cut,{X,Y})));
     if(e.cut.scope==='global')assert.ok(oracle(B,D2,box,[],sense,6).points.every(([X,Y])=>!m.violated(e.cut,{X,Y})));
     else local++;
     if(e.after.best)assert.ok(!improves(e.after.best.z,e.before.best.z));
     const b=e.after.best?.z??e.before.best.z;
     if(old.inherited!==null)assert.ok(!improves(b,old.inherited));
     active[0]={...n,inherited:b};lpSolves++;cuts++;cutCount++;
    }else{
     assert.deepEqual(n.cuts,old.cuts);assert.ok(!done.has(n.id));done.add(n.id);processed++;solvedCurrent=false;
     if(n.lp.best&&old.inherited!==null)assert.ok(!improves(n.lp.best.z,old.inherited));
     active.shift();seen.set(n.id,n);
     if(n.status==='branched'){
      const children=t.nodes.filter(c=>c.parent===n.id).sort((a,b)=>a.id-b.id);
      assert.equal(children.length,2);assert.deepEqual(children.map(c=>c.id),n.children);
      for(const c of children)assert.deepEqual(c.cuts.slice(0,n.cuts.length),n.cuts);
      for(const [X,Y] of original.points)assert.equal(children.filter(c=>feasible(X,Y,B,D2,c.box)).length,1);
      const open=children.map(c=>({id:c.id,box:c.box,cuts:n.cuts,inherited:n.bound}));
      active.unshift(...(order==='left'?open:open.reverse()));
     }else if(n.status==='infeasible'){assert.equal(original.best,null);assert.equal(n.lp.best,null);}
     else if(n.status==='bound'){assert.ok(previous&&!improves(n.bound,previous.z));if(original.best)assert.ok(!improves(original.best.z,previous.z));}
     else {assert.equal(n.status,'integer');assert.equal(n.lp.best.X%6,0);assert.equal(n.lp.best.Y%6,0);assert.equal(n.lp.best.z,original.best.z);assert.equal(e.incumbent.z,n.lp.best.z);}
    }
    if(e.incumbent){const p=e.incumbent;assert.ok(feasible(p.X,p.Y,B,D2,box));assert.equal(p.X%6,0);assert.equal(p.Y%6,0);assert.equal(p.z,3*p.X+2*p.Y);if(previous)assert.ok(!improves(previous.z,p.z));assert.ok(exact&&!improves(p.z,exact.z));}else assert.equal(previous,null);
    assert.deepEqual(e.frontier.map(n=>[n.id,n.inherited]),active.map(n=>[n.id,n.inherited]));
    const bounds=[...active.map(n=>n.inherited),...(e.incumbent?[e.incumbent.z]:[])];
    assert.equal(e.global,bounds.length?(sense==='max'?Math.max(...bounds):Math.min(...bounds)):null);
    if(exact)assert.ok(e.global!==null&&!improves(exact.z,e.global));
    assert.equal(e.solved,processed);assert.equal(e.lpSolves,lpSolves);assert.equal(e.cutCount,cutCount);
    previous=e.incumbent;events++;
   }
   assert.equal(t.events.at(-1).terminal,exact?'optimal':'infeasible');assert.equal(t.incumbent?.z??null,exact?.z??null);assert.equal(t.events.at(-1).global,exact?.z??null);
   if(policy==='none'){const plain=bb.solve({B,D2,sense,order,tighten:false});assert.deepEqual(t.nodes.map(n=>[n.id,n.status,n.bound]),plain.nodes.map(n=>[n.id,n.status,n.bound]));}
  }
 }
 assert.ok(local>0);console.log('Verified '+events+' events, '+cuts+' cuts ('+local+' local) across 5,304 settings.');
});
test('input validation and exact fractions',()=>{
 for(const bad of [{B:-1},{D2:17},{B:2.5},{sense:'other'},{order:'other'},{policy:'invalid'}])assert.throws(()=>m.solve({...base,...bad}),RangeError);
 assert.deepEqual([null,0,70,45,48,54].map(m.fraction),['Not available','0','35/3','15/2','8','9']);
});
