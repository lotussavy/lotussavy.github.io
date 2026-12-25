---
layout: optimization-lesson
title: "Branch-and-Cut"
seo_title: "Branch-and-Cut: Valid Inequalities, Cutting Planes and Search | Optimization Lab"
description: "Derive valid integer cuts, visualize their effect on LP geometry, reoptimize root and local nodes, and compare exact branch-and-cut with branch-and-bound using a reproducible Python example."
permalink: /optimization/learn/algorithms/branch-and-cut/
lesson_id: OPT-012
lesson_status: published
level: algorithms
level_label: Optimization Algorithms
difficulty: Intermediate
estimated_minutes: 40
subtitle: "Tighten the relaxation without losing any integer-feasible solution."
learning_objectives:
  - "Distinguish a valid inequality from a violated cut and justify integer feasibility preservation."
  - "Derive rounded capacity, delivery and node-local bounds using integrality."
  - "Interpret before-and-after LP geometry and optimistic bounds in either objective sense."
  - "Trace separation, reoptimization, branching and fathoming in a complete search."
  - "Explain why global and local cuts have different scopes and compare node and LP-solve counts honestly."
prerequisites:
  - title: "OPT-010: LP Relaxations and Bounds"
    url: /optimization/learn/algorithms/lp-relaxations-and-bounds/
  - title: "OPT-011: Branch-and-Bound"
    url: /optimization/learn/algorithms/branch-and-bound/
previous_lesson:
  title: "Branch-and-Bound"
  url: /optimization/learn/algorithms/branch-and-bound/
next_lesson:
  title: "Heuristics vs Exact Methods"
  url: /optimization/learn/algorithms/heuristics-versus-exact-methods/
concepts: [branch-and-cut, cutting-plane, valid-inequality, separation, global-cut, local-cut, relaxation-strength, branch-and-bound, node-bound]
labs: [branch-and-cut-explorer]
reviewed_on: 2026-12-25
last_modified_at: 2026-12-25
math_reviewed: true
accessibility_reviewed: true
code_verified: true
license: "© 2026 Kamal Acharya. All rights reserved."
robots: index,follow
sitemap: true
---

> **Teaching scope:** The original resource model is synthetic. This is an exact, bounded two-variable implementation with a small family of analytically justified cuts, not a general-purpose cut generator or a benchmark of commercial MIP solver performance.

## In one minute

Branch-and-bound solves LP relaxations to bound integer solutions. A weak relaxation might contain many attractive fractional points that cannot be realized as integer decisions. **Branch-and-cut** combines branching with cutting planes: add inequalities that all intended integer solutions satisfy but that exclude a current fractional LP optimizer. Re-solve the tighter relaxation. If it becomes integral or infeasible, or its bound cannot improve the best feasible solution, close the node. Otherwise, branch.

A cut is not an arbitrary extra restriction. Its mathematical validity must be established first. When valid inequalities shrink the relaxation without removing an integer point, maximization upper bounds can only decrease (or stay unchanged), while minimization lower bounds can only increase (or stay unchanged). Stronger bounds may reduce the search tree, but extra cut separation and LP solves also require work.

## Driving question

Reuse the whole-block resource allocation model from OPT-010 and OPT-011. We want to maximize the score

\\[
z=3x+2y
\\]

subject to

\\[
2x+y\le B,\qquad x+2y\le B
\\]
\\[
x+y\ge D,\qquad x,y\in\mathbb{Z}_{\ge0}.
\\]

For \\(B=7\\), \\(D=3.5\\), the LP optimizer is \\((7/3,7/3)\\) with value \\(35/3\\). Plain branch-and-bound splits on fractional \\(x\\) and proves the integer optimum 11 after three node LP solves. What if we could remove that fractional optimum **without removing a single feasible integer decision**?

Add both capacity constraints:

\\[
3(x+y)\le14\quad\Longrightarrow\quad x+y\le14/3.
\\]

Because \\(x+y\\) must be integer, it is necessarily at most 4. The inequality

\\[
x+y\le4
\\]

is valid for every integer-feasible decision of the original model. The LP optimizer violates it since \\(14/3>4\\). This is a cutting plane at the root.

## Interactive intuition

{% include optimization/labs/branch-and-cut.html %}

Try these activities:

