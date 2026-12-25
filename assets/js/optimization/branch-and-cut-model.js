/* OPT-012: exact branch-and-cut on the bounded two-integer teaching model. */
(function(root,factory){
  const api=factory();
  if(typeof module==='object'&&module.exports) module.exports=api;
  else root.OptimizationBranchAndCut=api;
})(typeof globalThis!=='undefined'?globalThis:this,function(){
  'use strict';
  const better=(a,b,s)=>s==='max'?a>b:a<b;
  const policies=['none','capacity','variable','delivery','local','all'];
  function validate({B,D2,sense,order,policy}){
    if(!Number.isInteger(B)||B<0||B>12||!Number.isInteger(D2)||D2<0||D2>16||
      !['max','min'].includes(sense)||!['left','right'].includes(order)||!policies.includes(policy))
      throw new RangeError('Invalid teaching settings');
  }
  function lines(B,D2,box,cuts){
    const [lx,ux,ly,uy]=box;
    return [[-1,0,-6*lx],[1,0,6*ux],[0,-1,-6*ly],[0,1,6*uy],
      [2,1,6*B],[1,2,6*B],[-1,-1,-3*D2],...cuts.map(c=>[c.a,c.b,6*c.r])];
  }
  function relaxation(B,D2,box,cuts,sense){
    const rows=lines(B,D2,box,cuts), vertices=[], seen=new Set();
    let best=null;
    for(let i=0;i<rows.length;i++)for(let j=i+1;j<rows.length;j++){
      const [a,b,c]=rows[i],[d,e,f]=rows[j],det=a*e-b*d;
      if(!det)continue;
      const X=(c*e-b*f)/det||0,Y=(a*f-c*d)/det||0;
      if(!Number.isInteger(X)||!Number.isInteger(Y))throw new Error('Unexpected lattice denominator');
      if(!rows.every(([p,q,r])=>p*X+q*Y<=r))continue;
      const z=3*X+2*Y,key=X+','+Y;
      if(!seen.has(key)){seen.add(key);vertices.push({X,Y});}
      if(!best||better(z,best.z,sense)||(z===best.z&&(X<best.X||(X===best.X&&Y<best.Y))))best={X,Y,z};
    }
    return {best,vertices};
  }
  function candidates(B,D2,box,policy){
    const [lx,ux,ly,uy]=box, out=[];
    if(policy==='capacity'||policy==='all')out.push({id:'capacity',a:1,b:1,r:Math.floor(2*B/3),scope:'global',label:'x + y ≤ '+Math.floor(2*B/3),
      proof:'Add both resource rows: 3(x+y) ≤ 2B. Round down the integer sum.'});
    if(policy==='delivery'||policy==='all')out.push({id:'delivery',a:-1,b:-1,r:-Math.ceil(D2/2),scope:'global',label:'x + y ≥ '+Math.ceil(D2/2),
      proof:'The required total is D; the integer sum must be at least ceil(D).'});
    if(policy==='variable'||policy==='all'){
      const u=Math.floor((B-ly)/2),v=Math.floor((B-lx)/2);
      out.push({id:'x-cap',a:1,b:0,r:u,scope:ly===0?'global':'local',label:'x ≤ '+u,
        proof:'2x+y ≤ B and y ≥ '+ly+' imply x ≤ (B−'+ly+')/2. Round down.'},
        {id:'y-cap',a:0,b:1,r:v,scope:lx===0?'global':'local',label:'y ≤ '+v,
        proof:'x+2y ≤ B and x ≥ '+lx+' imply y ≤ (B−'+lx+')/2. Round down.'});
    }
    if(policy==='local'||policy==='all'){
      const l=Math.ceil(D2/2-uy), k=Math.ceil(D2/2-ux);
      out.push({id:'x-delivery',a:-1,b:0,r:-l,scope:uy===B?'global':'local',label:'x ≥ '+l,
        proof:'x+y ≥ D and y ≤ '+uy+' imply x ≥ D−'+uy+'. Round up.'},
        {id:'y-delivery',a:0,b:-1,r:-k,scope:ux===B?'global':'local',label:'y ≥ '+k,
        proof:'x+y ≥ D and x ≤ '+ux+' imply y ≥ D−'+ux+'. Round up.'});
    }
    return out;
  }
  const violated=(c,p)=>c.a*p.X+c.b*p.Y>6*c.r;
  function solve(settings){
    validate(settings);
    const {B,D2,sense,order,policy}=settings;
    let nextId=2, incumbent=null, solved=0, lpSolves=0, cutCount=0;
    const stack=[{id:1,parent:null,edge:'Root',box:[0,B,0,B],cuts:[],inherited:null}], events=[], nodes=[];
    function record(event,current){
      const frontier=current?[current,...stack.slice().reverse()]:stack.slice().reverse();
      const values=frontier.map(n=>n.inherited).filter(v=>v!==null);
      if(incumbent)values.push(incumbent.z);
      const global=frontier.some(n=>n.inherited===null)&&current?null:
        (values.length?(sense==='max'?Math.max(...values):Math.min(...values)):null);
      events.push({...event,incumbent,frontier,global,solved,lpSolves,cutCount,
        terminal:!frontier.length?(incumbent?'optimal':'infeasible'):null});
    }
    while(stack.length){
      const node=stack.pop(), cuts=node.cuts.slice();
      let lp=relaxation(B,D2,node.box,cuts,sense);lpSolves++;
      // Separate only violated valid inequalities; reoptimize after each cut.
      // If incumbent already dominates this relaxation, no separation is needed.
      while(lp.best&&!(incumbent&&!better(lp.best.z,incumbent.z,sense))&&
        (lp.best.X%6!==0||lp.best.Y%6!==0)){
        const cut=candidates(B,D2,node.box,policy).find(c=>violated(c,lp.best));
        if(!cut)break;
        const before=lp, priorCuts=cuts.slice();
        cuts.push(cut);cutCount++;lp=relaxation(B,D2,node.box,cuts,sense);lpSolves++;
        const active={...node,cuts:cuts.slice(),inherited:lp.best?lp.best.z:before.best.z};
        // If reoptimization proves LP infeasible, close on the next explicit event.
        // Before that decision the prior finite bound is still valid (albeit vacuous).
        record({type:'cut',node:active,cut,priorCuts,before,after:lp,
          reason:'Violated '+cut.scope+' cut '+cut.label+'; re-solved the LP.'},active);
      }
      const bound=lp.best?lp.best.z:null;
      let status,reason,children=[];
      if(!lp.best){status='infeasible';reason='LP infeasible: no integer point in this node.';}
      else if(incumbent&&!better(bound,incumbent.z,sense)){status='bound';reason='LP bound cannot improve the incumbent.';}
      else if(lp.best.X%6===0&&lp.best.Y%6===0){
        status='integer';incumbent={...lp.best,node:node.id};reason='Integral LP optimizer: update incumbent and close.';
      }else{
        status='branched';const k=lp.best.X%6!==0?0:2,axis=k===0?'x':'y';
        const n=(k===0?lp.best.X:lp.best.Y)/6,lo=Math.floor(n),hi=Math.ceil(n);
        const left=node.box.slice(),right=node.box.slice();left[k+1]=lo;right[k]=hi;
        children=[{id:nextId++,parent:node.id,edge:axis+' ≤ '+lo,box:left,cuts:cuts.slice(),inherited:bound},
          {id:nextId++,parent:node.id,edge:axis+' ≥ '+hi,box:right,cuts:cuts.slice(),inherited:bound}];
        stack.push(...(order==='left'?[children[1],children[0]]:children));
        reason='No selected violated cut remains; branch on fractional '+axis+': '+children[0].edge+' or '+children[1].edge+'.';
      }
      solved++;
      const closed={...node,cuts:cuts.slice(),lp,bound,status,reason,children:children.map(c=>c.id)};
      nodes.push(closed);
      record({type:'node',node:closed,before:lp,after:lp,reason},null);
    }
    return {settings,events,nodes,incumbent,solved,lpSolves,cutCount};
  }
  function fraction(n){
    if(n===null||n===undefined)return 'Not available';
    const d=[6,3,2,1].find(k=>n%k===0);
    return d===6?String(n/6):(n/d)+'/'+(6/d);
  }
  function integerPoints(B,D2,box,cuts){
    const rows=lines(B,D2,box,cuts), out=[];
    for(let X=6*box[0];X<=6*box[1];X+=6)for(let Y=6*box[2];Y<=6*box[3];Y+=6)
      if(rows.every(([a,b,c])=>a*X+b*Y<=c))out.push({X,Y});
    return out;
  }
  return {solve,relaxation,candidates,violated,fraction,integerPoints};
});
