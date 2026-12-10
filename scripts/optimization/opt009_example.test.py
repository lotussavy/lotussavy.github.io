"""Independent capacity-DP and HiGHS checks for the public enumeration example."""
import importlib.util
from itertools import permutations, product
from math import prod
from pathlib import Path
import unittest

ROOT = Path(__file__).resolve().parents[2]
spec = importlib.util.spec_from_file_location("opt009", ROOT / "assets/code/optimization/opt009_example.py")
m = importlib.util.module_from_spec(spec)
spec.loader.exec_module(m)
DATA = ((2, 3), (3, 4), (4, 5), (5, 8), (6, 9), (7, 10), (8, 11), (9, 12))


def dp(n, capacity, required):
    # For each exact effort, retain a count of all paths and the best-score ties.
    states = {0: (1, 0, ("",))}
    for effort, benefit in DATA[:n]:
        following = {}
        for used, (count, value, ties) in states.items():
            for bit in (0, 1):
                weight, score = used + bit*effort, value + bit*benefit
                if weight > capacity:
                    continue
                choices = tuple(s+str(bit) for s in ties)
                old = following.get(weight)
                if old is None:
                    following[weight] = count, score, choices
                else:
                    following[weight] = old[0]+count, max(old[1], score), (
                        choices if score > old[1] else old[2] if score < old[1] else old[2]+choices)
        states = following
    rows = [s for weight, s in states.items() if not required or weight > 0]
    count = sum(s[0] for s in rows)
    value = max((s[1] for s in rows), default=None)
    ties = {x for _, score, choices in rows if score == value for x in choices}
    return count, value, ties


class EnumerationTests(unittest.TestCase):
    def test_counts_and_input_validation(self):
        for n in range(61):
            for size in range(2, 11):
                self.assertEqual(m.counts(n, size), (prod([2]*n), prod([size]*n), prod(range(1, n+1))))
        for n in range(8):
            self.assertEqual(m.counts(n)[0], sum(1 for _ in product((0, 1), repeat=n)))
            self.assertEqual(m.counts(n)[2], sum(1 for _ in permutations(range(n))))
        for kw in ({"n": True}, {"capacity": 1.2}, {"required": 1}, {"order": "random"}, {"checked": 17}):
            with self.assertRaises(ValueError):
                m.search(**kw)

    def test_all_720_models_with_independent_dynamic_programming(self):
        self.assertEqual(m.ITEMS, DATA)
        for n, capacity, required in product(range(1, 9), range(45), (False, True)):
            count, value, ties = dp(n, capacity, required)
            for order in ("ascending", "descending"):
                result = m.search(n, capacity, required, order)
                self.assertEqual((result["feasible"], result["value"], set(result["ties"])), (count, value, ties))
                self.assertEqual(result["status"], "infeasible" if value is None else "optimal")

    def test_720_highs_integer_formulations(self):
        import numpy as np
        from scipy.optimize import Bounds, LinearConstraint, milp
        for n, capacity, required in product(range(1, 9), range(45), (False, True)):
            weights = np.array([w for w, _ in DATA[:n]], dtype=float)
            benefits = np.array([v for _, v in DATA[:n]], dtype=float)
            constraints = [LinearConstraint(weights, -np.inf, capacity)]
            if required:
                constraints.append(LinearConstraint(np.ones(n), 1, np.inf))
            result = milp(-benefits, integrality=np.ones(n), bounds=Bounds(np.zeros(n), np.ones(n)),
                          constraints=constraints, options={"mip_rel_gap": 0})
            expected = dp(n, capacity, required)[1]
            if expected is None:
                self.assertEqual(result.status, 2)
            else:
                self.assertEqual(result.status, 0)
                bits = np.rint(result.x).astype(int)
                self.assertLessEqual(float(weights @ bits), capacity)
                self.assertTrue(not required or sum(bits) >= 1)
                self.assertAlmostEqual(-result.fun, expected, places=7)
                self.assertEqual(int(benefits @ bits), expected)

    def test_partial_records_complete_ties_and_source_identity(self):
        self.assertEqual(m.search(checked=8)["value"], 9)
        self.assertEqual(m.search(checked=10)["status"], "incomplete")
        self.assertIsNone(m.search(order="descending", checked=1)["value"])
        self.assertEqual(set(m.search(capacity=6)["ties"]), {"0001", "1010"})
        for k in range(16):
            self.assertEqual(m.search(capacity=0, required=True, checked=k)["status"], "incomplete")
        self.assertEqual(m.search(capacity=0, required=True)["status"], "infeasible")
        self.assertEqual(m.search(capacity=0)["value"], 0)
        page = (ROOT / "optimization/learn/algorithms/enumeration-search-and-complexity.md").read_text()
        shown = page.split("```python\n", 1)[1].split("```", 1)[0]
        self.assertEqual(shown, (ROOT / "assets/code/optimization/opt009_example.py").read_text())


if __name__ == "__main__":
    unittest.main()
