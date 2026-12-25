---
layout: optimization-lesson
title: "Optimality Gap and Solver Logs"
seo_title: "Optimality Gap and Solver Logs: Bounds, Termination and Certificates | Optimization Lab"
description: "Read mixed-integer solver progress, distinguish feasible objectives from global bounds, interpret absolute and relative gaps, and report defensible time-limited results."
permalink: /optimization/learn/algorithms/optimality-gap-and-solver-logs/
lesson_id: OPT-014
lesson_status: published
level: algorithms
level_label: Optimization Algorithms
difficulty: Intermediate
estimated_minutes: 45
subtitle: "Understand what a solver has found, what it has proved, and why it stopped."
learning_objectives:
  - "Identify the feasible objective and global bound in maximization and minimization logs."
  - "Compute absolute and relative gaps, including zero, negative and opposite-sign objectives."
  - "Interpret root processing, explored and open nodes, and changes in the bound versus the feasible solution."
  - "Distinguish exact proof, tolerance termination, resource limits and infeasibility."
  - "Write a reproducible optimization result with a valid certificate and an explicit stopping reason."
prerequisites:
  - title: "OPT-010: LP Relaxations and Bounds"
    url: /optimization/learn/algorithms/lp-relaxations-and-bounds/
  - title: "OPT-011: Branch-and-Bound"
    url: /optimization/learn/algorithms/branch-and-bound/
  - title: "OPT-013: Heuristics vs Exact Methods"
    url: /optimization/learn/algorithms/heuristics-versus-exact-methods/
previous_lesson:
  title: "Heuristics vs Exact Methods"
  url: /optimization/learn/algorithms/heuristics-versus-exact-methods/
concepts: [best-known-solution, optimality-gap, relative-optimality-gap, lower-bound, upper-bound, global-objective-bound, gap-tolerance, solver-status, node-limit, time-limit, optimality-certificate, search-frontier]
labs: [solver-logs-explorer]
reviewed_on: 2026-12-25
last_modified_at: 2026-12-25
math_reviewed: true
accessibility_reviewed: false
code_verified: true
license: "© 2026 Kamal Acharya. All rights reserved."
robots: index,follow
sitemap: true
---

> **Teaching scope:** The explorer runs an original deterministic branch-and-bound algorithm on a tiny synthetic binary model. Its generated log rows are reproducible; they are not copied or simulated output from a commercial solver. Later examples explain how to interpret actual Gurobi fields. Node counts are not wall-clock times.

## In one minute

A mixed-integer solver does two jobs: find good feasible decisions and prove that no sufficiently better decision exists. The best feasible solution found so far is the **incumbent**. A valid **global objective bound** limits what any unseen feasible solution can achieve. For maximization, the incumbent is a lower bound and the global search bound is an upper bound; for minimization, the roles reverse.

The distance between these two values is the absolute optimality gap. A relative gap divides this remaining uncertainty by a specified objective scale — frequently the magnitude of the incumbent. A solver can stop because it has proved an optimum, reached a requested tolerance, or run out of time, nodes or another resource.

A positive gap does not prove the incumbent is suboptimal, and an absent gap is not zero. Read the solve status, feasibility, bounds, units and tolerances together before making a research or operational claim.

## Driving question

Suppose a planner chooses among six projects under a resource capacity of 10, as in OPT-013. The initial greedy solution is A,D,F with benefit 19. A fractional relaxation has value 22.8, which bounds every feasible integer objective above. Since benefits are integers, the integer upper bound is 22.

| Project | Resource | Benefit |
| --- | ---: | ---: |
| A | 6 | 14 |
| B | 5 | 11 |
| C | 5 | 11 |
| D | 3 | 4 |
| E | 2 | 2 |
| F | 1 | 1 |

You are told to stop after a small number of search nodes. Can you deploy the plan? It is feasible, but you cannot yet call it globally optimal. The true optimum lies between 19 and 22. At most three benefit units remain available, which is at most 15.79% of the achieved benefit. You are not saying the optimum is 15.79% worse than another solution. The denominator is 19, and the actual improvement may be smaller.

In real air mobility scheduling, a feasible time-limited aircraft dispatch solution may be operationally valuable. A valid bound and documented gap let the reader assess the uncertainty without presenting a time-limited result as exact.

