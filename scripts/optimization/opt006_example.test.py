"""Independent OPT-006 checks, including a trusted HiGHS LP oracle."""
import importlib.util
from pathlib import Path
import random
import unittest
from fractions import Fraction
from scipy.optimize import linprog

ROOT = Path(__file__).resolve().parents[2]
SOURCE = ROOT / "assets/code/optimization/opt006_example.py"
spec = importlib.util.spec_from_file_location("example", SOURCE)
example = importlib.util.module_from_spec(spec)
spec.loader.exec_module(example)


class LinearProgramTests(unittest.TestCase):
    def test_reference_cases_and_certificates(self):
        r = example.solve()
        self.assertEqual(r["optimal_vertices"], ((Fraction(2), Fraction(6)),))
        self.assertEqual(r["value"], 18)
        self.assertEqual(example.solve(a=2, b=1)["optimal_vertices"],
                         ((Fraction(2), Fraction(6)), (Fraction(5), Fraction(0))))
        self.assertEqual(example.solve(a=0, b=0)["optimal_vertices"], r["vertices"])
        self.assertIsNone(example.solve(minimumOn=True, minimum=9)["value"])
        self.assertEqual(len(example.solve(minimumOn=True, minimum=8)["vertices"]), 2)
        self.assertEqual(example.solve(time=0)["vertices"], ((0, 0),))
        # Convex combinations of tied endpoints remain feasible and optimal.
        for t in (Fraction(0), Fraction(1, 3), Fraction(1, 2), Fraction(1)):
            x, y = 2 + 3 * t, 6 - 6 * t
            self.assertTrue(all(u * x + v * y <= w for u, v, w in example.inequalities(example.settings())))
            self.assertEqual(2 * x + y, 10)
        # A global upper bound plus attainment certifies the default.
        for x, y in r["vertices"]:
            self.assertEqual(3 * x + 2 * y, (x + y) + (2 * x + y))
            self.assertLessEqual(3 * x + 2 * y, 18)

    def test_parameter_validation_and_feasibility(self):
        for bad in ({"a": 7}, {"b": -1}, {"a": True}, {"b": 0.5},
                    {"time": "8"}, {"minimumOn": 1}, {"unknown": 0}):
            with self.assertRaises(ValueError):
                example.solve(**bad)
        rows = example.inequalities(example.settings())
        self.assertTrue(all(u * 3 + v * 4 <= w for u, v, w in rows))
        self.assertFalse(all(u * 10 + v * 10 <= w for u, v, w in rows))
        self.assertEqual(3 * 3 + 2 * 4, 17)
        self.assertEqual(example.solve(timeOn=False, staffOn=False)["value"], 50)

    def test_displayed_code_matches_download(self):
        lesson = (ROOT / "optimization/learn/modeling/linear-programs-and-geometry.md").read_text()
        fence = chr(96) * 3
        displayed = lesson.split(fence + "python\n", 1)[1].split("\n" + fence, 1)[0]
        self.assertEqual(displayed + "\n", SOURCE.read_text())

    def test_618_models_against_scipy_highs(self):
        fixtures = [{}, {"timeOn": False}, {"staffOn": False},
                    {"timeOn": False, "staffOn": False},
                    {"minimumOn": True, "minimum": 9},
                    {"minimumOn": True, "minimum": 8},
                    {"time": 0}, {"time": 0, "staff": 0},
                    {"timeOn": False, "minimumOn": True, "minimum": 20, "staff": 30},
                    {"timeOn": False, "staffOn": False, "minimumOn": True}]
        cases = [dict(f, a=a, b=b) for f in fixtures for a in range(7) for b in range(7)]
        rng = random.Random(6006)
        for _ in range(128):
            cases.append(dict(time=rng.randrange(21), staff=rng.randrange(31),
                              minimum=rng.randrange(21), a=rng.randrange(7), b=rng.randrange(7),
                              timeOn=bool(rng.randrange(2)), staffOn=bool(rng.randrange(2)),
                              minimumOn=bool(rng.randrange(2))))
        for changes in cases:
            s = example.settings(**changes)
            # Build solver rows directly, without the example's inequalities().
            rows, limits = [], []
            if s["timeOn"]:
                rows.append([1, 1]); limits.append(s["time"])
            if s["staffOn"]:
                rows.append([2, 1]); limits.append(s["staff"])
            if s["minimumOn"]:
                rows.append([-1, -1]); limits.append(-s["minimum"])
            actual = linprog([-s["a"], -s["b"]], A_ub=rows or None,
                             b_ub=limits or None, bounds=[(0, 10), (0, 10)], method="highs")
            expected = example.solve(**changes)
            with self.subTest(changes=changes):
                if expected["status"] == "infeasible":
                    self.assertEqual(actual.status, 2)
                else:
                    self.assertTrue(actual.success, actual.message)
                    self.assertAlmostEqual(-actual.fun, float(expected["value"]), places=7)
                    x, y = actual.x
                    self.assertTrue(all(u * x + v * y <= w + 1e-7 for u, v, w in example.inequalities(s)))
        self.assertEqual(len(cases), 618)


if __name__ == "__main__":
    unittest.main()
