"""Independent combinatorial, cross-language and HiGHS verification."""
import importlib.util
import itertools
import json
from pathlib import Path
import subprocess
import unittest
from fractions import Fraction

from scipy.optimize import Bounds, LinearConstraint, linprog, milp

ROOT = Path(__file__).resolve().parents[2]
SOURCE = ROOT / "assets/code/optimization/opt013_example.py"
spec = importlib.util.spec_from_file_location("opt013", SOURCE)
m = importlib.util.module_from_spec(spec)
spec.loader.exec_module(m)


class TestHeuristics(unittest.TestCase):
    def test_instructional_examples(self):
        for key, greedy, local, upper, optimum in (
            ("trap", 19, 19, Fraction(114, 5), 22),
            ("improve", 23, 25, Fraction(101, 4), 25),
            ("coincide", 15, 15, Fraction(161, 7), 15),
        ):
            items = m.PRESETS[key]
            h = m.heuristic(items, 10, improve=True)
            s = m.enumerate_prefix(items, 10, 64)
            self.assertEqual((greedy, local, optimum),
                             (h["constructed"]["value"], h["final"]["value"], s["best"]["value"]))
            self.assertEqual(Fraction(s["lp"]["num"], s["lp"]["den"]), upper)

    def test_cross_language_and_solver_oracles(self):
        cases = []
        for items in m.PRESETS.values():
            for B in range(31):
                weights, benefits = zip(*items)
                n = len(items)
                # Independent subset enumeration by combinations, not masks.
                feasible = [(sum(benefits[i] for i in comb), sum(1 << i for i in comb))
                            for k in range(n+1) for comb in itertools.combinations(range(n), k)
                            if sum(weights[i] for i in comb) <= B]
                z, mask = min(feasible, key=lambda a: (-a[0], a[1]))
                lp = linprog([-v for v in benefits], A_ub=[weights], b_ub=[B],
                             bounds=[(0, 1)]*n, method="highs")
                mi = milp([-v for v in benefits], integrality=[1]*n,
                          bounds=Bounds([0]*n, [1]*n),
                          constraints=LinearConstraint([weights], [-float("inf")], [B]))
                self.assertTrue(lp.success)
                self.assertTrue(mi.success)
                b = m.lp_bound(items, B)
                self.assertAlmostEqual(float(Fraction(b["num"], b["den"])), -lp.fun, places=7)
                self.assertAlmostEqual(z, -mi.fun, places=7)
                for policy, improve, seed, budget in itertools.product(
                        ["density", "benefit", "lightest"], [False, True], [False, True],
                        [0, 1, 7, 16, 32, 63, 64]):
                    h = m.heuristic(items, B, policy, improve)
                    s = m.enumerate_prefix(items, B, budget, h["final"]["mask"] if seed else 0)
                    self.assertLessEqual(h["final"]["weight"], B)
                    self.assertLessEqual(s["best"]["value"], z)
                    self.assertLessEqual(z, s["upper"])
                    if s["complete"]:
                        self.assertEqual((s["best"]["value"], s["best"]["mask"]), (z, mask))
                    cases.append(dict(items=items, B=B, policy=policy, improve=improve, seed=seed, budget=budget))
        # Batch chunks to bound memory and compare every event field exactly.
        js = """const fs=require('fs'),m=require('./assets/js/optimization/heuristics-model.js');
const out=JSON.parse(fs.readFileSync(0,'utf8')).map(c=>{const h=m.heuristic(c.items,c.B,c.policy,c.improve);return [h,m.enumerate(c.items,c.B,c.budget,c.seed?h.final.mask:0)];});process.stdout.write(JSON.stringify(out));"""
        for start in range(0, len(cases), 500):
            chunk = cases[start:start+500]
            py = json.loads(subprocess.check_output(["python3", str(SOURCE), "--json"],
                                                   input=json.dumps(chunk), text=True))
            other = json.loads(subprocess.check_output(["node", "-e", js], cwd=ROOT,
                                                      input=json.dumps(chunk), text=True))
            self.assertEqual(py, other)
        print(f"Cross-checked {len(cases):,} JS/Python prefix traces, 155 HiGHS LPs and 155 HiGHS MILPs.")

    def test_zero_ties_and_infeasible_seed(self):
        self.assertEqual(m.enumerate_prefix(m.PRESETS["zero"], 0, 0)["gap"], 0)
        self.assertTrue(m.enumerate_prefix(m.PRESETS["zero"], 0, 0)["certified"])
        self.assertEqual(m.enumerate_prefix([(2, 4), (2, 4)], 2, 4, 2)["best"]["mask"], 1)
        with self.assertRaises(ValueError):
            m.enumerate_prefix([(2, 4)], 0, 0, 1)


if __name__ == "__main__":
    unittest.main()
