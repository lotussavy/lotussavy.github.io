(function () {
  'use strict';
  const model=window.OLRelaxation;
  if (!model) return;
  const ns='http://www.w3.org/2000/svg';
  const presets={
    default:model.DEFAULT,min:{...model.DEFAULT,sense:'min'},
    exact:{...model.DEFAULT,B:6,D2:8},'lp-only':{...model.DEFAULT,D2:9},
    empty:{...model.DEFAULT,D2:10},zero:{B:0,D2:0,sense:'max',x:0,y:0}
  };
  const gcd=(a,b)=>b?gcd(b,a%b):a;
  function exact(v, approximate=false) {
    if(v===null) return 'Not available';
    const g=gcd(Math.abs(v),6), den=6/g;
    if(den===1) return String(v/6);
    if(den===2) return String(v/6);
    return `${v/g}/${den}${approximate?' ≈ '+(v/6).toFixed(4):''}`;
  }
  const pair=p=>`(${exact(p[0])}, ${exact(p[1])})`;
  const score=v=>v===null?'Infeasible':exact(v,true)+' points';
  const interval=(lo,hi)=>`[${exact(lo)}, ${exact(hi)}]`;
  function elem(tag,attrs,text) {
    const e=document.createElementNS(ns,tag);
    for(const [k,v] of Object.entries(attrs)) e.setAttribute(k,v);
    if(text!==undefined)e.textContent=text;
    return e;
  }
  document.querySelectorAll('[data-rb]').forEach(root=>{
    const get=s=>root.querySelector(s);
    const set=(name,text)=>{get('[data-rb-'+name+']').textContent=text;};
    const field=get('[data-rb-controls]'), sense=get('[data-rb-sense]'), preset=get('[data-rb-preset]');
    const inputs=Object.fromEntries([...root.querySelectorAll('[data-rb-input]')].map(e=>[e.dataset.rbInput,e]));
    let result;
    const read=()=>({B:Number(inputs.B.value),D2:2*Number(inputs.D2.value),sense:sense.value,x:Number(inputs.x.value),y:Number(inputs.y.value)});
    function load(s){for(const k of Object.keys(inputs))inputs[k].value=k==='D2'?s[k]/2:s[k];sense.value=s.sense;}
    function renderGraph(r){
      const limit=Math.max(1,Math.ceil(Math.max(r.B/2,r.D2/2,r.selected[0]/6,r.selected[1]/6)));
      const X=v=>50+348*v/(6*limit),Y=v=>368-348*v/(6*limit);
      const xy=p=>[X(p[0]),Y(p[1])];
      const points=ps=>ps.map(p=>xy(p).join(',')).join(' ');
      const grid=get('[data-rb-grid]'),region=get('[data-rb-region]'),ints=get('[data-rb-points]'),opts=get('[data-rb-optima]'),sel=get('[data-rb-selected]');
      for(const e of [grid,region,ints,opts,sel])e.replaceChildren();
      for(let i=0;i<=limit;i++){
        const a=X(6*i),b=Y(6*i);
        grid.append(elem('line',{x1:a,y1:20,x2:a,y2:368,stroke:'#d6e2e7'}),elem('line',{x1:50,y1:b,x2:398,y2:b,stroke:'#d6e2e7'}),elem('text',{x:a,y:382,'text-anchor':'middle'},i));
        if(i)grid.append(elem('text',{x:42,y:b+4,'text-anchor':'end'},i));
      }
      const hull=r.vertices;
      if(hull.length>=3)region.append(elem('polygon',{points:points(hull),fill:'#d8f0e8',stroke:'#17654e','stroke-width':2}));
      else if(hull.length===2)region.append(elem('polyline',{points:points(hull),fill:'none',stroke:'#17654e','stroke-width':4}));
      else if(hull.length===1)region.append(elem('circle',{cx:X(hull[0][0]),cy:Y(hull[0][1]),r:4,fill:'#17654e'}));
      for(const p of r.integers)ints.append(elem('circle',{cx:X(p[0]),cy:Y(p[1]),r:3.5}));
      if(r.lp.points.length===2)opts.append(elem('polyline',{points:points(r.lp.points),fill:'none',stroke:'#196b56','stroke-width':4}));
      for(const p of r.lp.points)opts.append(elem('circle',{cx:X(p[0]),cy:Y(p[1]),r:7,fill:'#fff',stroke:'#196b56','stroke-width':3}));
      for(const p of r.ip.points)opts.append(elem('rect',{x:X(p[0])-4,y:Y(p[1])-4,width:8,height:8,fill:'#245a93',stroke:'#113d68'}));
      const [a,b]=xy(r.selected);
      sel.append(elem('path',{d:`M${a} ${b-10} L${a+10} ${b} L${a} ${b+10} L${a-10} ${b} Z`,fill:'none',stroke:'#9a4a05','stroke-width':3}));
      get('#rb-chart-desc').textContent=`LP vertices: ${hull.map(pair).join('; ')||'none'}. Integer feasible points: ${r.integers.length}. LP optimal vertices: ${r.lp.points.map(pair).join('; ')||'none'}. Integer optimizers: ${r.ip.points.map(pair).join('; ')||'none'}. Selected ${pair(r.selected)}; ${r.candidate===null?'infeasible':'feasible'}.`;
    }
    function update(){
      try{
        const s=read(),r=model.solve(s);result=r;
        get('[data-rb-error]').hidden=true;
        for(const k of Object.keys(inputs))get('[data-rb-label="'+k+'"]').textContent=k==='D2'?s[k]/2:s[k];
        const max=r.sense==='max',d=r.D2/2;
        set('formula',(max?'Maximize':'Minimize')+' 3x + 2y');
        set('rules',`2x+y ≤ ${r.B}; x+2y ≤ ${r.B}; x+y ≥ ${d}; x,y ≥ 0.`);
        set('lp-label','LP '+(max?'upper':'lower')+' bound');
        set('candidate-label','Selected feasible '+(max?'lower':'upper')+' bound');
        set('lp',score(r.lp.value));set('ip',score(r.ip.value));
        set('lp-point',r.lp.points.length?r.lp.points.map(pair).join('; ')+' blocks':'No LP-feasible decision');
        set('ip-point',r.ip.points.length?r.ip.points.map(pair).join('; ')+' blocks':'No integer-feasible decision');
        set('candidate',r.candidate===null?'No valid bound':score(r.candidate));
        set('check',pair(r.selected)+(r.candidate===null?' violates a rule.':' satisfies all rules.'));
        let summary;
        if(r.lp.value===null)summary='Both models are infeasible. An empty LP relaxation proves integer infeasibility.';
        else if(r.ip.value===null)summary='LP feasible; integer model infeasible (exact enumeration). A finite LP value is not an integer solution.';
        else if(!r.bounds)summary='The selected candidate is infeasible. No incumbent-side bound or candidate gap is available.';
        else summary=`Raw interval ${interval(r.bounds.lower,r.bounds.upper)}; integer-tightened interval ${interval(r.bounds.tightLower,r.bounds.tightUpper)}. ${r.tightGap===0?'Certified optimal by coincident valid integer-tightened bounds.':'Not certified by the selected candidate and LP bound.'}`;
        set('summary',summary);
        const val=(k,t)=>{get('[data-rb-value="'+k+'"]').textContent=t;};
        // Retain the LP-side bound if there is no candidate-side bound.
        val('lower',max?exact(r.candidate,true):exact(r.lp.value,true));
        val('upper',max?exact(r.lp.value,true):exact(r.candidate,true));
        val('tight',r.bounds?interval(r.bounds.tightLower,r.bounds.tightUpper):'Not available');
        val('raw',exact(r.rawGap,true));val('tightGap',exact(r.tightGap,true));
        val('relative',r.relativeGap===null?(r.candidate===0?'Undefined (zero denominator)':'Not available'):(100*r.relativeGap).toFixed(2)+'%');
        val('integrality',exact(r.integralityGap,true));
        set('vertices','LP vertices: '+(r.vertices.map(pair).join('; ')||'none')+'.');
        set('points-text','Integer feasible points: '+(r.integers.map(pair).join('; ')||'none')+'.');
        set('candidate-check',`Candidate ${pair(r.selected)}: 2x+y = ${2*s.x+s.y} (${2*s.x+s.y<=r.B?'pass':'fail'}); x+2y = ${s.x+2*s.y} (${s.x+2*s.y<=r.B?'pass':'fail'}); x+y = ${s.x+s.y} (${s.x+s.y>=d?'pass':'fail'}).`);
        get('[data-rb-best]').disabled=!r.ip.points.length;
        renderGraph(r);
      }catch(err){get('[data-rb-error]').hidden=false;console.error(err);}
    }
    for(const inp of Object.values(inputs))inp.addEventListener('input',()=>{preset.value='custom';update();});
    sense.addEventListener('change',()=>{preset.value='custom';update();});
    preset.addEventListener('change',()=>{if(presets[preset.value]){load(presets[preset.value]);update();}});
    get('[data-rb-reset]').addEventListener('click',()=>{preset.value='default';load(model.DEFAULT);update();});
    get('[data-rb-best]').addEventListener('click',()=>{if(result?.ip.points.length){const p=result.ip.points[0];inputs.x.value=p[0]/6;inputs.y.value=p[1]/6;preset.value='custom';update();}});
    load(model.DEFAULT);update();field.disabled=false;
  });
})();
