(function () {
  'use strict';
  const model=window.OptimizationBranchAndBound;
  if (!model) return;
  const presets={default:[7,7,'max'],min:[7,7,'min'],exact:[6,8,'max'],'lp-only':[7,9,'max'],empty:[7,10,'max'],zero:[0,0,'max']};
  const labels={branched:'Branched',integer:'Integral LP — closed',bound:'Pruned by bound',infeasible:'Pruned: LP infeasible'};
  const f=model.fraction, point=p=>p?'('+f(p.X)+', '+f(p.Y)+')':'—';
  function init(lab) {
    const get=k=>lab.querySelector('[data-bb-'+k+']'), set=(k,s)=>{get(k).textContent=s;};
    let result, count=0;
    function restart() {
      const settings={B:Number(get('cap').value),D2:2*Number(get('demand').value),
        sense:get('sense').value,order:get('order').value,tighten:get('tighten').checked};
      result=model.solve(settings);count=0;render();
    }
    function add(tag, text, parent, cls) {
      const el=document.createElement(tag);if(cls)el.className=cls;
      if(text!==null)el.textContent=text;parent.appendChild(el);return el;
    }
    function render() {
      const {settings,steps}=result,{B,D2,sense,tighten}=settings;
      const now=count?steps[count-1]:null, inc=now?.incumbent, frontier=now?now.frontier:[{id:1,parent:null,edge:'Root',box:[0,B,0,B],inherited:null}];
      const processed=steps.slice(0,count).map(s=>s.node), all=[...processed,...frontier];
      set('b',B);set('d',D2/2);set('formula',(sense==='max'?'Maximize':'Minimize')+' 3x + 2y');
      set('rules','2x+y ≤ '+B+'; x+2y ≤ '+B+'; x+y ≥ '+D2/2+'; x,y ≥ 0 and integer.');
      set('incumbent',inc?f(inc.z):'None yet');set('incpoint',inc?point(inc)+' · Node '+inc.node:'No integer solution found');
      set('boundlabel','Global '+(sense==='max'?'upper':'lower')+' bound');set('bound',f(now?.global));
      set('count',count+' / '+frontier.length);set('gap',inc&&now.global!==null?'Absolute gap: '+f(Math.abs(now.global-inc.z)):'Absolute gap not available');
      let summary='Ready. Solve the root LP to get the first bound.';
      if(now) summary='Node '+now.node.id+': '+now.node.reason+' '+(now.terminal==='optimal'?'Certified optimal: '+f(inc.z)+'. All nodes closed.':now.terminal==='infeasible'?'Certified integer infeasible: all nodes closed; no feasible solution found.':'Next: node '+frontier[0].id+'.');
      set('summary',summary);
      get('tree').replaceChildren();
      const rootList=add('ul',null,get('tree'),'ol-bb-tree');
      function draw(node, parent) {
        const li=add('li',null,parent), card=add('div',null,li,'ol-bb-node '+(node.status||'open'));
        add('strong','Node '+node.id+' · '+node.edge,card);
        add('p',node.status?labels[node.status]:(frontier[0]?.id===node.id?'Open — next to solve':'Open — waiting'),card);
        add('p','Box: '+node.box[0]+' ≤ x ≤ '+node.box[1]+'; '+node.box[2]+' ≤ y ≤ '+node.box[3],card);
        if(node.status) {
          add('p',node.lp?'LP '+point(node.lp)+'; value '+f(node.lp.z)+(tighten?'; tightened bound '+f(node.bound):''):'LP infeasible',card);
          add('p',node.reason,card);
        } else add('p','Inherited bound: '+f(node.inherited),card);
        const children=all.filter(n=>n.parent===node.id).sort((a,b)=>a.id-b.id);
        if(children.length){const list=add('ul',null,li);children.forEach(n=>draw(n,list));}
      }
      draw(all.find(n=>n.id===1),rootList);
      get('ledger').replaceChildren();
      if(!count){const td=add('td','No nodes solved yet.',add('tr',null,get('ledger')));td.colSpan=7;}
      steps.slice(0,count).forEach(s=>{
        const n=s.node,tr=add('tr',null,get('ledger'));
        const th=add('th',String(n.id),tr);th.scope='row';
        [point(n.lp),n.lp?f(n.lp.z):'Infeasible',f(n.bound),labels[n.status],s.incumbent?f(s.incumbent.z):'None',s.frontier.map(n=>n.id).join(', ')||'None'].forEach(v=>add('td',v,tr));
      });
      get('step').disabled=count===steps.length;get('finish').disabled=count===steps.length;get('back').disabled=count===0;
    }
    function preset(name) {
      const [B,D2,sense]=presets[name];
      get('cap').value=B;get('demand').value=D2/2;get('sense').value=sense;get('preset').value=name;restart();
    }
    get('preset').addEventListener('change',()=>preset(get('preset').value));
    ['cap','demand','sense'].forEach(k=>get(k).addEventListener(k==='sense'?'change':'input',()=>{get('preset').value='custom';restart();}));
    ['order','tighten'].forEach(k=>get(k).addEventListener('change',restart));
    get('step').addEventListener('click',()=>{count++;render();});
    get('back').addEventListener('click',()=>{count--;render();});
    get('finish').addEventListener('click',()=>{count=result.steps.length;render();});
    get('reset').addEventListener('click',()=>{count=0;render();});
    restart();get('controls').disabled=false;
  }
  document.querySelectorAll('[data-bb]').forEach(init);
})();
