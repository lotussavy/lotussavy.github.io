"""Exact OPT-008 policy checks and an independent integer-solver oracle."""
import importlib.util
from pathlib import Path
from fractions import Fraction as F
import random
import unittest
import numpy as np
from scipy.optimize import Bounds, LinearConstraint, milp

ROOT=Path(__file__).resolve().parents[2]
SOURCE=ROOT/"assets/code/optimization/opt008_example.py"
spec=importlib.util.spec_from_file_location("opt008",SOURCE)
example=importlib.util.module_from_spec(spec)
spec.loader.exec_module(example)


class ModelAuditTests(unittest.TestCase):
    def test_exact_results_units_ties_and_omissions(self):
        r=example.solve()
        self.assertEqual(r,dict(status="optimal",feasible=(2,3,4),optimal=(4,),value=20))
        self.assertEqual(r,example.solve(units="minutes"))
        self.assertEqual(example.solve(units="mismatch")["feasible"],None)
        self.assertEqual(example.solve(declared=True,units="mismatch"),r)
        self.assertEqual(example.solve(demandOn=False)["optimal"],(6,))
        self.assertFalse(example.audit(6,demandOn=False)["feasible"])
        self.assertEqual(example.solve(minimumOn=False)["value"],20)
        self.assertFalse(example.audit(0,minimumOn=False)["feasible"])
        self.assertEqual(example.solve(price=5)["value"],-4)
        self.assertEqual(example.solve(price=7)["optimal"],(2,3,4))
        self.assertEqual(example.solve(minimum=5)["status"],"infeasible")
        self.assertEqual([example.solve(time=t,demand=d)["value"] for t,d in [(3,4),(4,4),(3,6),(1,4)]],[20,20,30,10])

    def test_validation_and_independent_policy_checks(self):
        for bad in ({"time":"1/4"},{"minimum":13},{"price":True},{"cost":-1},{"demandOn":1},{"units":"seconds"},{"unknown":0}):
            with self.assertRaises(ValueError): example.solve(**bad)
        with self.assertRaises(ValueError): example.solve(declared="false")
        self.assertFalse(example.audit("5/2")["checks"]["domain"])
        self.assertTrue(example.audit(4,units="mismatch",demandOn=False,minimumOn=False)["feasible"])
        self.assertEqual(example.solve(time=0,minimum=0)["optimal"],(0,))

    def test_displayed_code_matches_download(self):
        source=(ROOT/"optimization/learn/modeling/model-assumptions-and-validation.md").read_text()
        fence=chr(96)*3
        code=source.split(fence+"python\n",1)[1].split("\n"+fence,1)[0]
        self.assertEqual(code+"\n",SOURCE.read_text())

    def test_640_encoded_and_declared_models_against_highs(self):
        fixtures=[{},{"time":0},{"time":"1/2"},{"time":1},
                  {"demand":0,"minimum":0},{"minimum":5},{"minimum":0},
                  {"time":6,"demand":12,"minimum":12}]
        cases=[dict(f,price=p,cost=7,demandOn=bool(flags&1),minimumOn=bool(flags&2),units=u)
               for f in fixtures for p in [5,7,12] for flags in range(4) for u in ["hours","minutes"]]
        rng=random.Random(8008)
        for _ in range(128):
            cases.append(dict(time=F(rng.randrange(13),2),demand=rng.randrange(13),minimum=rng.randrange(13),
                              price=rng.randrange(21),cost=rng.randrange(21),demandOn=bool(rng.randrange(2)),
                              minimumOn=bool(rng.randrange(2)),units=rng.choice(["hours","minutes"])))
        count=0
        for changes in cases:
            s=example.settings(**changes)
            for declared in [False,True]:
                coefficient=30 if declared or s["units"]=="minutes" else 0.5
                capacity=float(60*s["time"] if declared or s["units"]=="minutes" else s["time"])
                rows,upper=[[coefficient]],[capacity]
                if declared or s["demandOn"]: rows.append([1]); upper.append(float(s["demand"]))
                if declared or s["minimumOn"]: rows.append([-1]); upper.append(-float(s["minimum"]))
                result=milp([float(s["cost"]-s["price"])],integrality=[1],bounds=Bounds([0],[12]),
                            constraints=LinearConstraint(rows,-np.inf,upper),options={"mip_rel_gap":0})
                expected=example.solve(declared=declared,**changes)
                with self.subTest(declared=declared,changes=changes):
                    if expected["value"] is None: self.assertEqual(result.status,2)
                    else:
                        self.assertTrue(result.success,result.message)
                        self.assertAlmostEqual(-result.fun,float(expected["value"]),places=7)
                        self.assertAlmostEqual(result.x[0],round(result.x[0]),places=7)
                        if declared: self.assertTrue(example.audit(int(round(result.x[0])),**changes)["feasible"])
                count+=1
        self.assertEqual(count,640)


if __name__=="__main__": unittest.main()
