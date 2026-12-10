"""OPT-005: exact rational arithmetic for the synthetic runtime model.

Python 3.10+; standard library only. Use strings or Fraction for fractions.
No grid search is used to certify the continuous optimum.
"""
from fractions import Fraction

DOMAINS = ("continuous", "integer", "binary")


def bounded(value):
    if type(value) not in (int, str, Fraction):
        raise ValueError("Use an integer, a fraction string, or Fraction.")
    try:
        x = Fraction(value)
    except (ValueError, ZeroDivisionError) as error:
        raise ValueError("Supply a finite rational number.") from error
    if not 0 <= x <= 6:
        raise ValueError("The teaching range is 0 through 6.")
    return x


def score(x):
    return 10 * x - 2 * x * x


def allowed(kind, upper, candidate):
    if kind not in DOMAINS:
        raise ValueError("Choose continuous, integer or binary.")
    upper, x = bounded(upper), bounded(candidate)
    in_domain = (kind == "continuous" or
                 (kind == "integer" and x.denominator == 1) or
                 (kind == "binary" and x in (0, 1)))
    return in_domain and x <= upper


def solve(kind, upper="4"):
    if kind not in DOMAINS:
        raise ValueError("Choose continuous, integer or binary.")
    upper = bounded(upper)
    if kind == "continuous":
        best = min(upper, Fraction(5, 2))
        return (best,), score(best)
    candidates = range(2) if kind == "binary" else range(7)
    feasible = tuple(Fraction(x) for x in candidates if x <= upper)
    value = max(score(x) for x in feasible)
    return tuple(x for x in feasible if score(x) == value), value


if __name__ == "__main__":
    expected = {
        "continuous": ((Fraction(5, 2),), Fraction(25, 2)),
        "integer": ((Fraction(2), Fraction(3)), Fraction(12)),
        "binary": ((Fraction(1),), Fraction(8)),
    }
    for kind in DOMAINS:
        points, value = solve(kind)
        assert (points, value) == expected[kind]
        print(f"{kind}: x = {', '.join(map(str, points))}; score = {value}")
    assert not allowed("integer", "4", "5/2")
    assert not allowed("binary", "1/2", "1")
    assert solve("integer", "5/2") == ((Fraction(2),), Fraction(12))
    assert all(solve(kind, "0") == ((Fraction(0),), 0) for kind in DOMAINS)
    print("PASS: domain membership, tied optima, capacity and zero-limit cases.")