## Interactive intuition

{% include optimization/labs/solver-logs.html %}

1. **Improve the feasible plan:** Keep the first scenario, warm start and exact targets. Predict whether the feasible score or the bound will change. Run to stop; inspect row 9, where B,C gives 22. The remaining open nodes cannot improve 22.
2. **Stop early:** Restart using a node limit of 4. Run to stop. The interval remains [19,22] and the status is NODE_LIMIT. Set the limit back to 127 and the relative target to 20%. The first row already satisfies that tolerance, so it stops at node 0, with no exact certificate.
3. **Improve the bound:** Select the second scenario, restore exact targets. The feasible objective stays at 15 while the upper bound decreases from 23 to 15. Move the replay slider forward and backward. The original warm start was optimal, but that became certified only at row 11.
4. **No feasible solution recorded:** Select the first scenario, turn off the warm start and set the node limit to 4. A valid upper bound exists, but the incumbent and gap are unavailable. The algorithm has not proved infeasibility. The empty set is feasible in this particular model.
5. **Read the same decisions as minimization:** Turn on the warm start, restore the node limit and switch direction. The objective becomes negative net benefit: initial incumbent −19 and lower bound −22. The absolute and relative gaps are unchanged.
6. **Inspect zero and opposite signs:** Switch back to maximization and add −19 to benefit. The warm start has objective 0, the upper bound is 3 and the relative gap is infinite under this convention. Shift by −20: the feasible objective is −1 and the best bound is 2, so the absolute gap is 3 and relative gap is 300%. The decisions are identical. Shift by −22 and run to exact proof: both objectives are zero and the mathematical gap is zero. The zero-benefit scenario with shift 0 also certifies immediately with a warm start.

[Open the standalone Annotated Solver Log Explorer]({{ '/optimization/labs/solver-logs/' | relative_url }}).

## What you observed

| Experiment | Row | Feasible objective | Global search bound | Abs. gap | Relative gap |
| --- | ---: | ---: | ---: | ---: | ---: |
| Improve plan, max | 0 | 19 | 22 | 3 | 15.79% |
| Improve plan, max | 4 | 19 | 22 | 3 | 15.79% |
| Improve plan, max | 9 | 22 | 22 | 0 | 0% |
| Improve bound, max | 0 | 15 | 23 | 8 | 53.33% |
| Improve bound, max | 10 | 15 | 16 | 1 | 6.67% |
| Improve bound, max | 11 | 15 | 15 | 0 | 0% |
| Cold first scenario, max | 4 | — | 22 | — | — |
| First scenario, min | 0 | −19 | −22 | 3 | 15.79% |
| Shift −19, max | 0 | 0 | 3 | 3 | ∞ |
| Shift −20, max | 0 | −1 | 2 | 3 | 300% |

Each row is calculated from the teaching search, not a manually authored trace. The second scenario shows why proof can be expensive even after an optimal plan is found: when all positive projects need at least six resource units, no two can fit, but the fractional relaxation initially admits combinations of fractions. The warm-start objective 15 is already optimal; the open-node bounds eventually prove it.

A node count that remains unchanged in a production log need not mean the solver is frozen. Root relaxation, cutting planes, presolve, and heuristics can require substantial computational work. Likewise a growing frontier is not necessarily a worse solution: one node can be replaced by two valid subproblems.

## Formal definition

Let \\(F\\) denote the original feasible set, \\(z(x)\\) the objective, \\(p=z(x_b)\\) the best feasible objective and \\(d\\) a valid global search bound. Both must refer to the same model, objective units and objective direction.

For maximization,

\\[
L=p\le z^\star\le d=U.
\\]

For minimization,

\\[
L=d\le z^\star\le p=U.
\\]

Here \\(L\\) and \\(U\\) are the numeric lower and upper bounds on the unknown optimal objective. A node relaxation bound is not automatically the global bound. When all unresolved nodes partition the remaining possibilities, a maximization bound can be computed from the largest upper bound on these nodes and the feasible incumbent. The minimization counterpart uses the smallest lower bound and the incumbent. Bounds on already eliminated nodes must be justified by valid pruning.

With finite valid bounds and a feasible incumbent,

