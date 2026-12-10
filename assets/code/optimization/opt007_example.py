"""OPT-007: exact LP, mixed-integer and integer comparison.

Python 3.10+; standard library only. Synthetic activity-hour model.
Returned LP vertices generate their convex hull; mixed slices are a UNION
of vertical intervals at integer x, never a filled polygon between them.
"""
from fractions import Fraction as F
from itertools import combinations

DEFAULTS = dict(time=F(11, 2), staff=F(7), minimum=F(1, 2),
                minimumOn=False, a=4, b=3)
KINDS = ("lp", "mixed", "integer")


def settings(**changes):
    if changes.keys() - DEFAULTS.keys():
        raise ValueError("Unknown model setting.")
    s = dict(DEFAULTS, **changes)
    for key, upper in (("time", 10), ("staff", 15), ("minimum", 10),
                       ("a", 6), ("b", 6)):
        if type(s[key]) not in (int, str, F):
            raise ValueError("Use integers, fraction strings or Fraction.")
        s[key] = F(s[key])
        scale = 1 if key in ("a", "b") else 2
        if not 0 <= s[key] <= upper or (s[key] * scale).denominator != 1:
            raise ValueError("Setting outside its teaching range or step.")
    if type(s["minimumOn"]) is not bool:
        raise ValueError("minimumOn must be boolean.")
    return s


def solve(kind, **changes):
    if kind not in KINDS:
        raise ValueError("Choose lp, mixed or integer.")
    s = settings(**changes)
    rows = [(-1, 0, 0), (0, -1, 0), (1, 0, 5), (0, 1, 5),
            (1, 1, s["time"]), (2, 1, s["staff"])]
    if s["minimumOn"]:
        rows.append((-1, -1, -s["minimum"]))

    def feasible(p):
        return all(a * p[0] + b * p[1] <= c for a, b, c in rows)

    candidates = set()
    if kind == "lp":
        for (a, b, c), (d, e, f) in combinations(rows, 2):
            det = a * e - b * d
            if det:
                candidates.add((F(c * e - b * f, det),
                                F(a * f - c * d, det)))
    elif kind == "integer":
        candidates = {(F(x), F(y)) for x in range(6) for y in range(6)}
    else:
        # Intersect each integer-x line with every nonvertical boundary.
        candidates = {(F(x), F(c - a * x, b)) for x in range(6)
                      for a, b, c in rows if b}
    candidates = tuple(sorted(p for p in candidates if feasible(p)))
    if not candidates:
        return dict(value=None, optimal=())
    values = {p: s["a"] * p[0] + s["b"] * p[1] for p in candidates}
    best = max(values.values())
    return dict(value=best, optimal=tuple(p for p in candidates if values[p] == best))


if __name__ == "__main__":
    expected = {"lp": (F(18), ((F(3, 2), F(4)),)),
                "mixed": (F(35, 2), ((F(1), F(9, 2)),)),
                "integer": (F(17), ((F(2), F(3)),))}
    for kind in KINDS:
        result = solve(kind)
        assert (result["value"], result["optimal"]) == expected[kind]
        print(f"{kind}: optimum {result['value']}; points {result['optimal']}")
    # Same objective and constraints: LP is an upper bound for maximization.
    assert solve("lp")["value"] >= solve("mixed")["value"] >= solve("integer")["value"]
    # A feasible relaxation does not imply a feasible integer model.
    thin = dict(time="1/2", minimum="1/2", minimumOn=True)
    assert solve("lp", **thin)["value"] == 2
    assert solve("mixed", **thin)["value"] == F(3, 2)
    assert solve("integer", **thin)["value"] is None
    print("PASS: three distinct optima, relaxation bound and integer infeasibility.")