1. **Global root cut:** Use the default scenario. Press Next event. Compare the blue previous LP region with the green remaining region. Why does the cut leave the three integer points unchanged? Continue to close the root and read the comparison with no cuts.
2. **No cut:** Select the same settings but choose no cuts. Follow the three node decisions. Compare LP solves as well as node counts.
3. **Local cut:** Select Local cuts and branching. The root lower bound is 7; branch on \\(y=3.5\\). After the infeasible right child, inspect the cut \\(x\ge1\\) at the node with \\(y\le3\\). Continue until another local cut and a certificate of cost 9 appear.
4. **Partial improvement:** Select Partial root improvement, which uses rounded variable upper bounds. The cut \\(y\le3\\) raises the LP lower bound but does not yet solve the integer problem. Observe further branching.
5. **Infeasibility:** Select LP feasible, integer infeasible. Explain why the capacity cut makes the LP empty even though it was originally feasible.
6. **Experiment:** Toggle all available cuts and change the objective sense, capacity, delivery and visit order. Which cut is violated first? Does a different policy ever change the *optimal value*, rather than the search effort?

[Open the standalone Branch-and-Cut Explorer]({{ '/optimization/labs/branch-and-cut/' | relative_url }}).

## What you observed

Default maximization: the rooted LP has three feasible integer points, (1,3), (2,2), and (3,1). Each has total delivery four. The initial LP optimizer \\((7/3,7/3)\\) delivers \\(14/3\\) blocks. After adding \\(x+y\le4\\), the LP optimum is \\((3,1)\\) with score 11. It is integral and attains the upper bound exactly, so no branching is needed.

| Policy (right-first) | Root LP or final node | Processed nodes | LP solves | Cuts | Exact optimum |
| --- | --- | ---: | ---: | ---: | ---: |
| No cuts, max | 35/3 | 3 | 3 | 0 | 11 |
| Capacity cut, max | 35/3 → 11 | 1 | 2 | 1 | 11 |
| No cuts, min | 7 | 9 | 9 | 0 | 9 |
| Variable upper bound, min | 7 → 15/2 | 7 | 8 | 1 | 9 |
| Local delivery bounds, min | 7 (root) | 5 | 7 | 2 | 9 |

The local policy does not cut the root. The minimization root has \\((0,7/2)\\), cost 7. Branch into \\(y\le3\\) and \\(y\ge4\\). The right child is infeasible. At the left child, its LP point \\((1/2,3)\\) costs \\(15/2\\). The inherited requirement \\(x+y\ge3.5\\) and the branch restriction \\(y\le3\\) imply \\(x\ge0.5\\), hence the integer-valid cut \\(x\ge1\\). Reoptimization gives \\((1,5/2)\\), cost 8. This remains fractional, so branch on \\(y\\) again.

The \\(y\ge3\\) child gives \\((1,3)\\), cost 9. At the sibling \\(y\le2\\), \\(x+y\ge3.5\\) implies \\(x\ge1.5\\), hence the local cut \\(x\ge2\\). That node's lower bound becomes 9, so it cannot improve the known feasible cost 9. This proves the minimum. **Do not apply the second local cut to the entire model:** it would delete the optimal solution \\((1,3)\\), which is outside that local branch.

For \\(B=7,D=4.5\\), capacity rounding forces \\(x+y\le4\\) while the delivery requirement is at least 4.5; the cut LP is infeasible. Since the cut is valid for all integers, this proves integer infeasibility, not merely that a heuristic failed.

## Formal definition

Let \\(F_N\\) denote all original integer-feasible points satisfying a node's branch restrictions, and let \\(P_N\\) denote its current LP relaxation. Always require \\(F_N\subseteq P_N\\). An inequality

\\[
a^\top x\le\beta
\\]

is **valid** at node \\(N\\) if every \\(x\in F_N\\) satisfies it. It is a **violated cut** for the current LP optimizer \\(\hat{x}\\) if additionally \\(a^\top\hat{x}>\beta\\). After adding it, denote the new relaxation by \\(Q_N\\):

\\[
Q_N=P_N\cap\lbrace x:a^\top x\le\beta\rbrace.
\\]

Validity guarantees \\(F_N\subseteq Q_N\subseteq P_N\\). Separation is the task of identifying a valid inequality violated by a given relaxation solution. The inequality may be nonviolated or redundant at a different point; in this explorer, only violated inequalities are added.

A **global cut** is valid for all original integer-feasible points. It may be used throughout the search. A **local cut** relies on restrictions of a specific search node; it is guaranteed only for solutions in that node and its descendants. This teaching solver inherits every added cut within the subtree and never copies a local cut into an unrelated branch. Globally valid cuts could be shared across all open nodes in a production implementation; here they are only inherited to simplify the trace.

## Mathematical formulation

For the teaching model, we derive four small families.

**1. Rounded capacity sum.** Add the two resource constraints and use integrality of the sum:

