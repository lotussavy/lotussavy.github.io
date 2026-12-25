import importlib.util
import json
import pathlib
import subprocess
import unittest
import numpy as np
from scipy.optimize import Bounds, LinearConstraint, linprog, milp

ROOT = pathlib.Path(__file__).resolve().parents[2]
spec = importlib.util.spec_from_file_location("bc", ROOT / "assets/code/optimization/opt012_example.py")
bc = importlib.util.module_from_spec(spec)
spec.loader.exec_module(bc)
POLICIES = ("none", "capacity", "delivery", "variable", "local", "all")


class BranchAndCutTests(unittest.TestCase):
    def test_worked_examples(self):
        t = bc.branch_and_cut()
        self.assertEqual(t[0], (18, 6, 66))
        self.assertEqual(t[2], 2)
        self.assertEqual(t[1][0][4:7], ((14, 14, 70), (18, 6, 66), (1, 1, 4)))
        self.assertEqual(bc.branch_and_cut(policy="none")[2], 3)
        p, trace, solves = bc.branch_and_cut(sense="min", policy="local")
        self.assertEqual(p, (6, 18, 54))
        self.assertEqual(solves, 7)
        self.assertEqual([r[6] for r in trace if r[0] == "cut"], [(-1, 0, -1), (-1, 0, -2)])
        self.assertIsNone(bc.branch_and_cut(D2=9)[0])

    def test_exhaustive_cross_language_trace_and_highs(self):
        # Independently reproduce every JS trace using Python column endpoints.
        js = """
const m=require('./assets/js/optimization/branch-and-cut-model.js');
const all=[],p=x=>x?[x.X,x.Y,x.z]:null;
for(let B=0;B<=12;B++)for(let D2=0;D2<=16;D2++)for(const sense of ['max','min'])
for(const order of ['left','right'])for(const policy of ['none','capacity','delivery','variable','local','all']){
const t=m.solve({B,D2,sense,order,policy});
all.push([p(t.incumbent),t.lpSolves,t.events.map(e=>e.type==='cut'?
['cut',e.node.id,e.node.box,e.node.cuts.map(c=>[c.a,c.b,c.r]),p(e.before.best),p(e.after.best),[e.cut.a,e.cut.b,e.cut.r]]:
[e.node.status,e.node.id,e.node.box,e.node.cuts.map(c=>[c.a,c.b,c.r]),p(e.node.lp.best),p(e.incumbent),null])]);}
console.log(JSON.stringify(all));
"""
        expected = iter(json.loads(subprocess.check_output(["node", "-e", js], cwd=ROOT, text=True)))
        lp_checks = milp_checks = 0
        for B in range(13):
            for D2 in range(17):
                original_A = [[2, 1], [1, 2], [-1, -1]]
                original_rhs = [B, B, -D2 / 2]
                vals = [(x, y, 3*x+2*y) for x in range(B+1) for y in range(B+1)
                        if 2*x+y <= B and x+2*y <= B and 2*(x+y) >= D2]
                for sense in ("max", "min"):
                    best = (max if sense == "max" else min)(v[2] for v in vals) if vals else None
                    sign = -1 if sense == "max" else 1
                    c = sign * np.array([3, 2])
                    ref = milp(c, integrality=[1, 1], bounds=Bounds([0, 0], [B, B]),
                               constraints=LinearConstraint(original_A, [-np.inf]*3, original_rhs))
                    milp_checks += 1
                    self.assertEqual(ref.status, 0 if vals else 2)
                    if vals:
                        self.assertAlmostEqual(ref.fun * sign, best)
                    cache = {}
                    def checked(box, cuts, p):
                        nonlocal lp_checks
                        key = (box, cuts)
                        if key not in cache:
                            A = original_A + [[a, b] for a, b, _ in cuts]
                            rhs = original_rhs + [r for _, _, r in cuts]
                            cache[key] = linprog(c, A_ub=A, b_ub=rhs,
                                                 bounds=[box[:2], box[2:]], method="highs")
                            lp_checks += 1
                        q = cache[key]
                        self.assertEqual(q.status, 2 if p is None else 0)
                        if p:
                            self.assertAlmostEqual(q.fun * sign, p[2]/6)
                    for order in ("left", "right"):
                        for policy in POLICIES:
                            incumbent, trace, solves = bc.branch_and_cut(B, D2, sense, order, policy)
                            observed = json.loads(json.dumps([incumbent, solves, trace]))
                            self.assertEqual(observed, next(expected))
                            self.assertEqual(incumbent[2] if incumbent else None, None if best is None else 6*best)
                            for status, _, box, cuts, p, q, cut in trace:
                                checked(box, cuts[:-1] if status == "cut" else cuts, p)
                                if status == "cut":
                                    checked(box, cuts, q)
                                    a, b, r = cut
                                    self.assertGreater(a*p[0]+b*p[1], 6*r)
                                for x, y, _ in vals:
                                    if box[0] <= x <= box[1] and box[2] <= y <= box[3]:
                                        self.assertTrue(all(a*x+b*y <= r for a,b,r in cuts))
        self.assertIsNone(next(expected, None))
        print(f"Cross-checked 5,304 JS/Python traces, {lp_checks} distinct HiGHS LPs and {milp_checks} HiGHS MILPs.")

    def test_download_source_identity(self):
        src = (ROOT / "assets/code/optimization/opt012_example.py").read_text()
        lesson = (ROOT / "optimization/learn/algorithms/branch-and-cut.md").read_text()
        self.assertIn("```python\n" + src + "```", lesson)


if __name__ == "__main__":
    unittest.main()
