"""Independent rational certificates, membership checks and published-code integrity."""
import importlib.util
from fractions import Fraction as F
from pathlib import Path
import unittest

ROOT = Path(__file__).resolve().parents[2]
SOURCE = ROOT / "assets/code/optimization/opt005_example.py"
spec = importlib.util.spec_from_file_location("opt005", SOURCE)
m = importlib.util.module_from_spec(spec)
spec.loader.exec_module(m)


class DomainTests(unittest.TestCase):
    def test_independent_certificates_and_ties(self):
        for quarter in range(25):
            cap = F(quarter, 4)
            k = cap.numerator // cap.denominator
            expected = {
                "continuous": (min(cap, F(5, 2)),),
                "integer": (F(k),) if k < 3 else (F(2), F(3)),
                "binary": (F(0 if cap < 1 else 1),),
            }
            for kind, points in expected.items():
                actual, value = m.solve(kind, cap)
                self.assertEqual(actual, points)
                self.assertEqual(value, F(25, 2) - 2 * (points[0] - F(5, 2)) ** 2)
                self.assertTrue(all(m.allowed(kind, cap, x) for x in actual))
        self.assertEqual(m.solve("integer", "5/2"), ((F(2),), 12))

    def test_membership_bounds_and_exact_non_grid_values(self):
        for half in range(13):
            for tenth in range(61):
                cap, x = F(half, 2), F(tenth, 10)
                for kind in m.DOMAINS:
                    in_domain = kind == "continuous" or (kind == "integer" and tenth % 10 == 0) or (kind == "binary" and tenth in (0, 10))
                    self.assertEqual(m.allowed(kind, cap, x), in_domain and x <= cap)
        for bad in (True, 0.5, None, "NaN", "1/0", "-1", "7"):
            with self.assertRaises(ValueError):
                m.solve("continuous", bad)
        with self.assertRaises(ValueError):
            m.solve("unsupported")

    def test_displayed_example_matches_the_download(self):
        lesson = (ROOT / "optimization/learn/modeling/variables-and-domains.md").read_text()
        fence = chr(96) * 3
        code = lesson.split(fence + "python\n", 1)[1].split("\n" + fence, 1)[0]
        self.assertEqual(code.rstrip(), SOURCE.read_text().rstrip())


if __name__ == "__main__":
    unittest.main()