\\[
g_{abs}=U-L=|p-d|.
\\]

For either direction, the actual nonnegative objective loss from using the feasible plan is bounded by \\(g_{abs}\\). This is a maximum possible loss, not necessarily the actual loss. If the bounds coincide, the feasible objective is optimal for the model; multiple feasible solutions may share that value.

## Mathematical formulation

A common incumbent-normalized relative gap convention, used by the Gurobi MIPGap stopping parameter, is

\\[
g_{rel}=\frac{|p-d|}{|p|}\quad (p\ne0).
\\]

Multiplying by 100 expresses it as a percentage. For the teaching convention, \\(p=d=0\\) gives zero. When \\(p=0\\) but \\(d\ne0\\), the formula is assigned infinity, not a finite percentage. Without a recorded feasible point or finite global bound, display the gap as unavailable. The Gurobi post-solve **MIPGap attribute** has a documented infinity sentinel for a zero incumbent or unavailable values; do not confuse that API behavior with the mathematical zero/zero convention of its stopping parameter. Always consult the solver/version.

For a minimizing operating-cost problem, suppose a feasible schedule costs 105 monetary units and the best bound is 100. Then the optimum belongs to [100,105],

\\[
g_{abs}=105-100=5,\qquad g_{rel}=5/105\approx4.76\%.
\\]

A 5% tolerance may be satisfied; a 1% tolerance is not. A reported decimal tolerance of 0.01 generally means 1% under this convention, not 0.01%. Other solvers may normalize differently.

**Why relative gaps can behave unexpectedly.** Consider a hypothetical maximization state with feasible value −2 and upper bound 2. The absolute gap is 4 and the relative gap is 200%. Improving the feasible value to −1 shrinks the absolute gap to 3, yet increases the percentage to 300%. Adding a constant to an objective preserves the optimizer and absolute objective differences but can change relative gaps. Near zero, an absolute threshold in meaningful units is often more interpretable. Use the same objective normalization when comparing experiments.

**The teaching model.** For project weights \\(w_i\\), benefits \\(v_i\\), capacity 10, shift \\(c\\) and direction factor \\(s\\) (1 for max, −1 for min), solve

\\[
z=s\left(c+\sum_{i=1}^6v_ix_i\right).
\\]

\\[
\sum_{i=1}^6w_ix_i\le10,\quad x_i\in\lbrace 0,1\rbrace .
\\]

Maximizing net benefit and minimizing its negative select the same decisions. At a search node, the first few variables are fixed; let fixed benefit be \\(V\\), remaining capacity \\(R\\), and unfixed project set \\(J\\). The valid integer upper bound on raw benefit is

\\[
b=\left\lfloor V+
\max_{0\le x_j\le1,\ \sum_{j\in J}w_jx_j\le R}
\sum_{j\in J}v_jx_j\right\rfloor.
\\]

Fractional density packing solves the remaining one-capacity LP exactly. Rounding down is valid because every complete binary benefit is integer-valued. With frontier \\(Q\\) and a raw feasible benefit \\(P\\), the global raw upper bound is

\\[
B=\max\big(\lbrace b_q:q\in Q\rbrace \cup\lbrace P\rbrace \big).
\\]

If no plan is recorded, use the frontier bounds alone, without inventing a primal value. Transform the raw global bound into the displayed objective using \\(d=s(B+c)\\). If a branch cannot improve the raw feasible benefit, it cannot improve either objective direction. The exhaustive partition, safe pruning and global bound invariant justify the certificate even if some open nodes remain at equality.

## Solution approach

**1. Read the progress log.** An actual mixed-integer solver log usually separates the current node from global progress. In Gurobi's MIP log:

| Field | How to interpret it |
| --- | --- |
| Expl / Unexpl | Processed nodes and unresolved nodes in the search tree. |
| Obj, Depth, IntInf | Current node relaxation value, tree depth, and number of fractional integer variables in that relaxation. |
| Incumbent | Best feasible objective discovered so far; absent if no solution has been recorded. |
| BestBd | Valid global search bound; upper for max, lower for min. |
| Gap | Solver-specific relative uncertainty, generally displayed as a percentage. |
| It/Node, Time | Average simplex iterations per node and elapsed wall-clock time; not the same as node count. |
| H / * | New feasible solution from a heuristic or branching, respectively. |

