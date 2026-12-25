"""OPT-013: greedy, local improvement and exact 0–1 selection.
Six projects, one capacity; all arithmetic and LP bounds are exact.
No third-party package is required.
"""
from fractions import Fraction
import json
import sys

PRESETS = {
    "trap": [(6, 14), (5, 11), (5, 11), (3, 4), (2, 2), (1, 1)],
    "improve": [(6, 16), (3, 7), (4, 9), (5, 10), (5, 10), (7, 15)],
    "coincide": [(6, 15), (7, 14), (8, 13), (9, 12), (10, 10), (11, 9)],
    "ties": [(2, 4), (2, 4), (4, 8), (4, 8), (6, 12), (6, 12)],
    "zero": [(1, 0), (2, 0), (3, 0), (4, 0), (5, 0), (6, 0)],
}


def plan(items, mask):
    chosen = [i for i in range(len(items)) if mask & (1 << i)]
    return dict(mask=mask, weight=sum(items[i][0] for i in chosen),
                value=sum(items[i][1] for i in chosen))


def rank(items, policy):
    def key(i):
        w, v = items[i]
        return {"density": -Fraction(v, w), "benefit": -v,
                "lightest": w}[policy], i
    return sorted(range(len(items)), key=key)


def lp_bound(items, capacity):
    """Fractional packing is the exact LP optimum for this model."""
    remaining, whole, parts = capacity, 0, []
    for i in rank(items, "density"):
        w, v = items[i]
        if not remaining or not v:
            break
        take = min(w, remaining)
        parts.append(dict(i=i, take=take, w=w, value=v))
        remaining -= take
        if take < w:
            num, den = whole * w + take * v, w
            return dict(num=num, den=den, floor=num // den, parts=parts)
        whole += v
    return dict(num=whole, den=1, floor=whole, parts=parts)


def heuristic(items, capacity, policy="density", improve=False):
    current, greedy, local = plan(items, 0), [], []
    for i in rank(items, policy):
        trial = plan(items, current["mask"] | (1 << i))
        accepted = trial["weight"] <= capacity and items[i][1] > 0
        if accepted:
            current = trial
        reason = ("zero benefit" if not items[i][1]
                  else "fits" if accepted else "exceeds capacity")
        greedy.append(dict(i=i, accepted=accepted, reason=reason, plan=current))
    constructed, checks = current, 0
    if improve:
        while True:
            # Generate neighbors independently by symmetric difference.
            # Add one, or remove one and add one. All have a new member.
            moves = []
            for mask in range(1 << len(items)):
                added = (mask & ~current["mask"]).bit_count()
                removed = (current["mask"] & ~mask).bit_count()
                if added == 1 and removed <= 1:
                    moves.append(plan(items, mask))
            feasible = [p for p in moves if p["weight"] <= capacity
                        and p["value"] > current["value"]]
            nxt = min(feasible, key=lambda p: (-p["value"], p["mask"])) if feasible else current
            changed = nxt["mask"] != current["mask"]
            local.append({"from": current, "to": nxt, "checks": len(moves),
                          "changed": changed})
            checks += len(moves)
            current = nxt
            if not changed:
                break
    return dict(constructed=constructed, final=current, greedy=greedy,
                local=local, itemChecks=len(greedy), neighborChecks=checks)


def enumerate_prefix(items, capacity, budget, seed=0):
    total = 1 << len(items)
    if not 0 <= budget <= total or not 0 <= seed < total:
        raise ValueError("invalid budget or seed")
    best = initial = plan(items, seed)
    if best["weight"] > capacity:
        raise ValueError("infeasible seed")
    events = []
    for mask in range(budget):
        candidate = plan(items, mask)
        feasible = candidate["weight"] <= capacity
        changed = feasible and (-candidate["value"], mask) < (-best["value"], best["mask"])
        if changed:
            best = candidate
        events.append(dict(candidate=candidate, feasible=feasible,
                           changed=changed, best=best))
    lp = lp_bound(items, capacity)
    complete = budget == total
    upper = best["value"] if complete else lp["floor"]
    return dict(initial=initial, best=best, events=events, budget=budget,
                total=total, lp=lp, upper=upper, gap=upper-best["value"],
                complete=complete, certified=upper == best["value"])


def main():
    if "--json" in sys.argv:
        cases = json.load(sys.stdin)
        results = []
        for case in cases:
            items, B = case["items"], case["B"]
            h = heuristic(items, B, case["policy"], case["improve"])
            seed = h["final"]["mask"] if case["seed"] else 0
            results.append([h, enumerate_prefix(items, B, case["budget"], seed)])
        json.dump(results, sys.stdout, separators=(",", ":"))
        return
    for name in ("trap", "improve", "coincide"):
        items = PRESETS[name]
        h = heuristic(items, 10, improve=True)
        result = enumerate_prefix(items, 10, 64, h["final"]["mask"])
        lp = result["lp"]
        print(name, "greedy", h["constructed"]["value"],
              "local", h["final"]["value"],
              "LP bound", Fraction(lp["num"], lp["den"]),
              "exact optimum", result["best"]["value"],
              "subsets", result["budget"])


if __name__ == "__main__":
    main()
