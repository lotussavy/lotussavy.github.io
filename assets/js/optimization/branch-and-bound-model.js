/* OPT-011: exact small-model branch-and-bound. Objective and coordinates scaled by six. */
(function (root, factory) {
  const api = factory();
  if (typeof module === 'object' && module.exports) module.exports = api;
  else root.OptimizationBranchAndBound = api;
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';
  const better = (a, b, sense) => sense === 'max' ? a > b : a < b;
  function validate({B, D2, sense, order, tighten}) {
    if (!Number.isInteger(B) || B < 0 || B > 12 || !Number.isInteger(D2) || D2 < 0 || D2 > 16 ||
        !['max','min'].includes(sense) || !['left','right'].includes(order) || typeof tighten !== 'boolean') throw new RangeError('Invalid teaching settings');
  }
  function relaxation(B, D2, box, sense) {
    const [lx, ux, ly, uy] = box;
    const lines = [[-1,0,-6*lx],[1,0,6*ux],[0,-1,-6*ly],[0,1,6*uy],
      [2,1,6*B],[1,2,6*B],[-1,-1,-3*D2]];
    let best = null;
    for (let i=0;i<lines.length;i++) for (let j=i+1;j<lines.length;j++) {
      const [a,b,c]=lines[i], [d,e,f]=lines[j], det=a*e-b*d;
      if (!det) continue;
      const X=(c*e-b*f)/det, Y=(a*f-c*d)/det;
      if (!Number.isInteger(X) || !Number.isInteger(Y)) throw new Error('Unexpected lattice denominator');
      if (!lines.every(([p,q,r])=>p*X+q*Y<=r)) continue;
      const z=3*X+2*Y;
      if (!best || better(z,best.z,sense) || (z===best.z && (X<best.X || (X===best.X && Y<best.Y)))) best={X,Y,z};
    }
    return best;
  }
  function solve(settings) {
    validate(settings);
    const {B,D2,sense,order,tighten}=settings;
    const pending=[{id:1,parent:null,edge:'Root',box:[0,B,0,B],inherited:null}];
    let nextId=2, incumbent=null;
    const steps=[], nodes=[];
    while (pending.length) {
      const node=pending.pop(), lp=relaxation(B,D2,node.box,sense);
      const bound=lp ? (tighten ? 6*(sense==='max'?Math.floor(lp.z/6):Math.ceil(lp.z/6)) : lp.z) : null;
      let status, reason, children=[];
      if (!lp) { status='infeasible'; reason='LP infeasible: no integer point in this node.'; }
      else if (incumbent && !better(bound,incumbent.z,sense)) {
        status='bound'; reason='Node bound cannot improve the current feasible score.';
      } else if (lp.X%6===0 && lp.Y%6===0) {
        status='integer'; incumbent={X:lp.X,Y:lp.Y,z:lp.z,node:node.id};
        reason='LP optimizer is integral: update incumbent and close node.';
      } else {
        status='branched';
        const axis=lp.X%6!==0?'x':'y', k=axis==='x'?0:2, v=(k===0?lp.X:lp.Y)/6;
        const lo=Math.floor(v), hi=Math.ceil(v), left=node.box.slice(), right=node.box.slice();
        left[k+1]=lo; right[k]=hi;
        children=[{id:nextId++,parent:node.id,edge:axis+' ≤ '+lo,box:left,inherited:bound},
          {id:nextId++,parent:node.id,edge:axis+' ≥ '+hi,box:right,inherited:bound}];
        pending.push(...(order==='left'?[children[1],children[0]]:children));
        reason='Fractional '+axis+': split into '+children[0].edge+' and '+children[1].edge+'.';
      }
      const processed={...node,lp,bound,status,reason,children:children.map(c=>c.id)};
      nodes.push(processed);
      const values=pending.map(n=>n.inherited);
      if (incumbent) values.push(incumbent.z);
      const global=values.length?(sense==='max'?Math.max(...values):Math.min(...values)):null;
      steps.push({node:processed,incumbent,frontier:pending.slice().reverse(),global,
        terminal:pending.length===0?(incumbent?'optimal':'infeasible'):null});
    }
    return {settings,steps,nodes};
  }
  function fraction(n) {
    if (n===null || n===undefined) return 'Not available';
    const divisor=[6,3,2,1].find(d=>n%d===0);
    return divisor===6?String(n/6):(n/divisor)+'/'+(6/divisor);
  }
  return {solve,relaxation,fraction};
});
