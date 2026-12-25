(function(){
  'use strict';
  const model=window.OptimizationHeuristics;
  if(!model)return;
  const lab=document.querySelector('[data-he]');if(!lab)return;
  const get=k=>lab.querySelector('[data-he-'+k+']');
  const write=(k,s)=>{get(k).textContent=s;};
  const name=i=>String.fromCharCode(65+i);
  const names=(items,mask)=>items.map((_,i)=>i).filter(i=>mask&(1<<i)).map(name).join(', ')||'Empty set';
  const fraction=(n,d)=>{let a=Math.abs(n),b=d;while(b){const rest=a%b;a=b;b=rest;}return d/a===1?String(n/a):n/a+'/'+d/a;};
  function rows(k,records){
    const body=get(k);body.replaceChildren();
    for(const record of records){
      const tr=document.createElement('tr');if(record.selected)tr.dataset.selected='true';
      record.cells.forEach((value,i)=>{
        const td=document.createElement(record.header&&i===0?'th':'td');
        if(record.header&&i===0)td.scope='row';td.textContent=value;tr.append(td);
      });body.append(tr);
    }
    if(!records.length){const tr=document.createElement('tr'),td=document.createElement('td');td.colSpan=6;td.textContent='No subsets examined.';tr.append(td);body.append(tr);}
  }
  let items=model.presets.trap,B=10,h;
  function recount(){
    items=model.presets[get('preset').value];B=Number(get('capacity').value);
    h=model.heuristic(items,B,get('policy').value,get('improve').checked);
    write('capacity-text',String(B));
    write('greedy-summary','Constructed: '+names(items,h.constructed.mask)+'; benefit '+h.constructed.value+', resource '+h.constructed.weight+' / '+B+'.'+(get('improve').checked?' After local search: '+names(items,h.final.mask)+'; benefit '+h.final.value+', resource '+h.final.weight+' / '+B+'.':''));
    rows('greedy',h.greedy.map(e=>({header:true,cells:[name(e.i),e.accepted?'Accept — fits':'Skip — '+e.reason,e.plan.weight,e.plan.value]})));
    const area=get('local');area.replaceChildren();
    if(!get('improve').checked)area.textContent='Local search is off.';
    else {
      const heading=document.createElement('strong');heading.textContent='Local search: best strictly improving add or swap';area.append(heading);
      const ul=document.createElement('ul');
      h.local.forEach(e=>{const li=document.createElement('li');
        li.textContent=e.changed?names(items,e.from.mask)+' → '+names(items,e.to.mask)+': '+e.from.value+' → '+e.to.value+' ('+e.checks+' neighbors checked).':'No strictly improving feasible move in this neighborhood ('+e.checks+' neighbors checked). This is local optimality, not a global proof.';
        ul.append(li);});area.append(ul);
    }
    write('work',h.itemChecks+' greedy item checks · '+h.neighborChecks+' neighbor checks');
    get('budget').max=2**items.length;get('budget').value=0;render();
  }
  function render(){
    const k=Number(get('budget').value),seed=get('seed').checked?h.final.mask:0;
    const s=model.enumerate(items,B,k,seed),best=s.best;
    // The search and heuristic are separate: the heuristic remains visible
    // even when a cold exact prefix has not found a solution as good.
    rows('items',items.map(([w,v],i)=>({header:true,selected:Boolean(h.final.mask&(1<<i)),cells:[name(i),w,v,(v/w).toFixed(2),h.final.mask&(1<<i)?'Yes':'No',best.mask&(1<<i)?'Yes':'No']})));
    write('budget-text',k+' / '+s.total);
    write('hvalue',h.final.value);write('hplan',names(items,h.final.mask)+' · resource '+h.final.weight+' / '+B);
    write('inc',best.value);write('iplan',names(items,best.mask)+' · resource '+best.weight+' / '+B);
    const lpLabel=fraction(s.lp.num,s.lp.den);
    write('bound',s.upper);write('lp','Fractional LP: '+lpLabel+'; floor = '+s.lp.floor);
    const scale=Math.max(1,s.upper,h.final.value,best.value);
    for(const [key,v] of [['h',h.final.value],['i',best.value],['u',s.upper]]){
      get('bar-'+key).style.width=100*v/scale+'%';write('bar-'+key+'-text',v);
    }
    get('chart').setAttribute('aria-label','Benefit comparison: heuristic '+h.final.value+', search incumbent '+best.value+', proven upper bound '+s.upper+'. Common scale zero to '+scale+'.');
    // If the cold prefix is below a known heuristic, report its own bound
    // gap separately rather than claiming this is the best available plan.
    const known=Math.max(h.final.value,best.value),gap=s.upper-known;
    const cert=s.complete?'All '+s.total+' subsets examined. Certified optimal: '+best.value+'.':gap===0?'Certified optimal: '+known+' by equality with the integer upper bound. '+k+' of '+s.total+' subsets examined.':'Not yet certified. Best available feasible benefit '+known+'; proven absolute gap at most '+gap+'. '+k+' of '+s.total+' subsets examined.';
    write('status',cert);get('status').classList.toggle('certified',gap===0);
    const fill=s.lp.parts.map(p=>name(p.i)+(p.take===p.w?' (whole)':' ('+fraction(p.take,p.w)+')')).join(', ')||'no positive-benefit fraction';
    write('certificate','Fractional LP packing: '+fill+'. LP upper bound '+lpLabel+'; integer upper bound '+s.lp.floor+'. '+(s.complete?'Complete enumeration tightens the bound to '+best.value+'.':'Before completion the integer LP bound remains valid.')+' Search-incumbent gap: '+s.gap+'.');
    const last=s.events.at(-1);
    write('last',last?'Last candidate: mask '+last.candidate.mask+', '+names(items,last.candidate.mask)+', resource '+last.candidate.weight+', benefit '+last.candidate.value+'; '+(last.feasible?(last.changed?'incumbent update':'feasible, no update'):'infeasible')+'.':'Last candidate: none examined.');
    rows('ledger',s.events.slice(-8).map(e=>({cells:[e.candidate.mask,names(items,e.candidate.mask),e.candidate.weight,e.candidate.value,e.feasible?(e.changed?'Update':'Feasible'):'Infeasible',e.best.value]})));
    write('compare',gap===0?'Certified optimum '+known+'. Heuristic benefit '+h.final.value+'; actual objective loss '+(known-h.final.value)+'. '+(h.final.value===known?'The heuristic attained the optimum; the proof comes from the bound or completed exact search, not the heuristic rule.':'The heuristic is suboptimal on this instance.'):'Heuristic benefit '+h.final.value+'; its objective loss is at most '+(s.upper-h.final.value)+'. '+(best.value>h.final.value?'Search already found a better feasible plan, so the heuristic is suboptimal.':'A matching or better heuristic value alone is not an optimality proof.'));
    for(const key of ['step','eight','finish'])get(key).disabled=k===s.total;
    get('reset').disabled=k===0;
  }
  for(const key of ['preset','policy','improve'])get(key).addEventListener('change',()=>{
    if(key==='preset')get('capacity').value=10;recount();
  });
  get('capacity').addEventListener('input',recount);
  get('seed').addEventListener('change',()=>{get('budget').value=0;render();});
  get('budget').addEventListener('input',render);
  for(const [key,delta] of [['step',1],['eight',8],['finish',Infinity],['reset',-Infinity]])get(key).addEventListener('click',()=>{
    get('budget').value=Math.max(0,Math.min(Number(get('budget').max),Number(get('budget').value)+delta));render();
  });
  recount();get('controls').disabled=false;get('search-controls').disabled=false;
})();
