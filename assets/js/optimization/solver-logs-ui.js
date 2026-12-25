(function(){
  'use strict';
  const model=window.OptimizationSolverLogs,lab=document.querySelector('[data-sl]');
  if(!model||!lab)return;
  const get=k=>lab.querySelector('[data-sl-'+k+']'),write=(k,s)=>{get(k).textContent=s;};
  const number=v=>v===null?'Not available':String(v);
  const percentage=v=>v===null?'Not available':v===Infinity?'∞ (undefined finite %)':v===0?'0%':v*100<0.01?'<0.01%':(v*100).toFixed(2)+'%';
  let rows,stop,items,sense,shift;
  function table(key,records){
    const body=get(key);body.replaceChildren();
    records.forEach((record,j)=>{
      const tr=document.createElement('tr');
      if(key==='log'&&j===records.length-1)tr.dataset.selected='true';
      record.forEach((v,i)=>{const td=document.createElement(i===0?'th':'td');if(i===0)td.scope='row';td.textContent=v;tr.append(td);});
      body.append(tr);
    });
  }
  function rebuild(){
    items=model.presets[get('preset').value];sense=get('sense').value;shift=Number(get('shift').value);
    rows=model.solve({items,capacity:10,sense,shift,warm:get('warm').checked});
    stop=model.stop(rows,{limit:Number(get('limit').value),relativeBP:Number(get('relative').value),absolute:Number(get('absolute').value)});
    table('items',items.map(([w,v],i)=>[String.fromCharCode(65+i),w,v]));
    get('step').max=stop.index;get('step').value=0;render();
  }
  function render(){
    const k=Number(get('step').value),row=rows[k],terminal=k===stop.index,known=row.inc!==null;
    write('step-text',k+' / '+stop.index);write('inc',number(row.inc));write('bound',number(row.bound));
    write('inc-label','Incumbent · '+(sense==='max'?'lower':'upper')+' bound');
    write('bound-label','Best bound · '+(sense==='max'?'upper':'lower')+' bound');
    const names=row.plan?items.map((_,i)=>i).filter(i=>row.plan.mask&(1<<i)).map(i=>String.fromCharCode(65+i)).join(', ')||'Empty set':'No solution recorded';
    write('plan',row.plan?names+' · resource '+row.plan.weight+' / 10':names);
    write('gap',number(row.absolute));write('relative-gap',percentage(row.relative));
    const lower=known?Math.min(row.inc,row.bound):null,upper=known?Math.max(row.inc,row.bound):null;
    write('interval',known?lower+' ≤ optimum ≤ '+upper+'. '+(row.absolute===0?'Exact optimum certified.':'Objective improvement is at most '+row.absolute+' units.'):'Only a '+(sense==='max'?'valid upper':'valid lower')+' bound of '+row.bound+' is known. No two-sided interval yet.');
    const sign=sense==='max'?1:-1,endpoints=[sign*shift,sign*(shift+items.reduce((sum,p)=>sum+p[1],0))];
    const lo=Math.min(...endpoints),hi=Math.max(...endpoints),position=v=>100*(v-lo)/Math.max(1,hi-lo);
    write('scale-low',lo);write('scale-high',hi);
    const band=get('band'),ip=get('point-i'),bp=get('point-b');
    band.hidden=!known;ip.hidden=!known;bp.style.left=position(row.bound)+'%';
    if(known){band.style.left=position(lower)+'%';band.style.width=(position(upper)-position(lower))+'%';ip.style.left=position(row.inc)+'%';}
    get('track').setAttribute('aria-label',(known?'Objective interval from '+lower+' to '+upper:'Only best bound '+row.bound+', no incumbent')+' on scale '+lo+' to '+hi);
    let status=terminal?(stop.status==='OPTIMAL'?'OPTIMAL — exact bound equality.':stop.status==='GAP_TARGET'?'GAP_TARGET — requested tolerance met; exact optimality not proved.':'NODE_LIMIT — '+(known?'feasible solution, proof incomplete.':'no feasible solution recorded; infeasibility not proved.')):(k===0?'Ready':'RUNNING (paused replay)')+' — '+(known?'feasible incumbent '+row.inc+'; no exact proof yet.':'no feasible solution recorded yet.');
    write('status',status);get('status').classList.toggle('certified',terminal&&stop.status==='OPTIMAL');
    write('event',row.event+'. '+row.open+' open '+(row.open===1?'node':'nodes')+'.'+(row.node===null?'':' Processed node '+row.node+'; its raw benefit upper bound was '+row.nodeUpper+'.'));
    table('log',rows.slice(0,k+1).map(r=>[r.nodes,r.open,r.event,number(r.inc),number(r.bound),number(r.absolute),percentage(r.relative)]));
    const explanation=!known?'The solver has a bound but has not recorded a feasible plan. A missing gap is not zero and this is not an infeasibility certificate.':
      row.absolute===0?'The feasible objective equals the global bound; no unresolved node can improve it. A zero objective is not a missing solution.':
      row.inc===0?'The incumbent is zero and the absolute gap is '+row.absolute+'. The teaching relative gap is infinite; use the absolute gap or continue search.':
      'Relative gap = '+row.absolute+' / |'+row.inc+'| = '+percentage(row.relative)+'. '+(row.inc*row.bound<0?'The bounds straddle zero, so this percentage can exceed 100% and need not decrease monotonically. ':'')+'This is a bound on remaining objective uncertainty, not a measurement of actual loss.';
    write('explanation',explanation);
    get('next').disabled=terminal;get('run').disabled=terminal;get('reset').disabled=k===0;get('step').disabled=stop.index===0;
  }
  for(const key of ['preset','sense','shift','warm','limit','relative','absolute'])get(key).addEventListener('change',rebuild);
  get('step').addEventListener('input',render);
  for(const [key,delta] of [['next',1],['run',Infinity],['reset',-Infinity]])get(key).addEventListener('click',()=>{get('step').value=Math.max(0,Math.min(stop.index,Number(get('step').value)+delta));render();});
  rebuild();get('controls').disabled=false;
})();
