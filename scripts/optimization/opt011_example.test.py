import importlib.util
import pathlib
import unittest
from scipy.optimize import Bounds, LinearConstraint, linprog, milp
import numpy as np

ROOT = pathlib.Path(__file__).resolve().parents[2]
spec = importlib.util.spec_from_file_location("bb", ROOT / "assets/code/optimization/opt011_example.py")
bb = importlib.util.module_from_spec(spec)
spec.loader.exec_module(bb)


class BranchAndBoundTests(unittest.TestCase):
    def test_default_trace_and_status(self):
        incumbent, trace = bb.branch_and_bound()
        self.assertEqual(incumbent, (18, 6, 66))
        self.assertEqual([(r["node"], r["status"], r["bound"]) for r in trace],
                         [(1, "branched", 70), (3, "integer", 66), (2, "bound", 66)])
        self.assertEqual(bb.branch_and_bound(sense="min")[0], (6, 18, 54))
        self.assertIsNone(bb.branch_and_bound(7, 9)[0])
        self.assertIsNone(bb.branch_and_bound(7, 10)[0])
        self.assertEqual(bb.branch_and_bound(0, 0)[0], (0, 0, 0))

    def test_all_settings_against_enumeration_and_highs(self):
        for B in range(13):
            for D2 in range(17):
                A = [[2, 1], [1, 2], [-1, -1]]
                rhs = [B, B, -D2 / 2]
                vals = [3*x+2*y for x in range(B+1) for y in range(B+1)
                        if 2*x+y <= B and x+2*y <= B and 2*(x+y) >= D2]
                for sense in ("max", "min"):
                    best = (max if sense == "max" else min)(vals) if vals else None
                    c = np.array([-3, -2] if sense == "max" else [3, 2])
                    ref = milp(c, integrality=[1, 1], bounds=Bounds([0, 0], [B, B]),
                               constraints=LinearConstraint(A, [-np.inf]*3, rhs))
                    self.assertEqual(ref.status, 0 if vals else 2)
                    if vals:
                        self.assertAlmostEqual(ref.fun * (-1 if sense == "max" else 1), best)
                    bounds_checked = {}
                    for order in ("left", "right"):
                        for tighten in (False, True):
                            incumbent, trace = bb.branch_and_bound(B, D2, sense, order, tighten)
                            self.assertEqual(incumbent[2] if incumbent else None,
                                             None if best is None else 6*best)
                            previous = None
                            for row in trace:
                                box = row["box"]
                                if box not in bounds_checked:
                                    lp = linprog(c, A_ub=A, b_ub=rhs,
                                                 bounds=[box[:2], box[2:]], method="highs")
                                    bounds_checked[box] = lp
                                lp = bounds_checked[box]
                                p = row["lp"]
                                self.assertEqual(lp.status, 2 if p is None else 0)
                                if p:
                                    self.assertAlmostEqual(lp.fun * (-1 if sense == "max" else 1), p[2]/6)
                                if row["status"] == "bound":
                                    self.assertIsNotNone(previous)
                                    self.assertTrue(row["bound"] <= previous[2] if sense == "max"
                                                    else row["bound"] >= previous[2])
                                if row["status"] == "integer":
                                    self.assertEqual(p[0] % 6, 0)
                                    self.assertEqual(p[1] % 6, 0)
                                if best is not None:
                                    self.assertTrue(row["global_bound"] >= 6*best if sense == "max"
                                                    else row["global_bound"] <= 6*best)
                                previous = row["incumbent"]
                            self.assertEqual(trace[-1]["frontier"], [])

    def test_download_is_inline_source(self):
        source = (ROOT / "assets/code/optimization/opt011_example.py").read_text()
        lesson = (ROOT / "optimization/learn/algorithms/branch-and-bound.md").read_text()
        self.assertIn("```python\n" + source + "```", lesson)


if __name__ == "__main__":
    unittest.main()
