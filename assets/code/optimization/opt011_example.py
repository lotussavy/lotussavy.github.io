"""OPT-011: exact branch-and-bound for a bounded two-integer model.

Coordinates and objective are scaled by six. The LP oracle scans lattice
columns and their feasible endpoints; it does not enumerate integer solutions.
This specialized oracle is not a general LP solver.
"""


def lp(B, D2, box, sense):
    lx, ux, ly, uy = box
    best = None
    for X in range(6 * lx, 6 * ux + 1):
        low = max(6 * ly, 3 * D2 - X)
        high = min(6 * uy, 6 * B - 2 * X, (6 * B - X) // 2)
        if low > high:
            continue
        Y = high if sense == "max" else low
        z = 3 * X + 2 * Y
        if best is None or (z > best[2] if sense == "max" else z < best[2]):
            best = (X, Y, z)
    return best


def branch_and_bound(B=7, D2=7, sense="max", order="right", tighten=False):
    if not (type(B) is int and 0 <= B <= 12 and
            type(D2) is int and 0 <= D2 <= 16 and
            sense in ("max", "min") and order in ("left", "right") and
            type(tighten) is bool):
        raise ValueError("Invalid teaching settings")
    stack = [(1, (0, B, 0, B), None)]
    next_id, incumbent, trace = 2, None, []
    while stack:
        node, box, inherited = stack.pop()
        p = lp(B, D2, box, sense)
        bound = None if p is None else p[2]
        if tighten and bound is not None:
            bound = 6 * (bound // 6 if sense == "max" else -(-bound // 6))
        children = []
        if p is None:
            status = "infeasible"
        elif incumbent is not None and (
            bound <= incumbent[2] if sense == "max" else bound >= incumbent[2]
        ):
            status = "bound"
        elif p[0] % 6 == 0 and p[1] % 6 == 0:
            status, incumbent = "integer", p
        else:
            status = "branched"
            k = 0 if p[0] % 6 else 2
            value = p[0] if k == 0 else p[1]
            left, right = list(box), list(box)
            left[k + 1], right[k] = value // 6, -(-value // 6)
            children = [(next_id, tuple(left), bound),
                        (next_id + 1, tuple(right), bound)]
            next_id += 2
            stack.extend(reversed(children) if order == "left" else children)
        candidates = [entry[2] for entry in stack]
        if incumbent is not None:
            candidates.append(incumbent[2])
        global_bound = ((max if sense == "max" else min)(candidates)
                        if candidates else None)
        trace.append(dict(node=node, box=box, inherited=inherited, lp=p,
                          bound=bound, status=status, incumbent=incumbent,
                          frontier=[entry[0] for entry in reversed(stack)],
                          global_bound=global_bound))
    return incumbent, trace


if __name__ == "__main__":
    incumbent, trace = branch_and_bound()
    for row in trace:
        print(row)
    print("Optimal (x, y, objective), scaled by six:", incumbent)
