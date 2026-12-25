/* OPT-013: original bounded 0–1 project selection, deterministic traces. */
(function(root,factory){
  const api=factory();
  if(typeof module==='object'&&module.exports)module.exports=api;
  else root.OptimizationHeuristics=api;
})(typeof globalThis!=='undefined'?globalThis:this,function(){
  'use strict';
  const presets=Object.freeze({
    trap:[[6,14],[5,11],[5,11],[3,4],[2,2],[1,1]],
    improve:[[6,16],[3,7],[4,9],[5,10],[5,10],[7,15]],
    coincide:[[6,15],[7,14],[8,13],[9,12],[10,10],[11,9]],
    ties:[[2,4],[2,4],[4,8],[4,8],[6,12],[6,12]],
    zero:[[1,0],[2,0],[3,0],[4,0],[5,0],[6,0]]
  });
  for(const rows of Object.values(presets)){rows.forEach(Object.freeze);Object.freeze(rows);}
  const policies=['density','benefit','lightest'];
  function validate(items,B){
    if(!Array.isArray(items)||items.length<1||items.length>10||!items.every(row=>Array.isArray(row)&&row.length===2&&Number.isInteger(row[0])&&row[0]>0&&row[0]<=100&&Number.isInteger(row[1])&&row[1]>=0&&row[1]<=1000)||!Number.isInteger(B)||B<0||B>1000)throw new RangeError('Invalid teaching instance');
  }
  function assess(items,mask){
    let weight=0,value=0;
    for(let i=0;i<items.length;i++)if(mask&(1<<i)){weight+=items[i][0];value+=items[i][1];}
    return {mask,weight,value};
  }
  const better=(a,b)=>a.value>b.value||(a.value===b.value&&a.mask<b.mask);
  function rank(items,policy){
    if(!policies.includes(policy))throw new RangeError('Unknown heuristic');
    return items.map((_,i)=>i).sort((i,j)=>{
      const [w,v]=items[i],[W,V]=items[j];
      return (policy==='density'?V*w-v*W:policy==='benefit'?V-v:w-W)||i-j;
    });
  }
  function lpBound(items,B){
    validate(items,B);
    let remaining=B,whole=0,num=0,den=1,parts=[];
    for(const i of rank(items,'density')){
      const [w,v]=items[i];
      if(v===0||remaining===0)break;
      const take=Math.min(w,remaining);
      parts.push({i,take,w,value:v});
      remaining-=take;
      if(take===w){whole+=v;continue;}
      num=whole*w+take*v;den=w;
      return {num,den,floor:Math.floor(num/den),parts};
    }
    return {num:whole,den:1,floor:whole,parts};
  }
  // Local neighborhood is all one-add and one-out/one-in moves. Dropping a
  // project alone cannot strictly improve a nonnegative benefit objective.
  function neighbors(items,mask){
    const candidates=[];
    for(let j=0;j<items.length;j++)if(!(mask&(1<<j))){
      candidates.push(mask|(1<<j));
      for(let i=0;i<items.length;i++)if(mask&(1<<i))candidates.push((mask^(1<<i))|(1<<j));
    }
    return candidates;
  }
  function heuristic(items,B,policy,improve){
    validate(items,B);
    if(typeof improve!=='boolean')throw new RangeError('Invalid local search option');
    let current=assess(items,0),greedy=[],local=[],neighborChecks=0;
    for(const i of rank(items,policy)){
      const trial=assess(items,current.mask|(1<<i)),accepted=trial.weight<=B&&items[i][1]>0;
      if(accepted)current=trial;
      greedy.push({i,accepted,reason:items[i][1]===0?'zero benefit':accepted?'fits':'exceeds capacity',plan:current});
    }
    const constructed=current;
    if(improve)while(true){
      const list=neighbors(items,current.mask);let next=current;
      for(const mask of list){
        const trial=assess(items,mask);
        if(trial.weight<=B&&trial.value>current.value&&better(trial,next))next=trial;
      }
      neighborChecks+=list.length;
      const changed=next.mask!==current.mask;
      local.push({from:current,to:next,checks:list.length,changed});
      current=next;
      if(!changed)break;
    }
    return {constructed,final:current,greedy,local,itemChecks:greedy.length,neighborChecks};
  }
  // No lookahead: examines only masks in the requested prefix. A seed must
  // be independently feasible. It does not change the exhaustive set.
  function enumerate(items,B,budget,seedMask=0){
    validate(items,B);
    const total=2**items.length;
    if(!Number.isInteger(budget)||budget<0||budget>total||!Number.isInteger(seedMask)||seedMask<0||seedMask>=total)throw new RangeError('Invalid search budget or seed');
    let best=assess(items,seedMask);
    if(best.weight>B)throw new RangeError('Infeasible seed');
    const initial=best,events=[];
    const lp=lpBound(items,B);
    for(let mask=0;mask<budget;mask++){
      const candidate=assess(items,mask),feasible=candidate.weight<=B,changed=feasible&&better(candidate,best);
      if(changed)best=candidate;
      events.push({candidate,feasible,changed,best});
    }
    const complete=budget===total,upper=complete?best.value:lp.floor;
    return {initial,best,events,budget,total,lp,upper,gap:upper-best.value,complete,certified:upper===best.value};
  }
  return {presets,policies,assess,rank,neighbors,lpBound,heuristic,enumerate};
});