\\[
3(x+y)\le2B
\\]
\\[
x+y\le\left\lfloor\frac{2B}{3}\right\rfloor.
\\]

This is a simple integer rounding inequality: combine nonnegative multiples of linear constraints, then round a right-hand side when the left-hand side has integer coefficients and all affected variables are integer. It is a special case of Chvátal–Gomory rounding. It is not a general Gomory tableau-cut procedure.

**2. Rounded delivery sum.** Since \\(x+y\\) is integer,

\\[
x+y\ge D\quad\Longrightarrow\quad x+y\ge\lceil D\rceil.
\\]

For a half-integer requirement, the LP feasible set becomes tighter, with every feasible integer decision preserved.

**3. Rounded variable upper bounds.** If the current node also has \\(x\ge l_x\\) and \\(y\ge l_y\\), then

\\[
x\le\left\lfloor\frac{B-l_y}{2}\right\rfloor,
\\]
\\[
y\le\left\lfloor\frac{B-l_x}{2}\right\rfloor.
\\]

At the root \\(l_x=l_y=0\\); at a descendant, these may be local inequalities.

**4. Node-derived delivery lower bounds.** If the node has \\(x\le u_x\\) and \\(y\le u_y\\), then

\\[
x\ge\lceil D-u_y\rceil,
\\]
\\[
y\ge\lceil D-u_x\rceil.
\\]

A proof that used a branch-specific upper bound must not be treated as a proof of global validity.

**Bound direction.** In maximization, where the integer node optimum exists,

\\[
z_N^{\star}\le \max_{x\in Q_N}c^\top x\le\max_{x\in P_N}c^\top x.
\\]

In minimization,

\\[
z_N^{\star}\ge\min_{x\in Q_N}c^\top x\ge\min_{x\in P_N}c^\top x.
\\]

The second set of inequalities holds because we optimize over a smaller set after adding a cut. If the tighter LP is empty, the node has no integer point; no finite LP objective should be invented. If the LP optimizer is integral, the node's relaxation bound and its attainable integer objective coincide.

## Solution approach

A branch-and-cut loop extends the OPT-011 algorithm:

1. Start with the root and no incumbent. Select an open node and solve its LP with inherited branch restrictions and cuts.
2. If the LP is infeasible, its bound cannot improve an existing incumbent, or its optimizer is integral, fathom the node as appropriate. Update the feasible incumbent only with an integer solution.
3. If the optimizer is fractional and the bound permits improvement, search the selected cut families for a violated valid inequality. Add it and re-solve the same node. Repeat until a fathoming condition applies or no selected cut is violated.
4. If a fractional solution remains, branch on the first fractional integer variable, using its floor and ceiling. Pass the active cuts to both children.
5. Continue until the frontier is exhausted. If a feasible incumbent exists, its value is optimal; otherwise, the original integer model is infeasible.

Cut separation is done at the root and later nodes, not just as preprocessing. The explorer uses deterministic depth-first traversal, first fractional x then y, and lexicographically first optimal vertex. Cut candidates are considered in capacity, delivery, variable, then node-derived delivery order when all are enabled. A cut step includes its re-solve; the next node-decision step records whether to branch or close. If the re-solve is infeasible, the previous finite bound is retained only until the explicit closure event; the new node LP has no finite objective. Both root and child LP solves count toward computational work. No objective-value rounding is used in this lesson so the effects of model cuts and bound rounding are not confused.

Modern integer optimization systems can generate many cut families, use separation priorities, cut pools, heuristics and different node-selection strategies. Local or global cuts must still be valid for their stated scopes. Excessive cuts can increase LP cost, degrade numerical stability or provide little benefit; a smaller tree alone is not a runtime guarantee.

For an aircraft scheduling example, suppose integer departure blocks share two constrained resources. Summing appropriately weighted resource inequalities and rounding an integer block count can strengthen the planning relaxation. A node-specific bound on assigned aircraft may justify a local inequality. This is an analogy; actual scheduling models need their own validity proof, especially for continuous time, energy and mixed domains.

## Python implementation

The browser solves each LP by exact intersections of constraint boundary lines. The Python implementation independently scans the feasible sixth-lattice columns; with this model's coefficients, integer node bounds, and half-integer delivery thresholds, every vertex coordinate lies on that lattice. It selects the best endpoint in each feasible column and applies the same cut families and deterministic traversal. Python needs no third-party packages.

[Download the exact Python example]({{ '/assets/code/optimization/opt012_example.py' | relative_url }}).

```python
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
```

