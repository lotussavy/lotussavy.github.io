(function (root, factory) {
  'use strict';
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.OLRelaxation = factory();
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';
  const SCALE = 6;
  const DEFAULT = Object.freeze({ B: 7, D2: 7, sense: 'max', x: 2, y: 2 });
  function validInt(n, lo, hi) { return Number.isInteger(n) && n >= lo && n <= hi; }
  function solve({ B, D2, sense, x, y }) {
    if (!validInt(B, 0, 12) || !validInt(D2, 0, 16) ||
        !['max', 'min'].includes(sense) || !validInt(x, 0, 12) || !validInt(y, 0, 12))
      throw new RangeError('Unsupported relaxation settings.');
    // Coordinates X=6x,Y=6y; every boundary intersection is integral
    // in this scale. All comparisons and objective numerators are exact.
    const rules = [[-1,0,0],[0,-1,0],[2,1,6*B],[1,2,6*B],[-1,-1,-3*D2]];
    const feasible = p => rules.every(([a,b,c]) => a*p[0]+b*p[1] <= c);
    const vertices = [];
    for (let i=0;i<rules.length;i++) for (let j=i+1;j<rules.length;j++) {
      const [a,b,c]=rules[i], [d,e,f]=rules[j], det=a*e-b*d;
      if (!det) continue;
      const p=[(c*e-b*f)/det,(a*f-c*d)/det].map(v=>v===0?0:v);
      if (!p.every(Number.isInteger)) throw new Error('Unexpected non-exact intersection.');
      if (feasible(p) && !vertices.some(q=>q[0]===p[0]&&q[1]===p[1])) vertices.push(p);
    }
    if (vertices.length>2) {
      const cx=vertices.reduce((s,p)=>s+p[0],0)/vertices.length;
      const cy=vertices.reduce((s,p)=>s+p[1],0)/vertices.length;
      vertices.sort((p,q)=>Math.atan2(p[1]-cy,p[0]-cx)-Math.atan2(q[1]-cy,q[0]-cx));
    }
    const integers=[];
    for (let i=0;i<=B;i++) for(let j=0;j<=B;j++) if(feasible([6*i,6*j])) integers.push([6*i,6*j]);
    const score=p=>3*p[0]+2*p[1];
    const best=points=>{
      if(!points.length) return {value:null,points:[]};
      const value=(sense==='max'?Math.max:Math.min)(...points.map(score));
      return {value,points:points.filter(p=>score(p)===value)};
    };
    const lp=best(vertices), ip=best(integers), selected=[6*x,6*y];
    const candidate=feasible(selected)?score(selected):null;
    const tightened=lp.value===null?null:6*(sense==='max'?Math.floor(lp.value/6):Math.ceil(lp.value/6));
    const bounds=(candidate===null||lp.value===null)?null:
      (sense==='max'?{lower:candidate,upper:lp.value,tightLower:candidate,tightUpper:tightened}:
        {lower:lp.value,upper:candidate,tightLower:tightened,tightUpper:candidate});
    return {B,D2,sense,vertices,integers,lp,ip,selected,candidate,tightened,bounds,
      integralityGap:lp.value===null||ip.value===null?null:Math.abs(lp.value-ip.value),
      rawGap:bounds?bounds.upper-bounds.lower:null,
      tightGap:bounds?bounds.tightUpper-bounds.tightLower:null,
      relativeGap:bounds&&candidate!==0?(bounds.upper-bounds.lower)/Math.abs(candidate):null};
  }
  return {SCALE, DEFAULT, solve};
});
