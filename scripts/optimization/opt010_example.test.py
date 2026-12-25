"""Independent numerical checks of exact Python example against HiGHS."""
import importlib.util
from pathlib import Path
import unittest
import numpy as np
from scipy.optimize import linprog, milp, Bounds, LinearConstraint

ROOT = Path(__file__).resolve().parents[2]
source = ROOT / "assets/code/optimization/opt010_example.py"
spec = importlib.util.spec_from_file_location("opt010", source)
m = importlib.util.module_from_spec(spec)
spec.loader.exec_module(m)


class Tests(unittest.TestCase):
    def test_all_settings_against_highs(self):
        A = np.array([[2,1],[1,2],[-1,-1]])
        for B in range(13):
            for D2 in range(17):
                b = np.array([B,B,-D2/2])
                for sense in ("max","min"):
                    with self.subTest(B=B,D2=D2,sense=sense):
                        sign = -1 if sense == "max" else 1
                        c = sign*np.array([3,2])
                        lp = linprog(c,A_ub=A,b_ub=b,bounds=(0,None),method="highs")
                        ip = milp(c,integrality=np.ones(2),bounds=Bounds(0,np.inf),
                                  constraints=LinearConstraint(A,-np.inf,b))
                        actual = m.solve(B,D2,sense)
                        for oracle, v in zip((lp,ip),actual):
                            if oracle.status == 2:
                                self.assertIsNone(v)
                            else:
                                self.assertEqual(oracle.status,0,oracle.message)
                                self.assertAlmostEqual(sign*oracle.fun,float(v),places=7)

    def test_source_identity(self):
        page=(ROOT/"optimization/learn/algorithms/lp-relaxations-and-bounds.md").read_text()
        displayed=page.split("```python\n",1)[1].split("```",1)[0]
        self.assertEqual(displayed,source.read_text())

    def test_certificate_and_zero(self):
        self.assertEqual(m.solve(x=3,y=1)[6],0)
        self.assertIsNone(m.solve(B=0,D2=0,x=0,y=0)[7])
        self.assertIsNone(m.solve(x=12)[2])


if __name__=="__main__":
    unittest.main()