The explorer instead uses a fully labeled node-event table. It uses no fake seconds, solver iteration counts, proprietary log markers or claimed commercial-solver execution. It performs a best-bound search in raw-benefit units: choose the largest node upper bound (ties by creation order), branch on the next project in A–F order, discard an overweight include branch, update the feasible plan at a leaf, and retain valid bounds for open nodes. The greedy warm start is independently capacity-feasible. When the upper bound reaches the feasible plan, proof is complete.

**2. Interpret the termination reason.** The explorer reports OPTIMAL for exact equality, GAP_TARGET when a positive tolerance stops search before equality, and NODE_LIMIT when a cap is reached first. Its gap targets use inclusive comparisons; thresholds are checked without rounded display values. If both absolute and relative targets are set, either suffices. These are our teaching statuses, not a vendor's status codes.

| Production outcome | Defensible interpretation |
| --- | --- |
| Optimal | The solver reports optimality under its feasibility, integrality, and optimality tolerances. Check the achieved gap; this need not mean exact arithmetic equality. |
| Time/node/work limit, feasible result | A feasible result is available; report the bound, gap, termination reason and resource limit. |
| Time/node/work limit, no result | No feasible solution was found/recorded; not a proof that none exists. |
| Infeasible | The solver has concluded no feasible solution exists, subject to numerical reliability. |
| Unbounded or infeasible-or-unbounded | Investigate the model and solver status; do not report a finite certified optimum from the status alone. |
| Numerical difficulty/interruption | Record the cause and inspect solution quality and bound validity before using results. |

Gurobi can report OPTIMAL when its requested relative or absolute gap tolerance is achieved. Check the status and achieved gap together. A time-limited result must be distinguished from that case. When using a solver API, verify the solution count before retrieving decision values or the objective, check whether bound/gap attributes are available and finite (some use an infinity sentinel), and validate constraint violations. The all-zero plan is not the same thing as no solution.

**3. Report transparently.** For a real time-limited experiment, include model/version/data, objective direction and units, solver version, machine/threads, settings (TimeLimit, MIPGap, MIPGapAbs or corresponding controls), termination status, actual runtime and work counts, feasibility tolerances/violations, incumbent, best bound, achieved gap and the objective normalization. If no incumbent exists, report that explicitly. For example, the *hypothetical* minimizing schedule above stopped at a time limit: feasible cost 105, valid lower bound 100, absolute gap 5, incumbent-normalized relative gap 4.76%. The reported schedule's cost is at most five units above the optimum; the exact optimum is not known. Never infer a measured runtime from this teaching activity.

## Python implementation

The downloadable standard-library program reproduces the generated trace and exact termination logic. It uses rational fractional packing; the browser uses bounded integer arithmetic and tests compare the complete traces. Both engines compute the actual node exploration; independent exhaustive enumeration and HiGHS checks validate their certificates.

[Download the Python implementation]({{ '/assets/code/optimization/opt014_example.py' | relative_url }}).

```python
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
```

Run the file using Python 3. It prints the complete default exact log and the stop result for a 20% relative gap target. To inspect a limited solve, call `stop(rows, limit=4)`. Use `solve(PRESETS["trap"], 10, sense="min", shift=-19, warm=False)` to test a transformed cold-start case. The solver implementation does not require a commercial license.

## Failure modes and assumptions

- **Wrong inequality or wrong node:** In minimization the feasible score is the upper bound; in maximization it is the lower bound. A single node's relaxation is not automatically the global certificate.
- **Wrong denominator:** 3/19 and 3/22 answer different questions. State the solver's convention; do not use rounded percentages to decide whether a tolerance is met.
- **Objective shift and signs:** Negative and zero objectives can produce relative gaps above 100%, infinity or nonmonotonic values. Relative gaps are not inherently comparable across differently shifted objectives.
- **Missing data:** Do not substitute zero for an unavailable feasible solution or bound. No recorded solution at a limit does not establish infeasibility.
- **Numerical tolerances:** A displayed 0.00% may represent a small positive gap; read full-precision fields and configured tolerances. Feasible solutions within solver tolerances require application-level validation when violations matter.
- **Misleading time comparison:** Different machines, thread counts, formulations and stopping conditions can substantially affect timings. Node counts are not interchangeable with seconds and different solvers count work differently.
- **Scope:** The six-item model is bounded and always feasible, and its integer arithmetic is small. General MIPs can have continuous variables, multiple constraints, infeasibility, unboundedness or numeric difficulties; the teaching fractional packing method is not a general LP optimizer.