Run the example to see the no-cut and rounded-capacity traces. The scaled optimum \\((18,6,66)\\) corresponds to \\((3,1,11)\\). In the default example, enabling the capacity cut reduces three node LP solves to two. Run with sense="min", policy="local" to reproduce the local-cut trace: cost 9, five processed nodes, seven LP solves and two cuts. The independent integer enumeration and numerical solver comparisons are validation oracles, not steps of this search.

## Failure modes and assumptions

- **Invalid rounding:** Do not round the right-hand side merely because one decision variable is integer. The entire relevant left-hand side must have the required integer lattice property. A continuous aircraft charge or time variable may invalidate the argument.
- **Wrong direction:** Round the upper bound down and the lower bound up only when the relevant expression is integer-valued. Rounding in the opposite direction usually weakens the bound.
- **Unproven cut:** Excluding a fractional point is not enough. A cut that excludes even one admissible integer point may change the optimum.
- **Invalid scope:** A proof relying on a node-specific bound may not hold elsewhere. Copy a local cut only into node descendants.
- **No selected violation:** This does not imply the relaxation equals the integer hull (the convex hull of all integer-feasible points). Other valid inequalities may exist; branching remains necessary.
- **Missing solver status:** If a re-solved LP is empty, close by infeasibility. If a numerical solver is unresolved or unbounded, do not substitute a finite value or an infeasibility proof.
- **Effort and performance:** A cut introduces an LP re-solve and may increase work. This small exact solver uses a finite set of analytic cuts and bounded integer boxes; production cutting-plane logic needs numerical tolerances and time limits.

Further reading: [OPT-011: Branch-and-Bound]({{ '/optimization/learn/algorithms/branch-and-bound/' | relative_url }}) and [Mathematical Optimization: Solving Problems using Gurobi and Python — Routing problems and cutting planes](https://scipbook.readthedocs.io/en/latest/routing.html).

## Knowledge check

<details markdown="1">
<summary><strong>1. Why is x+y ≤ 4 valid for B=7?</strong></summary>

Adding the original capacity rows yields \\(3(x+y)\le14\\). The sum is integer, so \\(x+y\le\lfloor14/3\rfloor=4\\). Every feasible integer point satisfies it, and the old root optimizer violates it.
</details>

<details markdown="1">
<summary><strong>2. Why would x+y ≤ 3 be an invalid cut for B=7, D=3.5?</strong></summary>

The feasible integer point \\((3,1)\\) has sum 4. A cut excluding it changes the integer feasible set. Exclusion of a fractional point alone is insufficient.
</details>

<details markdown="1">
<summary><strong>3. What happens after the capacity cut in the default maximizing model?</strong></summary>

The LP upper bound becomes 11, attained by the feasible integer point \\((3,1)\\). Since no feasible integer point can exceed the relaxation bound, 11 is optimal and the root closes.
</details>

<details markdown="1">
<summary><strong>4. In minimization, can a valid cut lower the true optimum of the LP relaxation?</strong></summary>

No: the LP feasible region shrinks. Its minimum can increase or stay the same if nonempty, and it may become infeasible. The integer optimum is unchanged by a valid cut.
</details>

<details markdown="1">
<summary><strong>5. In a branch with y ≤ 2 and delivery D=3.5, derive a local cut. Can you apply it at the root?</strong></summary>

The delivery condition implies \\(x\ge3.5-2=1.5\\); since x is integer, \\(x\ge2\\). It is valid for that node. It must not be applied globally: \\((1,3)\\) is an original feasible integer solution but violates the local cut.
</details>

<details markdown="1">
<summary><strong>6. Why do we count both processed nodes and LP solves?</strong></summary>

A cut may reduce the tree size but requires re-solving the node's LP. The default root-cut search processes one node and solves two LPs. Runtime depends on separation and LP work as well as node count.
</details>

<details markdown="1">
<summary><strong>7. What does an infeasible relaxation after adding a valid cut establish?</strong></summary>

All integer-feasible decisions of the node are contained in the cut relaxation. If it is empty, the node has no feasible integer decisions either. If the node is the root, the entire integer model is infeasible.
</details>

## Recap and next step

Branch-and-cut combines valid inequalities, LP reoptimization and systematic branching. A violated cut improves the relaxation geometry without deleting integer-feasible points. Bounds must be interpreted in the correct direction, cut scope must be respected, and a complete search establishes an optimality or infeasibility certificate.

Continue with [OPT-013: Heuristics vs Exact Methods]({{ '/optimization/learn/algorithms/heuristics-versus-exact-methods/' | relative_url }}) to compare feasible heuristic solutions with rigorous optimality certificates. Revisit the [standalone explorer]({{ '/optimization/labs/branch-and-cut/' | relative_url }}) to compare cut policies and exact terminal results.
