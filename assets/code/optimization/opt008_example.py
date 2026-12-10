"""OPT-008: check written rules, units and a declared synthetic kit policy.

Python 3.10+; standard library only. Exact fractions and closed-form bounds.
Matching this policy is an internal check, not empirical model validation.
"""
from fractions import Fraction as F

DEFAULTS = dict(time=F(3), demand=4, minimum=2, price=12, cost=7,
                demandOn=True, minimumOn=True, units="hours")


def settings(**changes):
    if changes.keys() - DEFAULTS.keys():
        raise ValueError("Unknown setting.")
    s = dict(DEFAULTS, **changes)
    for key, upper in (("time", 6), ("demand", 12), ("minimum", 12),
                       ("price", 20), ("cost", 20)):
        if type(s[key]) not in (int, str, F):
            raise ValueError("Use integers, fraction strings or Fraction.")
        s[key] = F(s[key])
        step = 2 if key == "time" else 1
        if not 0 <= s[key] <= upper or (s[key]*step).denominator != 1:
            raise ValueError("Unsupported range or step.")
    if s["units"] not in ("hours", "minutes", "mismatch"):
        raise ValueError("Unknown time representation.")
    if any(type(s[k]) is not bool for k in ("demandOn", "minimumOn")):
        raise ValueError("Rule switches must be booleans.")
    return s


def solve(declared=False, **changes):
    if type(declared) is not bool:
        raise ValueError("declared must be boolean.")
    s = settings(**changes)
    if not declared and s["units"] == "mismatch":
        return dict(status="invalid units", feasible=None, optimal=(), value=None)
    # Normalize time first. Bounds, not sampled scores, certify this interval.
    upper = min(12, int(2*s["time"]),
                int(s["demand"]) if declared or s["demandOn"] else 12)
    lower = int(s["minimum"]) if declared or s["minimumOn"] else 0
    feasible = tuple(range(lower, upper+1))
    if not feasible:
        return dict(status="infeasible", feasible=(), optimal=(), value=None)
    margin = s["price"]-s["cost"]
    optimal = ((upper,) if margin > 0 else (lower,) if margin < 0 else feasible)
    return dict(status="optimal", feasible=feasible, optimal=optimal,
                value=margin*optimal[0])


def audit(n, **changes):
    s = settings(**changes)
    if type(n) not in (int, str, F):
        raise ValueError("Supply a rational candidate.")
    n = F(n)
    checks = dict(domain=n.denominator == 1 and 0 <= n <= 12,
                  time=30*n <= 60*s["time"], demand=n <= s["demand"],
                  minimum=n >= s["minimum"])
    return dict(feasible=all(checks.values()), checks=checks)


if __name__ == "__main__":
    reference = solve(declared=True)
    assert reference["optimal"] == (4,) and reference["value"] == 20
    assert solve(units="minutes") == solve(units="hours")
    broken = solve(demandOn=False)
    assert broken["optimal"] == (6,) and broken["value"] == 30
    assert not audit(6)["feasible"]
    hidden = solve(minimumOn=False)
    assert hidden["optimal"] == reference["optimal"]
    assert hidden["feasible"] != reference["feasible"]
    assert solve(units="mismatch")["status"] == "invalid units"
    assert solve(minimum=5)["status"] == "infeasible"
    assert solve(price=5)["optimal"] == (2,)
    assert solve(price=5, minimumOn=False)["optimal"] == (0,)
    assert solve(price=7)["optimal"] == (2, 3, 4)
    print("Default: sell4 kits, profit20. Missing demand: model chooses6, audit fails.")
    print("PASS: units, hidden omission, conflict, negative margin and complete ties.")