## Knowledge check

<details><summary><strong>1. A maximizing solver reports feasible value 80 and bound 100. What has it proved?</strong></summary><p>The optimum lies in [80,100]. The absolute gap is 20; incumbent-normalized relative gap is 25%. The actual loss may be smaller than 20. The solution is feasible but exact optimality is not established.</p></details>

<details><summary><strong>2. Why is a minimizing cost of 105 an upper bound?</strong></summary><p>A feasible plan with cost 105 exists, so the best feasible cost cannot exceed 105. A lower bound of 100 means no feasible plan costs less than 100.</p></details>

<details><summary><strong>3. What if the feasible objective is zero and the upper bound is 3?</strong></summary><p>The absolute gap is 3. Under the teaching convention the relative gap is infinite, so an absolute tolerance is better suited to this case. If both finite bounds equal zero, the mathematical gap is zero.</p></details>

<details><summary><strong>4. Does TIME_LIMIT with no feasible solution mean the model is infeasible?</strong></summary><p>No. The search stopped before finding a feasible point. A separate proof of infeasibility is required.</p></details>

<details><summary><strong>5. In the second teaching scenario, why does a steady feasible objective of 15 eventually become certified?</strong></summary><p>The global upper bound falls from 23 to 15. Equality proves 15 optimal even though the feasible plan never changed.</p></details>

<details><summary><strong>6. A solver reports relative gap 0.00%. Is this necessarily an exact optimum?</strong></summary><p>No. Rounding may hide a nonzero gap, and an OPTIMAL status may reflect configured tolerances. Check full-precision bounds and tolerances; exact equality in this integer teaching model is a separate certificate.</p></details>

<details><summary><strong>7. Why can the relative gap rise while the absolute gap falls?</strong></summary><p>With opposite signs, a feasible maximizing value improving from −2 to −1 while the upper bound is 2 reduces uncertainty from 4 to 3 units. Dividing by the shrinking magnitude of the feasible value changes the percentage from 200% to 300%.</p></details>

<details><summary><strong>8. Is a 20% allowed gap the same as a 20% proven loss?</strong></summary><p>No. It bounds remaining improvement under the chosen normalization. A feasible plan could already be optimal; the solver has not necessarily proved that.</p></details>

## Recap and next step

You can now interpret a search log as evidence: identify a feasible solution and a valid global bound, calculate the uncertainty with a stated convention, and separate the quality of a proposed decision from the proof behind it. That completes the six-chapter Optimization Algorithms level: enumeration, LP relaxation, branch-and-bound, branch-and-cut, heuristic versus exact methods, and solver logs.

Next in the planned curriculum is **Level 4: Routing & Scheduling**, starting with OPT-015: Graphs and Shortest Paths. Until it is published, revisit the [Branch-and-Bound Tree]({{ '/optimization/labs/branch-and-bound/' | relative_url }}) and this explorer to explain when a solver can stop safely.

**References and further reading**

- Gurobi Optimizer Reference Manual: [MIP logging](https://docs.gurobi.com/projects/optimizer/en/current/concepts/logging/mip.html), [MIPGap and MIPGapAbs parameters](https://docs.gurobi.com/projects/optimizer/en/current/reference/parameters.html#mipgap), [optimization status codes](https://docs.gurobi.com/projects/optimizer/en/current/reference/numericcodes/statuscodes.html), and [model attributes](https://docs.gurobi.com/projects/optimizer/en/current/reference/attributes/model.html#mipgap). Vendor-specific interpretation checked December 25, 2026; use the documentation for your installed version.
- [OPT-010: LP Relaxations and Bounds]({{ '/optimization/learn/algorithms/lp-relaxations-and-bounds/' | relative_url }}) and [OPT-011: Branch-and-Bound]({{ '/optimization/learn/algorithms/branch-and-bound/' | relative_url }}) for the mathematical basis of the bound.
