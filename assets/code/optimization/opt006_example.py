"""OPT-006: exact two-variable bounded LP by boundary intersections.

Python 3.10+; standard library only. All coefficients are synthetic.
The continuous region is not a slider grid. Optimal vertices describe
the entire optimal set through their convex combinations.
"""
from fractions import Fraction
from itertools import combinations

DEFAULTS = dict(time=8, staff=10, minimum=6, timeOn=True,
                staffOn=True, minimumOn=False, a=3, b=2)


def settings(**changes):
    if changes.keys() - DEFAULTS.keys():
        raise ValueError("Unknown model setting.")
    s = dict(DEFAULTS, **changes)
    for key, upper in (("time", 20), ("staff", 30), ("minimum", 20),
                       ("a", 6), ("b", 6)):
        if type(s[key]) is not int or not 0 <= s[key] <= upper:
            raise ValueError(f"{key} must be an integer in [0, {upper}].")
    for key in ("timeOn", "staffOn", "minimumOn"):
        if type(s[key]) is not bool:
            raise ValueError(f"{key} must be a boolean.")
    return s


def inequalities(s):
    # Each tuple (u, v, w) means u*x + v*y <= w.
    rows = [(-1, 0, 0), (0, -1, 0), (1, 0, 10), (0, 1, 10)]
    if s["timeOn"]:
        rows.append((1, 1, s["time"]))
    if s["staffOn"]:
        rows.append((2, 1, s["staff"]))
    if s["minimumOn"]:
        rows.append((-1, -1, -s["minimum"]))
    return rows


def solve(**changes):
    s = settings(**changes)
    rows, vertices = inequalities(s), set()
    for (a, b, c), (d, e, f) in combinations(rows, 2):
        determinant = a * e - b * d
        if not determinant:
            continue
        x = Fraction(c * e - b * f, determinant)
        y = Fraction(a * f - c * d, determinant)
        if all(u * x + v * y <= w for u, v, w in rows):
            vertices.add((x, y))
    vertices = tuple(sorted(vertices))
    if not vertices:
        return dict(status="infeasible", vertices=(), optimal_vertices=(),
                    value=None)
    values = {p: s["a"] * p[0] + s["b"] * p[1] for p in vertices}
    best = max(values.values())
    return dict(status="optimal", vertices=vertices,
                optimal_vertices=tuple(p for p in vertices if values[p] == best),
                value=best)


if __name__ == "__main__":
    result = solve()
    assert result["optimal_vertices"] == ((Fraction(2), Fraction(6)),)
    assert result["value"] == 18
    print("Default: (2, 6) hours; maximum score = 18 points.")
    print("Certificate: 3x+2y = (x+y)+(2x+y) <= 8+10 = 18.")
    tied = solve(a=2, b=1)
    assert tied["optimal_vertices"] == ((Fraction(2), Fraction(6)),
                                       (Fraction(5), Fraction(0)))
    print("With 2x+y: every point on the segment (2,6)--(5,0) scores 10.")
    assert solve(a=0, b=0)["optimal_vertices"] == result["vertices"]
    assert solve(minimumOn=True, minimum=9)["status"] == "infeasible"
    assert solve(minimumOn=True, minimum=8)["value"] == 18
    assert solve(time=0)["optimal_vertices"] == ((Fraction(0), Fraction(0)),)
    print("PASS: optimal edge, zero objective, empty, line and single-point cases.")
