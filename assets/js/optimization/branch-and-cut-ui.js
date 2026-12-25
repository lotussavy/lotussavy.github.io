(function(){
  'use strict';
  const m=window.OptimizationBranchAndCut;if(!m)return;
  const presets={default:[7,7,'max','capacity'],local:[7,7,'min','local'],variable:[7,7,'min','variable'],
    'lp-only':[7,9,'max','capacity'],empty:[7,10,'max','all'],exact:[6,8,'max','all'],zero:[0,0,'max','all']};
  const f=m.fraction,point=p=>p?'('+f(p.X)+', '+f(p.Y)+')':'—',value=p=>p?f(p.z):'Infeasible';
  const quantity=(n,s)=>n+' '+s+(n===1?'':'s');
  const labels={branched:'Branched',integer:'Integral LP — closed',bound:'Pruned by bound',infeasible:'Pruned: LP infeasible'};
  function init(lab){
    const get=k=>lab.querySelector('[data-bc-'+k+']'),set=(k,s)=>{get(k).textContent=s;};
    let result,baseline,count=0;
    function restart(){
      const settings={B:Number(get('cap').value),D2:2*Number(get('demand').value),sense:get('sense').value,order:get('order').value,policy:get('policy').value};
      result=m.solve(settings);baseline=m.solve({...settings,policy:'none'});count=0;render();
    }
    function el(tag,text,parent,className){
      const e=document.createElement(tag);if(className)e.className=className;if(text!==null)e.textContent=text;parent.appendChild(e);return e;
    }
    function plot(event,B,D2){
      const g=get('drawing');g.replaceChildren();
      const W=288,H=264,ox=44,oy=292,max=Math.max(4,B+1);
      const sx=X=>ox+W*X/(6*max), sy=Y=>oy-H*Y/(6*max);
      function svg(tag,attrs,text){
        const n=document.createElementNS('http://www.w3.org/2000/svg',tag);
        for(const [k,v] of Object.entries(attrs))n.setAttribute(k,String(v));
        if(text!==undefined)n.textContent=text;g.appendChild(n);return n;
      }
      svg('rect',{x:ox,y:oy-H,width:W,height:H,fill:'#fff',stroke:'#56727d'});
      for(let i=0;i<=max;i+=max>8?2:1){
        const X=sx(6*i),Y=sy(6*i);
        svg('line',{x1:X,x2:X,y1:oy,y2:oy-H,stroke:'#d8e5e8'});
        svg('line',{x1:ox,x2:ox+W,y1:Y,y2:Y,stroke:'#d8e5e8'});
        svg('text',{x:X,y:oy+17,'text-anchor':'middle',fill:'#244550','font-size':11},String(i));
        svg('text',{x:ox-7,y:Y+4,'text-anchor':'end',fill:'#244550','font-size':11},String(i));
      }
      svg('text',{x:ox+W/2,y:326,'text-anchor':'middle',fill:'#244550','font-size':13},'x (blocks)');
      svg('text',{x:8,y:16,fill:'#244550','font-size':13},'y');
      if(!event){set('desc','No node relaxation has been solved.');return;}
      function hull(points){
        const sorted=points.slice().sort((a,b)=>a.X-b.X||a.Y-b.Y);
        const cross=(a,b,c)=>(b.X-a.X)*(c.Y-a.Y)-(b.Y-a.Y)*(c.X-a.X);
        if(sorted.length<3)return sorted;
        const half=arr=>{const out=[];for(const p of arr){while(out.length>1&&cross(out.at(-2),out.at(-1),p)<=0)out.pop();out.push(p);}return out;};
        return [...half(sorted).slice(0,-1),...half(sorted.slice().reverse()).slice(0,-1)];
      }
      function region(points,fill,stroke){
        const h=hull(points),coord=h.map(p=>sx(p.X)+','+sy(p.Y)).join(' ');
        if(h.length===1)svg('circle',{cx:sx(h[0].X),cy:sy(h[0].Y),r:5,fill,stroke,'stroke-width':2});
        if(h.length===2)svg('polyline',{points:coord,fill:'none',stroke,'stroke-width':4});
        if(h.length>2)svg('polygon',{points:coord,fill,stroke,'stroke-width':2});
      }
      region(event.before.vertices,'#dcecf5','#4a7491');
      region(event.after.vertices,'#a1d8bc','#1e6a4b');
      if(event.cut){
        const {a,b,r}=event.cut, intersections=[];
        function add(x,y){if(x>=0&&x<=max&&y>=0&&y<=max&&!intersections.some(p=>p[0]===x&&p[1]===y))intersections.push([x,y]);}
        if(b){add(0,r/b);add(max,(r-a*max)/b);}
        if(a){add(r/a,0);add((r-b*max)/a,max);}
        if(intersections.length>=2){const [p,q]=intersections;svg('line',{x1:sx(6*p[0]),y1:sy(6*p[1]),x2:sx(6*q[0]),y2:sy(6*q[1]),stroke:'#a34b0c','stroke-width':2,'stroke-dasharray':'6 4'});}
      }
      const pts=m.integerPoints(B,D2,event.node.box,event.node.cuts);
      for(const p of pts)svg('circle',{cx:sx(p.X),cy:sy(p.Y),r:3.2,fill:'#132e38',stroke:'#fff','stroke-width':.8});
      if(event.before.best){const p=event.before.best,x=sx(p.X),y=sy(p.Y);svg('polygon',{points:[x+','+(y-6),(x+6)+','+y,x+','+(y+6),(x-6)+','+y].join(' '),fill:'#663c8a',stroke:'#fff','stroke-width':1});}
      if(event.after.best){const p=event.after.best;svg('rect',{x:sx(p.X)-5,y:sy(p.Y)-5,width:10,height:10,fill:'#146346',stroke:'#fff','stroke-width':1});}
      set('desc','Node '+event.node.id+'. Before LP '+value(event.before.best)+', after LP '+value(event.after.best)+'. '+pts.length+' integer points. '+(event.cut?event.cut.label:'No new cut.'));
    }
    function render(){
      const {B,D2,sense}=result.settings,events=result.events.slice(0,count),now=events.at(-1);
      set('b',B);set('d',D2/2);set('formula',(sense==='max'?'Maximize':'Minimize')+' 3x + 2y');set('rules','2x+y ≤ '+B+'; x+2y ≤ '+B+'; x+y ≥ '+D2/2+'; x,y ≥ 0, integer.');
      const inc=now?.incumbent;set('inc',inc?f(inc.z):'None yet');set('incpoint',inc?point(inc)+' · Node '+inc.node:'No feasible integer point found');
      set('boundlabel','Global '+(sense==='max'?'upper':'lower')+' bound');set('bound',f(now?.global));set('gap',inc&&now.global!==null?'Absolute gap: '+f(Math.abs(inc.z-now.global)):'Gap not available');
      set('nodes',(now?.solved||0)+' / '+(now?now.frontier.length:1));set('work',quantity(now?.lpSolves||0,'LP solve')+' · '+quantity(now?.cutCount||0,'cut'));
      let summary='Ready. Step to solve and separate the root relaxation.';
      if(now)summary='Node '+now.node.id+': '+now.reason+(now.terminal==='optimal'?' Certified optimal: '+f(inc.z)+'.':now.terminal==='infeasible'?' Certified integer infeasible.':' Next event available.');
      set('summary',summary);set('node',now?'Node '+now.node.id+' · '+now.node.edge+' · Box: '+now.node.box[0]+' ≤ x ≤ '+now.node.box[1]+'; '+now.node.box[2]+' ≤ y ≤ '+now.node.box[3]:'Root not yet solved.');
      if(now?.cut){const old=m.integerPoints(B,D2,now.node.box,now.priorCuts).length,after=m.integerPoints(B,D2,now.node.box,now.node.cuts).length;
        set('cut',(now.cut.scope==='global'?'Globally valid cut: ':'Node-local cut: ')+now.cut.label+'. '+now.cut.proof+' LP: '+value(now.before.best)+' → '+value(now.after.best)+'. Integer points: '+old+' → '+after+'.');
      }else set('cut',now?'Node decision: '+labels[now.node.status]+'. Active cuts: '+(now.node.cuts.map(c=>c.label).join('; ')||'None')+'.':'At a cut event, the inequality, proof and bound change will appear here.');
      if(now){const pts=m.integerPoints(B,D2,now.node.box,now.node.cuts);set('plottext','Before: '+point(now.before.best)+'; LP value '+value(now.before.best)+'. After: '+point(now.after.best)+'; LP value '+value(now.after.best)+'. Integer points ('+pts.length+'): '+(pts.map(point).join(', ')||'none')+'.');}
      else set('plottext','Run an event to view the relaxation and preserved integer points.');
      plot(now,B,D2);
      get('tree').replaceChildren();const list=el('ul',null,get('tree'),'ol-bc-tree'),all=new Map();
      if(!now)all.set(1,{id:1,parent:null,edge:'Root',box:[0,B,0,B],cuts:[],inherited:null});
      for(const e of events)all.set(e.node.id,e.node);
      if(now)for(const n of now.frontier)if(!all.get(n.id)?.status)all.set(n.id,{...n,active:now.type==='cut'&&n.id===now.node.id});
      function draw(n,parent){
        const li=el('li',null,parent),card=el('div',null,li,'ol-bc-node '+(n.status||'open'));
        el('strong','Node '+n.id+' · '+n.edge,card);el('p',n.status?labels[n.status]:n.active?'Open — cut reoptimized':'Open — waiting',card);
        el('p',n.status?'LP '+value(n.lp.best):'Inherited/current bound: '+f(n.inherited),card);
        if(n.cuts.length)el('p','Active cuts: '+n.cuts.map(c=>c.label).join('; '),card);
        const children=[...all.values()].filter(c=>c.parent===n.id).sort((a,b)=>a.id-b.id);
        if(children.length){const sub=el('ul',null,li);children.forEach(c=>draw(c,sub));}
      }
      draw(all.get(1),list);
      get('ledger').replaceChildren();
      if(!now){const td=el('td','No events yet.',el('tr',null,get('ledger')));td.colSpan=6;}
      for(const e of events){const tr=el('tr',null,get('ledger')),th=el('th',String(e.node.id),tr);th.scope='row';
        [e.type==='cut'?e.cut.label+' ('+e.cut.scope+')':labels[e.node.status],value(e.before.best),value(e.after.best),e.incumbent?f(e.incumbent.z):'None',e.frontier.map(n=>n.id).join(', ')||'None'].forEach(v=>el('td',v,tr));}
      const comparison=now?.terminal?'With selected policy: '+quantity(result.solved,'node')+', '+quantity(result.lpSolves,'LP solve')+', '+quantity(result.cutCount,'cut')+'; '+(result.incumbent?'optimum '+f(result.incumbent.z):'integer infeasible')+'. Without cuts: '+quantity(baseline.solved,'node')+', '+quantity(baseline.lpSolves,'LP solve')+'; '+(baseline.incumbent?'optimum '+f(baseline.incumbent.z):'integer infeasible')+'. Counts are exact for this small model, not timing measurements.':'Complete the search to reveal the exact comparison of nodes, LP solves and terminal objectives. A lower node count does not necessarily imply less computational work.';
      set('comparison',comparison);get('step').disabled=count===result.events.length;get('finish').disabled=count===result.events.length;get('back').disabled=count===0;
    }
    function preset(k){const [B,D2,sense,policy]=presets[k];get('cap').value=B;get('demand').value=D2/2;get('sense').value=sense;get('policy').value=policy;get('preset').value=k;restart();}
    get('preset').addEventListener('change',()=>preset(get('preset').value));
    ['cap','demand','sense','policy'].forEach(k=>get(k).addEventListener(k==='cap'||k==='demand'?'input':'change',()=>{get('preset').value='custom';restart();}));
    get('order').addEventListener('change',restart);get('step').addEventListener('click',()=>{count++;render();});get('back').addEventListener('click',()=>{count--;render();});get('finish').addEventListener('click',()=>{count=result.events.length;render();});get('reset').addEventListener('click',()=>{count=0;render();});
    restart();get('controls').disabled=false;
  }
  document.querySelectorAll('[data-bc]').forEach(init);
})();
