'use strict';
const test=require('node:test'), assert=require('node:assert/strict');
const m=require('../../assets/js/optimization/branch-and-bound-model.js');
const settings={B:7,D2:7,sense:'max',order:'right',tighten:false};
const feasible=(X,Y,B,D2,[lx,ux,ly,uy])=>X>=6*lx&&X<=6*ux&&Y>=6*ly&&Y<=6*uy&&2*X+Y<=6*B&&X+2*Y<=6*B&&X+Y>=3*D2;
function oracle(B,D2,box,sense,stride) {
 let best=null, points=[];
 for(let X=6*box[0];X<=6*box[1];X+=stride)for(let Y=6*box[2];Y<=6*box[3];Y+=stride){
  if(!feasible(X,Y,B,D2,box))continue;const z=3*X+2*Y;points.push([X,Y,z]);
  if(!best||(sense==='max'?z>best.z:z<best.z))best={X,Y,z};
 }
 return {best,points};
}
test('default exact trace and reversed order, both senses and rounded bounds',()=>{
 const t=m.solve(settings).steps;
 assert.deepEqual(t.map(s=>[s.node.id,s.node.status,s.node.bound,s.global]),[[1,'branched',70,70],[3,'integer',66,70],[2,'bound',66,66]]);
 assert.deepEqual(t.at(-1).incumbent,{X:18,Y:6,z:66,node:3});
 const min=m.solve({...settings,sense:'min'}).steps;
 assert.equal(min.length,9);assert.equal(min.at(-1).incumbent.z,54);assert.equal(min[0].node.bound,42);
 assert.ok(m.solve({...settings,order:'left'}).steps.length>3);
 assert.equal(m.solve({...settings,tighten:true}).steps[0].node.bound,66);
});
test('root integral, zero, empty LP and LP-only integer infeasible are distinct',()=>{
 for(const [B,D2,terminal,z,count] of [[6,8,'optimal',60,1],[0,0,'optimal',0,1],[7,10,'infeasible',null,1],[7,9,'infeasible',null,null]]){
  const trace=m.solve({...settings,B,D2}).steps,last=trace.at(-1);
  assert.equal(last.terminal,terminal);assert.equal(last.incumbent?.z??null,z);
  if(count)assert.equal(trace.length,count);else assert.ok(trace.length>1&&trace[0].node.lp);
 }
});
test('all 1,768 settings: node LP, partition, incumbent, pruning, frontier and terminal certificate match independent lattice/integer oracle',()=>{
 let visited=0;
 for(let B=0;B<=12;B++)for(let D2=0;D2<=16;D2++)for(const sense of ['max','min']) {
  const root=[0,B,0,B], exact=oracle(B,D2,root,sense,6).best;
  const improves=(a,b)=>sense==='max'?a>b:a<b;
  for(const order of ['left','right'])for(const tighten of [false,true]){
   const t=m.solve({B,D2,sense,order,tighten}), seen=new Set(); let previous=null;
   let open=[{id:1,box:root,inherited:null}];
   for(const s of t.steps){
    const n=s.node, first=open.shift();assert.equal(n.id,first.id);assert.deepEqual(n.box,first.box);assert.equal(n.inherited,first.inherited);
    assert.ok(!seen.has(n.id));seen.add(n.id);
    const lp=oracle(B,D2,n.box,sense,1).best, integer=oracle(B,D2,n.box,sense,6);
    assert.deepEqual(n.lp,lp);
    if(lp){
     const bound=tighten?6*(sense==='max'?Math.floor(lp.z/6):Math.ceil(lp.z/6)):lp.z;
     assert.equal(n.bound,bound);
     if(integer.best) assert.ok(!improves(integer.best.z,bound));
     if(n.inherited!==null)assert.ok(!improves(bound,n.inherited));
    }
    if(n.status==='branched'){
     const children=t.nodes.filter(c=>c.parent===n.id).sort((a,b)=>a.id-b.id);
     assert.equal(children.length,2);assert.deepEqual(children.map(c=>c.id),n.children);
     for(const [X,Y] of integer.points)assert.equal(children.filter(c=>feasible(X,Y,B,D2,c.box)).length,1);
     for(const c of children) {assert.notDeepEqual(c.box,n.box);assert.equal(c.inherited,n.bound);}
     open.unshift(...(order==='left'?children:children.slice().reverse()));
    }else if(n.status==='infeasible'){assert.equal(lp,null);assert.equal(integer.best,null);}
    else if(n.status==='bound'){assert.ok(previous);assert.ok(!improves(n.bound,previous.z));if(integer.best)assert.ok(!improves(integer.best.z,previous.z));}
    else {assert.equal(n.status,'integer');assert.equal(lp.X%6,0);assert.equal(lp.Y%6,0);assert.equal(integer.best.z,lp.z);assert.equal(s.incumbent.z,lp.z);}
    if(s.incumbent){
     const i=s.incumbent;assert.ok(feasible(i.X,i.Y,B,D2,root));assert.equal(i.X%6,0);assert.equal(i.Y%6,0);
     assert.equal(i.z,3*i.X+2*i.Y); if(previous)assert.ok(!improves(previous.z,i.z));
     assert.ok(exact&&!improves(i.z,exact.z));
    }else assert.equal(previous,null);
    assert.deepEqual(s.frontier.map(c=>c.id),open.map(c=>c.id));
    for(const c of s.frontier){const q=oracle(B,D2,c.box,sense,6).best;if(q)assert.ok(!improves(q.z,c.inherited));}
    const bounds=[...open.map(c=>c.inherited),...(s.incumbent?[s.incumbent.z]:[])];
    assert.equal(s.global,bounds.length?(sense==='max'?Math.max(...bounds):Math.min(...bounds)):null);
    if(exact)assert.ok(s.global!==null&&!improves(exact.z,s.global));
    assert.equal(s.terminal,open.length?null:(s.incumbent?'optimal':'infeasible'));
    previous=s.incumbent;visited++;
   }
   const last=t.steps.at(-1);assert.equal(last.terminal,exact?'optimal':'infeasible');assert.equal(last.incumbent?.z??null,exact?.z??null);assert.equal(last.global,exact?.z??null);
  }
 }
 console.log('Verified '+visited+' processed nodes across 1,768 settings.');
});
test('invalid settings rejected and exact fractions displayed',()=>{
 for(const change of [{B:-1},{D2:17},{B:2.2},{sense:'other'},{order:'other'},{tighten:1}])assert.throws(()=>m.solve({...settings,...change}),RangeError);
 assert.deepEqual([null,0,70,45,21,66].map(m.fraction),['Not available','0','35/3','15/2','7/2','11']);
});
