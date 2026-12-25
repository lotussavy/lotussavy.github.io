/* OPT-014: deterministic exact 0–1 knapsack search; no commercial solver logs. */
(function(root,factory){
  const api=factory();
  if(typeof module==='object'&&module.exports)module.exports=api;
  else root.OptimizationSolverLogs=api;
})(typeof globalThis!=='undefined'?globalThis:this,function(){
  'use strict';
  const presets={
    trap:[[6,14],[5,11],[5,11],[3,4],[2,2],[1,1]],
    coincide:[[6,15],[7,14],[8,13],[9,12],[10,10],[11,9]],
    zero:[[1,0],[2,0],[3,0],[4,0],[5,0],[6,0]]
  };
  // The gap formula is separate from any vendor's reported API attribute.
  function gaps(inc,bound,sense){
    if(!['min','max'].includes(sense))throw new RangeError('Invalid sense');
    if(inc===null||bound===null)return {absolute:null,relative:null};
    if(!Number.isSafeInteger(inc)||!Number.isSafeInteger(bound)||
       (sense==='max'?inc>bound:inc<bound))throw new RangeError('Invalid ordered bounds');
    const absolute=Math.abs(inc-bound);
    return {absolute,relative:inc===0?(absolute===0?0:Infinity):absolute/Math.abs(inc)};
  }
  function solve({items,capacity,sense,shift,warm}){
    if(!Array.isArray(items)||items.length<1||items.length>10||
       !items.every(p=>Array.isArray(p)&&p.length===2&&Number.isInteger(p[0])&&p[0]>0&&p[0]<=100&&Number.isInteger(p[1])&&p[1]>=0&&p[1]<=100)||
       !Number.isInteger(capacity)||capacity<0||capacity>1000||
       !Number.isInteger(shift)||Math.abs(shift)>1000||
       !['min','max'].includes(sense)||typeof warm!=='boolean')throw new RangeError('Invalid teaching settings');
    const sign=sense==='max'?1:-1,n=items.length;
    const rank=items.map((_,i)=>i).sort((i,j)=>items[j][1]*items[i][0]-items[i][1]*items[j][0]||i-j);
    let nextId=1, incumbent=null;
    if(warm){
      let weight=0,value=0,mask=0;
      for(const i of rank){const [w,v]=items[i];if(v>0&&weight+w<=capacity){weight+=w;value+=v;mask|=1<<i;}}
      incumbent={mask,weight,value};
    }
    // Bound in raw benefit units: fix the first k binary variables, then
    // fill remaining capacity fractionally in descending density order.
    function make(k,mask,weight,value){
      let remaining=capacity-weight,upper=value;
      for(const i of rank){
        if(i<k||remaining===0)continue;
        const [w,v]=items[i],take=Math.min(remaining,w);
        upper+=Math.floor(take*v/w);remaining-=take;
      }
      return {id:nextId++,k,mask,weight,value,upper};
    }
    const pending=[make(0,0,0,0)],rows=[];
    function snapshot(event,node){
      const raw=incumbent?incumbent.value:null;
      const candidates=pending.map(q=>q.upper);
      if(raw!==null)candidates.push(raw);
      const bound=candidates.length?(sign*(Math.max(...candidates)+shift)||0):null;
      const inc=raw===null?null:(sign*(raw+shift)||0);
      rows.push({nodes:rows.length,open:pending.length,event,node:node?node.id:null,
        nodeUpper:node?node.upper:null,inc,bound,plan:incumbent&&{...incumbent},...gaps(inc,bound,sense)});
    }
    snapshot(warm?'Warm start; root bounded':'Root bounded; no solution recorded',null);
    while(pending.length&&rows.at(-1).absolute!==0){
      pending.sort((a,b)=>b.upper-a.upper||a.id-b.id);
      const node=pending.shift();let event;
      if(incumbent&&node.upper<=incumbent.value)event='Pruned by bound';
      else if(node.k===n){
        incumbent={mask:node.mask,weight:node.weight,value:node.value};event='New feasible incumbent';
      }else{
        const [w,v]=items[node.k];
        if(node.weight+w<=capacity)pending.push(make(node.k+1,node.mask|(1<<node.k),node.weight+w,node.value+v));
        pending.push(make(node.k+1,node.mask,node.weight,node.value));
        event=node.weight+w<=capacity?'Branched: include / exclude':'Branched: include infeasible';
      }
      snapshot(event,node);
    }
    return rows;
  }
  // Inspect the first stopping event; exact proof has priority, followed by
  // gap criteria, then the node limit. Percent threshold is integer basis points.
  function stop(rows,{limit,relativeBP,absolute}) {
    if(!Number.isInteger(limit)||limit<0||!Number.isInteger(relativeBP)||relativeBP<0||
       !Number.isInteger(absolute)||absolute<0)throw new RangeError('Invalid stop settings');
    for(const row of rows){
      if(row.absolute===0)return {index:row.nodes,status:'OPTIMAL'};
      if(row.absolute!==null&&(row.absolute<=absolute||
        (row.inc!==0&&row.absolute*10000<=relativeBP*Math.abs(row.inc))))
        return {index:row.nodes,status:'GAP_TARGET'};
      if(row.nodes>=limit)return {index:row.nodes,status:'NODE_LIMIT'};
    }
    throw new Error('Trace ended without a stopping condition');
  }
  return {presets,gaps,solve,stop};
});
