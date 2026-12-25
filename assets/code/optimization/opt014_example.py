"""OPT-014: reproducible teaching search and gap-based stopping.
No third-party package needed. Node counts are not elapsed time.
"""
from fractions import Fraction
import json
import sys

PRESETS = {
    "trap": [(6, 14), (5, 11), (5, 11), (3, 4), (2, 2), (1, 1)],
    "coincide": [(6, 15), (7, 14), (8, 13), (9, 12), (10, 10), (11, 9)],
    "zero": [(1, 0), (2, 0), (3, 0), (4, 0), (5, 0), (6, 0)],
}


def gaps(inc, bound, sense):
    if sense not in ("max", "min"):
        raise ValueError("invalid sense")
    if inc is None or bound is None:
        return None, None
    if (sense == "max" and inc > bound) or (sense == "min" and inc < bound):
        raise ValueError("invalid ordered bounds")
    absolute = abs(inc - bound)
    relative = absolute / abs(inc) if inc else (float("inf") if absolute else 0)
    return absolute, relative


def solve(items, capacity, sense="max", shift=0, warm=True):
    if (not 1 <= len(items) <= 10 or
        any(not 1 <= w <= 100 or not 0 <= v <= 100 or
            type(w) is not int or type(v) is not int for w, v in items) or
        type(capacity) is not int or not 0 <= capacity <= 1000 or
        type(shift) is not int or abs(shift) > 1000 or
        sense not in ("max", "min") or type(warm) is not bool):
        raise ValueError("invalid teaching settings")
    sign = 1 if sense == "max" else -1
    n = len(items)
    rank = sorted(range(n), key=lambda i: (-Fraction(items[i][1], items[i][0]), i))
    next_id, incumbent, rows = 1, None, []
    if warm:
        weight = value = mask = 0
        for i in rank:
            w, v = items[i]
            if v and weight + w <= capacity:
                weight, value, mask = weight+w, value+v, mask | (1 << i)
        incumbent = dict(mask=mask, weight=weight, value=value)

    def make(k, mask, weight, value):
        nonlocal next_id
        remaining, upper = capacity-weight, Fraction(value)
        for i in rank:
            if i < k or not remaining:
                continue
            w, v = items[i]
            take = min(remaining, w)
            upper += Fraction(take*v, w)
            remaining -= take
        node = dict(id=next_id, k=k, mask=mask, weight=weight,
                    value=value, upper=upper.numerator // upper.denominator)
        next_id += 1
        return node

    pending = [make(0, 0, 0, 0)]

    def snapshot(event, node=None):
        raw = None if incumbent is None else incumbent["value"]
        candidates = [q["upper"] for q in pending]
        if raw is not None:
            candidates.append(raw)
        bound = sign*(max(candidates)+shift) if candidates else None
        inc = None if raw is None else sign*(raw+shift)
        absolute, relative = gaps(inc, bound, sense)
        rows.append(dict(nodes=len(rows), open=len(pending), event=event,
                         node=node["id"] if node else None,
                         nodeUpper=node["upper"] if node else None,
                         inc=inc, bound=bound, plan=incumbent,
                         absolute=absolute, relative=relative))

    snapshot("Warm start; root bounded" if warm else "Root bounded; no solution recorded")
    while pending and rows[-1]["absolute"] != 0:
        node = min(pending, key=lambda q: (-q["upper"], q["id"]))
        pending.remove(node)
        k, mask, weight, value = (node[key] for key in ("k", "mask", "weight", "value"))
        if incumbent is not None and node["upper"] <= incumbent["value"]:
            event = "Pruned by bound"
        elif k == n:
            incumbent = dict(mask=mask, weight=weight, value=value)
            event = "New feasible incumbent"
        else:
            w, v = items[k]
            if weight+w <= capacity:
                pending.append(make(k+1, mask | (1 << k), weight+w, value+v))
            pending.append(make(k+1, mask, weight, value))
            event = ("Branched: include / exclude" if weight+w <= capacity
                     else "Branched: include infeasible")
        snapshot(event, node)
    return rows


def stop(rows, limit, relativeBP=0, absolute=0):
    """Relative threshold in basis points (100 = 1%); absolute in objective units."""
    if any(type(x) is not int or x < 0 for x in (limit, relativeBP, absolute)):
        raise ValueError("invalid stop settings")
    for row in rows:
        a, inc = row["absolute"], row["inc"]
        if a == 0:
            return dict(index=row["nodes"], status="OPTIMAL")
        if a is not None and (a <= absolute or
                              (inc != 0 and a*10000 <= relativeBP*abs(inc))):
            return dict(index=row["nodes"], status="GAP_TARGET")
        if row["nodes"] >= limit:
            return dict(index=row["nodes"], status="NODE_LIMIT")
    raise ValueError("trace ended without a stopping condition")


if __name__ == "__main__":
    if "--json" in sys.argv:
        output = []
        for case in json.load(sys.stdin):
            rows = solve(**case["settings"])
            result = stop(rows, **case["stop"])
            for row in rows:
                if row["relative"] == float("inf"):
                    row["relative"] = "Infinity"
            output.append(dict(rows=rows, result=result))
        json.dump(output, sys.stdout, allow_nan=False)
    else:
        rows = solve(PRESETS["trap"], 10)
        print("Nodes | Open | Event | Incumbent | Bound | Absolute | Relative")
        for row in rows:
            print(*(row[k] for k in ("nodes", "open", "event", "inc", "bound",
                                     "absolute", "relative")), sep=" | ")
        print(stop(rows, limit=200, relativeBP=2000))
