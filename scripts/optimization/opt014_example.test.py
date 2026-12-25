"""Independent combinations/HiGHS checks and full cross-language replay."""
import itertools
import json
from pathlib import Path
import subprocess
import sys
import unittest
import numpy as np
from scipy.optimize import Bounds, LinearConstraint, milp, linprog

ROOT = Path(__file__).resolve().parents[2]
sys.path.insert(0, str(ROOT / "assets/code/optimization"))
from opt014_example import PRESETS, gaps, solve, stop


def oracle(items, capacity):
    return max(sum(v for (_, v), flag in zip(items, flags) if flag)
               for flags in itertools.product((0, 1), repeat=len(items))
               if sum(w for (w, _), flag in zip(items, flags) if flag) <= capacity)


class LogTests(unittest.TestCase):
    def test_full_cross_language_rows(self):
        cases = []
        for items, cap, sense, shift, warm in itertools.product(
                PRESETS.values(), range(31), ("max", "min"),
                (0, -19, -20, -22), (False, True)):
            cases.append(dict(settings=dict(items=items, capacity=cap, sense=sense,
                                            shift=shift, warm=warm),
                              stop=dict(limit=4 if warm else 20,
                                        relativeBP=2000, absolute=1)))
        script = """
const m=require('./assets/js/optimization/solver-logs-model.js');
let input='';process.stdin.on('data',c=>input+=c);process.stdin.on('end',()=>{
const result=JSON.parse(input).map(c=>{
const rows=m.solve(c.settings),result=m.stop(rows,c.stop);
return {rows:rows.map(r=>({...r,relative:r.relative===Infinity?'Infinity':r.relative})),result};
});process.stdout.write(JSON.stringify(result));});
"""
        actual = json.loads(subprocess.check_output(["node", "-e", script], cwd=ROOT,
                                                    input=json.dumps(cases), text=True))
        count = 0
        for case, js in zip(cases, actual, strict=True):
            rows = solve(**case["settings"])
            result = stop(rows, **case["stop"])
            for row in rows:
                if row["relative"] == float("inf"):
                    row["relative"] = "Infinity"
            self.assertEqual({"rows": rows, "result": result}, js)
            count += len(rows)
        print(f"OPT-014 cross-language {len(cases)} configurations, {count} rows")

    def test_independent_highs_and_exhaustive(self):
        checks = 0
        for items, cap, sense in itertools.product(PRESETS.values(), range(31), ("max", "min")):
            n = len(items)
            w, v = np.array(items).T
            sign = 1 if sense == "max" else -1
            # Both displayed directions optimize raw benefit.
            c = -v.astype(float)
            lp = linprog(c, A_ub=[w], b_ub=[cap], bounds=[(0, 1)]*n, method="highs")
            ip = milp(c, integrality=np.ones(n), bounds=Bounds(np.zeros(n), np.ones(n)),
                      constraints=LinearConstraint(w, -np.inf, cap))
            self.assertTrue(lp.success and ip.success)
            exact = oracle(items, cap)
            self.assertAlmostEqual(-ip.fun, exact, places=7)
            rows = solve(items, cap, sense=sense, warm=False)
            self.assertEqual(rows[0]["bound"], sign*int(np.floor(-lp.fun+1e-8)))
            for row in rows:
                if sense == "max":
                    self.assertGreaterEqual(row["bound"], exact)
                else:
                    self.assertLessEqual(row["bound"], -exact)
                if row["plan"] is not None:
                    self.assertLessEqual(row["plan"]["weight"], cap)
                    self.assertLessEqual(row["plan"]["value"], exact)
            self.assertEqual(rows[-1]["inc"], sign*exact)
            self.assertEqual(rows[-1]["absolute"], 0)
            checks += 1
        print(f"OPT-014 independent HiGHS {checks} LP and {checks} MILP solves")

    def test_edge_conventions_and_result(self):
        self.assertEqual(gaps(0, 0, "min"), (0, 0))
        self.assertEqual(gaps(0, 3, "max"), (3, float("inf")))
        self.assertEqual(gaps(None, 3, "max"), (None, None))
        self.assertEqual(gaps(-1, 2, "max"), (3, 3))
        rows = solve(PRESETS["trap"], 10)
        self.assertEqual(stop(rows, 4), dict(index=4, status="NODE_LIMIT"))
        self.assertEqual(stop(rows, 0, 2000), dict(index=0, status="GAP_TARGET"))
        self.assertEqual(stop(rows, 9), dict(index=9, status="OPTIMAL"))
        self.assertEqual(stop(solve(PRESETS["zero"], 10), 0), dict(index=0, status="OPTIMAL"))


if __name__ == "__main__":
    unittest.main()
