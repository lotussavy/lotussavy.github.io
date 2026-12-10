"""Independent exact examples, integrality semantics and HiGHS verification."""
import importlib.util
from pathlib import Path
import random
import unittest
import warnings
from fractions import Fraction as F
import numpy as np
from scipy.optimize import Bounds, LinearConstraint, milp

# SciPy forwards this HiGHS option and warns because it is not in SciPy's
# short allowlist. Tighten integrality feasibility rather than loosening tests.

ROOT = Path(__file__).resolve().parents[2]
SOURCE = ROOT / "assets/code/optimization/opt007_example.py"
spec = importlib.util.spec_from_file_location("opt007", SOURCE)
example = importlib.util.module_from_spec(spec)
spec.loader.exec_module(example)


class IntegralityTests(unittest.TestCase):
    def test_exact_optima_bounds_and_rounding(self):
        for kind, value, point in (("lp", F(18), (F(3, 2), F(4))),
                                   ("mixed", F(35, 2), (F(1), F(9, 2))),
                                   ("integer", F(17), (F(2), F(3)))):
            self.assertEqual(example.solve(kind), dict(value=value, optimal=(point,)))
        self.assertGreater(2+4, F(11, 2))
        self.assertGreater(2*2+4, 7)
        self.assertLess(4*1+3*4, example.solve("integer")["value"])
        for kind in example.KINDS:
            self.assertEqual(example.solve(kind, time=5)["value"], 17)
            self.assertEqual(example.solve(kind, time=0)["value"], 0)
        thin = dict(time="1/2", minimum="1/2", minimumOn=True)
        self.assertEqual(example.solve("lp", **thin)["value"], 2)
        self.assertEqual(example.solve("mixed", **thin)["value"], F(3, 2))
        self.assertIsNone(example.solve("integer", **thin)["value"])
        self.assertEqual(len(example.solve("mixed", a=0, b=0, time=2, staff=4)["optimal"]), 5)

    def test_types_and_supported_settings(self):
        for changes in ({"time": "1/4"}, {"a": "1/2"}, {"staff": 16},
                        {"b": True}, {"minimumOn": 1}, {"unknown": 0}):
            with self.assertRaises(ValueError):
                example.solve("mixed", **changes)
        with self.assertRaises(ValueError):
            example.solve("binary")
        self.assertEqual(example.settings(time="11/2")["time"], F(11, 2))

    def test_displayed_source_matches_download(self):
        text = (ROOT / "optimization/learn/modeling/integer-and-mixed-integer-models.md").read_text()
        fence = chr(96)*3
        shown = text.split(fence+"python\n", 1)[1].split("\n"+fence, 1)[0]
        self.assertEqual(shown+"\n", SOURCE.read_text())

    def test_1854_cases_against_independent_highs_solver(self):
        warnings.filterwarnings("ignore", message="Unrecognized options detected:.*mip_feasibility_tolerance", category=RuntimeWarning)
        fixtures = [{}, {"time": 5}, {"time": 0},
                    {"time": "1/2", "minimum": "1/2", "minimumOn": True},
                    {"time": 0, "minimum": "1/2", "minimumOn": True},
                    {"time": 10, "staff": 15}, {"staff": "1/2"},
                    {"time": 2, "staff": 4}, {"minimum": 10, "minimumOn": True, "time": 10, "staff": 15},
                    {"minimum": "11/2", "minimumOn": True}]
        cases = [dict(f, a=a, b=b) for f in fixtures for a in range(7) for b in range(7)]
        rng = random.Random(7007)
        for _ in range(128):
            cases.append(dict(time=F(rng.randrange(21), 2), staff=F(rng.randrange(31), 2),
                              minimum=F(rng.randrange(21), 2), minimumOn=bool(rng.randrange(2)),
                              a=rng.randrange(7), b=rng.randrange(7)))
        count = 0
        for changes in cases:
            s = example.settings(**changes)
            rows, upper = [[1, 1], [2, 1]], [float(s["time"]), float(s["staff"])]
            if s["minimumOn"]:
                rows.append([-1, -1]); upper.append(-float(s["minimum"]))
            for kind, integrality in (("lp", [0, 0]), ("mixed", [1, 0]), ("integer", [1, 1])):
                actual = milp([-float(s["a"]), -float(s["b"])], integrality=integrality,
                              bounds=Bounds([0, 0], [5, 5]),
                              constraints=LinearConstraint(rows, -np.inf, upper),
                              # Disable presolve after reproducing incorrect
                              # reductions on half-hour mixed-domain fixtures.
                              # Keep exact-optimum and feasibility assertions.
                              options={"mip_rel_gap": 0, "presolve": False,
                                       "mip_feasibility_tolerance": 1e-9})
                expected = example.solve(kind, **changes)
                with self.subTest(kind=kind, changes=changes):
                    if expected["value"] is None:
                        self.assertEqual(actual.status, 2)
                    else:
                        self.assertTrue(actual.success, actual.message)
                        self.assertAlmostEqual(-actual.fun, float(expected["value"]), places=7)
                        x, y = actual.x
                        self.assertTrue(0-1e-7 <= x <= 5+1e-7 and 0-1e-7 <= y <= 5+1e-7)
                        self.assertLessEqual(x+y, float(s["time"])+1e-7)
                        self.assertLessEqual(2*x+y, float(s["staff"])+1e-7)
                        if s["minimumOn"]:
                            self.assertGreaterEqual(x+y, float(s["minimum"])-1e-7)
                        if kind != "lp":
                            self.assertAlmostEqual(x, round(x), places=7)
                        if kind == "integer":
                            self.assertAlmostEqual(y, round(y), places=7)
                count += 1
        self.assertEqual(count, 1854)


if __name__ == "__main__":
    unittest.main()
