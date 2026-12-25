"""OPT-012: exact branch-and-cut for the bounded two-variable model.
Coordinates and objectives use a scale of six; no external solver is required.
Cuts are separated only when violated and inherited by descendants.
"""

def lp(B, D2, box, cuts, sense):
    lx, ux, ly, uy = box
    best = None
    # Every possible optimum vertex lies on the sixth-coordinate lattice.
    # Scan columns; unlike a vertex-intersection solver, select endpoints.
    for X in range(6 * lx, 6 * ux + 1):
        low = max(6 * ly, 3 * D2 - X)
        high = min(6 * uy, 6 * B - 2 * X, (6 * B - X) // 2)
        for a, b, r in cuts:
            rhs = 6 * r - a * X
            if b == 1:
                high = min(high, rhs)
            elif b == -1:
                low = max(low, -rhs)
            elif rhs < 0:
                low, high = 1, 0
                break
        if low > high:
            continue
        Y = high if sense == "max" else low
        z = 3 * X + 2 * Y
        if best is None or (z > best[2] if sense == "max" else z < best[2]):
            best = (X, Y, z)
    return best


def available_cuts(B, D2, box, policy):
    lx, ux, ly, uy = box
    out = []
    if policy in ("capacity", "all"):
        out.append((1, 1, 2 * B // 3))
    if policy in ("delivery", "all"):
        out.append((-1, -1, -((D2 + 1) // 2)))
    if policy in ("variable", "all"):
        out += [(1, 0, (B - ly) // 2), (0, 1, (B - lx) // 2)]
    if policy in ("local", "all"):
        out += [(-1, 0, uy - (D2 + 1) // 2),
                (0, -1, ux - (D2 + 1) // 2)]
    return out


def branch_and_cut(B=7, D2=7, sense="max", order="right", policy="capacity"):
    if not (type(B) is int and 0 <= B <= 12 and type(D2) is int and
            0 <= D2 <= 16 and sense in ("max", "min") and
            order in ("left", "right") and
            policy in ("none", "capacity", "delivery", "variable", "local", "all")):
        raise ValueError("Invalid teaching settings")
    stack = [(1, (0, B, 0, B), ())]
    next_id, incumbent, trace, solves = 2, None, [], 0

    def can_improve(p):
        return incumbent is None or (p[2] > incumbent[2] if sense == "max"
                                     else p[2] < incumbent[2])

    while stack:
        node, box, inherited = stack.pop()
        cuts = list(inherited)
        p = lp(B, D2, box, cuts, sense)
        solves += 1
        while p is not None and can_improve(p) and (p[0] % 6 or p[1] % 6):
            cut = next((c for c in available_cuts(B, D2, box, policy)
                        if c[0] * p[0] + c[1] * p[1] > 6 * c[2]), None)
            if cut is None:
                break
            before = p
            cuts.append(cut)
            p = lp(B, D2, box, cuts, sense)
            solves += 1
            trace.append(("cut", node, box, tuple(cuts), before, p, cut))
        if p is None:
            status = "infeasible"
        elif not can_improve(p):
            status = "bound"
        elif p[0] % 6 == 0 and p[1] % 6 == 0:
            status, incumbent = "integer", p
        else:
            status = "branched"
            k = 0 if p[0] % 6 else 2
            v = p[0] if k == 0 else p[1]
            l, r = list(box), list(box)
            l[k+1], r[k] = v // 6, (v + 5) // 6
            children = [(next_id, tuple(l), tuple(cuts)),
                        (next_id+1, tuple(r), tuple(cuts))]
            next_id += 2
            stack.extend(reversed(children) if order == "left" else children)
        trace.append((status, node, box, tuple(cuts), p, incumbent, None))
    return incumbent, trace, solves


if __name__ == "__main__":
    for policy in ("none", "capacity"):
        best, trace, solves = branch_and_cut(policy=policy)
        print(policy, "scaled optimum:", best, "LP solves:", solves)
        for event in trace:
            print(event)
