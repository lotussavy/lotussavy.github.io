---
layout: optimization-lesson
title: "Branch-and-Bound"
seo_title: "Branch-and-Bound: Search Trees, Incumbents and Pruning | Optimization Lab"
description: "Learn exact integer optimization by stepping through LP relaxations, branching, node bounds, incumbent updates, pruning and optimality certificates in an interactive tree and reproducible Python example."
permalink: /optimization/learn/algorithms/branch-and-bound/
lesson_id: OPT-011
lesson_status: published
level: algorithms
level_label: Optimization Algorithms
difficulty: Intermediate
estimated_minutes: 35
subtitle: "Split the search space. Bound each branch. Prove when to stop."
learning_objectives:
  - "Explain how branching partitions integer-feasible solutions without losing any."
  - "Compute and interpret node and global bounds for maximization and minimization."
  - "Update the incumbent only with integer-feasible solutions."
  - "Justify pruning by infeasibility, integrality or bound dominance."
  - "Trace a complete search and distinguish an optimum, an unfinished search and integer infeasibility."
prerequisites:
  - title: "OPT-009: Enumeration, Search, and Complexity"
    url: /optimization/learn/algorithms/enumeration-search-and-complexity/
  - title: "OPT-010: LP Relaxations and Bounds"
    url: /optimization/learn/algorithms/lp-relaxations-and-bounds/
previous_lesson:
  title: "LP Relaxations and Bounds"
  url: /optimization/learn/algorithms/lp-relaxations-and-bounds/
next_lesson:
  title: "Branch-and-Cut"
  url: /optimization/learn/algorithms/branch-and-cut/
concepts: [branch-and-bound, branching, search-node, node-bound, fathoming, search-frontier, best-known-solution, lp-relaxation, optimality-certificate]
labs: [branch-and-bound-tree]
reviewed_on: 2026-12-25
last_modified_at: 2026-12-25
math_reviewed: true
accessibility_reviewed: true
code_verified: true
license: "© 2026 Kamal Acharya. All rights reserved."
robots: index,follow
sitemap: true
---

> **Teaching scope:** The resource model and scores are synthetic. This lab implements exact small-model branch-and-bound, not a commercial solver or a claim about large-scale performance.

## In one minute

Branch-and-bound (B&B) solves discrete optimization problems by searching a tree of smaller subproblems. An LP relaxation estimates how good each subproblem could possibly be. A feasible integer solution tells us how good a solution we have actually found. If a branch cannot improve that solution, we can close the whole branch without inspecting every integer combination.

- **Branch:** Split a fractional decision into mutually exclusive integer-compatible alternatives.
- **Bound:** Solve the relaxed subproblem to obtain a valid optimistic bound.
- **Incumbent:** Track the best integer-feasible solution found so far.
- **Prune (fathom):** Close a subproblem if its relaxation is infeasible, its optimizer is integral, or its bound cannot improve the incumbent.
- **Certify:** When no open node can improve the incumbent, that incumbent is globally optimal.

For maximization the LP supplies an upper bound; for minimization it supplies a lower bound. This direction matters at every node, not only at the root.

## Driving question

Suppose a planner selects whole service blocks \\(x,y\\) under two shared resources. A continuous model recommends fractional blocks, but the planner must allocate whole blocks. OPT-009 showed why exhaustive search grows; OPT-010 showed how relaxations bound the answer. Can we combine those ideas to find an exact answer without enumerating every combination?

We will reuse the same synthetic model:

\\[
\max\ z=3x+2y
\\]

\\[
2x+y\le 7,\qquad x+2y\le 7
\\]

\\[
x+y\ge 3.5,\qquad x,y\in\mathbb{Z}_{\ge 0}.
\\]

The score rewards one block of \\(x\\) more than one block of \\(y\\). Both consume resources and deliver one block. No rounding rule is guaranteed to preserve feasibility: rounding the root LP point \\((7/3,7/3)\\) down to \\((2,2)\\) is feasible here but misses the optimum; rounding both up violates capacity.

## Interactive intuition

{% include optimization/labs/branch-and-bound.html %}

Try these experiments before reading the worked explanation.

1. **Default maximization:** Solve the root. Predict which two restrictions will eliminate the fractional value of \\(x\\). Solve the right child and compare its integer score with the root bound. Solve the remaining child. Explain why equality is sufficient to prune.
2. **Reverse the order:** Change child order to left first. Step through the tree and compare the number of processed nodes. Does the final optimal objective change? Why can the order change search effort?
3. **Minimize:** Select the minimization scenario. Before visiting each node, decide whether a relaxed objective is a lower or upper bound. Find one infeasible branch and the first integral LP optimizer.
4. **Tighten:** Turn on integer-valued bounds and compare the root bounds for \\(35/3\\) and \\(11\\). Determine why an optimistic bound may safely be rounded in one direction only.
5. **No feasible integer solution:** Select the LP-only scenario. The root is feasible, yet the completed tree contains no integer incumbent. Compare with the both-infeasible scenario, where the root alone establishes infeasibility.
6. **Immediate closure:** Choose integral root or zero objective. Notice that a root LP can be integral and that zero is a valid objective, not a missing bound.

[Open LAB-D as a standalone activity]({{ '/optimization/labs/branch-and-bound/' | relative_url }}).

## What you observed

In the default right-first, raw-bound maximization, the root relaxation has
\\((x,y)=(7/3,7/3)\\) and \\(z_{\mathrm{LP}}=35/3\\). No integer \\(x\\) lies strictly between 2 and 3. We create two children:

\\[
x\le\lfloor 7/3\rfloor=2
\\]

\\[
x\ge\lceil 7/3\rceil=3.
\\]

| Visit | Node restriction | Relaxed optimizer | LP upper bound | Decision |
| --- | --- | --- | --- | --- |
| 1 | Root | (7/3, 7/3) | 35/3 | Branch on x |
| 2 | Node 3: x ≥ 3 | (3, 1) | 11 | Integer solution; incumbent 11 |
| 3 | Node 2: x ≤ 2 | (2, 5/2) | 11 | Prune by equality |

At visit 2, the open left child still inherits the root bound \\(35/3\\). We know the integer score is at least 11, but without tightening or solving that child we have not yet excluded an improvement. At visit 3 the tighter child upper bound is 11. An integer point in that child cannot score more than 11, and the incumbent already achieves 11. Both children are closed. Thus \\(z_{\mathrm{IP}}^{\star}=11\\), achieved at \\((3,1)\\).

In minimization the root LP has \\((0,7/2)\\) with value 7. Branch on \\(y\\): the right branch \\(y\ge4\\) is infeasible, while the left branch initially has lower bound \\(15/2\\). The raw-bound right-first search processes nine nodes before proving the minimum is 9 at \\((1,3)\\). A larger LP lower bound is useful here; it excludes cheaper solutions.

## Formal definition

Let \\(F\\) be the integer-feasible set, and let \\(F_N\\subseteq F\\) denote the integer-feasible subset associated with node \\(N\\). The root represents all of \\(F\\). Each node adds its branch restrictions to its ancestors' restrictions.

When a relaxation optimizer has a fractional integer-constrained variable \\(x_j=\hat{x}_j\\), we construct

\\[
F_L=\lbrace x\in F_N:x_j\le\lfloor\hat{x}_j\rfloor\rbrace ,
\\]

\\[
F_R=\lbrace x\in F_N:x_j\ge\lceil\hat{x}_j\rceil\rbrace .
\\]

Because \\(x_j\\) must be integer, \\(F_N=F_L\cup F_R\\) and \\(F_L\cap F_R=\varnothing\\). The fractional LP point is excluded from both children, but no feasible integer point is lost. For a mixed-integer problem, branch only on a variable required to be integer (or use another valid integer disjunction).

The **frontier** is the collection of generated, open nodes whose subtrees have not yet been resolved. **Fathoming** closes a node using a valid proof. A closed node does not require further descendants.

## Mathematical formulation

Let \\(P_N\\) be the node LP relaxation (same linear constraints and branch bounds, integer restrictions relaxed). Then \\(F_N\subseteq P_N\\). If the LP is feasible and bounded, define its optimum \\(b_N\\).

For maximization,

\\[
z_N^{\star}=\max_{x\in F_N}c^\top x\le b_N=\max_{x\in P_N}c^\top x.
\\]

For minimization,

\\[
z_N^{\star}=\min_{x\in F_N}c^\top x\ge b_N=\min_{x\in P_N}c^\top x.
\\]

These comparisons apply where integer optima exist. If the LP is infeasible, \\(F_N\\) must be empty. If the LP optimizer satisfies all integrality restrictions, its objective equals the node's integer optimum: there is no relaxation gap at that solution.

Let \\(I\\) be the objective of the best feasible integer solution found. For maximization we prune a node when \\(b_N\le I\\); for minimization we prune when \\(b_N\ge I\\). These inequalities require an actual incumbent; a missing incumbent is not zero.

Since the teaching objective is integer-valued, we may replace a maximizing LP upper bound by \\(\lfloor b_N\rfloor\\), and a minimizing LP lower bound by \\(\lceil b_N\rceil\\). In a model with arbitrary real costs this is not generally legal. The integer lattice of the **objective**, not merely integer decision variables, justifies rounding the bound.

For a nonempty frontier \\(\mathcal{O}\\) and an existing incumbent, the global upper bound for maximization is

\\[
U=\max\bigl(\lbrace I\rbrace \cup\lbrace b_N:N\in\mathcal O\rbrace \bigr).
\\]

For minimization the global lower bound is

\\[
L=\min\bigl(\lbrace I\rbrace \cup\lbrace b_N:N\in\mathcal O\rbrace \bigr).
\\]

An unsolved child can inherit its parent's valid bound. Once solved, its own LP can strengthen that bound. If no incumbent exists, omit \\(I\\) from the formula; the opposite bound and the incumbent-based gap are unavailable. Before solving the root, neither a root LP bound nor an incumbent is known. When the global optimistic bound equals the feasible score, optimality is already certified; the explorer may still solve open nodes to show each explicit closure. When the frontier is empty and an incumbent exists, its objective is both a valid lower and upper bound. When the frontier is empty and no incumbent exists, the integer model is infeasible.

## Solution approach

A reusable algorithm for finite bounded integer search:

1. Initialize the open-node list with the root. No incumbent is assumed.
2. Select an open node and solve its LP relaxation.
3. If infeasible, fathom it. Otherwise compute the valid bound and optionally tighten it using the objective lattice.
4. If an incumbent exists and the bound cannot improve it, fathom by bound.
5. If the LP optimizer satisfies all integer domains, update the incumbent if improved and fathom by integrality.
6. Otherwise choose a fractional integer variable, create its two children, and put them on the frontier with inherited bounds.
7. Repeat until the frontier is empty. An existing feasible incumbent is then optimal; otherwise the integer model is infeasible.

The order of checks matters for the displayed explanation: this implementation checks bound dominance before integrality, so a tied integral LP may be classified as bound-pruned. Either proof is valid for finding one optimum. To enumerate all optimal solutions, equality pruning and the integral-node stopping rule need modification.

The explorer uses depth-first search, with a choice of left or right child visited first. Modern MIP solvers may use best-bound selection, pseudocost-based branching, cuts, heuristics, presolve and numerical tolerances. The essential guarantee is the validity of the node bounds and partition, not a particular search order.

For an aircraft scheduling model, a node might restrict an aircraft assignment to 0 or 1 while permitting relaxed decisions elsewhere. A feasible schedule supplies a realizable objective and the relaxation supplies a bound on the remaining search. The exact model and solver tolerances determine what can actually be certified.

## Python implementation

The example below uses integer arithmetic on coordinates scaled by six. All vertex coordinates of this teaching family lie on that lattice: intersections of the capacity lines, integer node bounds and half-integer delivery constraint have denominators dividing six. The browser intersects boundary lines; Python independently scans columns of that lattice and uses the feasible endpoint in each column. Neither branch-and-bound implementation calls integer enumeration to choose or certify an incumbent.

[Download the exact Python example]({{ '/assets/code/optimization/opt011_example.py' | relative_url }}). Run with Python 3, no third-party packages required.

```python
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
```

The default result is scaled \\((18,6,66)\\): divide by six to obtain \\((3,1,11)\\). The trace visits nodes 1, 3 and 2. Try changing sense to min, changing order to left, or enabling tighten. The terminal result remains correct, while the traversal and pruning decisions can differ. The teaching oracle is deliberately limited to this finite two-variable family; an arbitrary MILP requires a general-purpose LP solver at each node.

## Failure modes and assumptions

- **Wrong direction:** Pruning a maximization node because its LP upper bound exceeds the incumbent could remove the optimum. A high upper bound means improvement is still possible.
- **Invalid feasible candidate:** A fractional or resource-violating point must never replace the incumbent. Simply rounding an LP solution can violate constraints.
- **Missing incumbent:** A valid LP bound alone does not guarantee any integer-feasible solution, and multiplying or dividing a missing gap has no meaning.
- **Incomplete split:** Children must cover the parent's integer-feasible points; their LP regions need not cover its entire continuous relaxation.
- **Unbounded or numerically ambiguous LP:** Do not treat an unresolved relaxation as infeasible or as a finite bound. This lab has finite variable boxes and exact integer arithmetic; production solvers handle statuses and tolerances explicitly.
- **Premature stop:** A time limit with a nonempty frontier may leave an incumbent and a gap, not necessarily a proof of optimality. B&B has exponential worst-case search growth.
- **Rounding and ties:** Tighten bounds only on a known objective lattice. Equality pruning certifies one optimum; it does not list all optimal solutions.

For further reading, see [OPT-010 — LP Relaxations and Bounds]({{ '/optimization/learn/algorithms/lp-relaxations-and-bounds/' | relative_url }}) for the bound proof and solver gap conventions, and [OPT-009 — Enumeration, Search, and Complexity]({{ '/optimization/learn/algorithms/enumeration-search-and-complexity/' | relative_url }}) for the exhaustive reference. For an additional textbook treatment of the algorithm, see [Mathematical Optimization: Solving Problems using Gurobi and Python — Branch-and-bound](https://scipbook.readthedocs.io/en/latest/intro.html#branch-and-bound) (checked December 25, 2026).

## Knowledge check

<details markdown="1">
<summary><strong>1. Why do the two branches cover every integer-feasible solution?</strong></summary>

For a fractional value \\(\hat{x}=2.4\\), any integer \\(x\\) satisfies either \\(x\le2\\) or \\(x\ge3\\). No integer lies in the deleted open interval. The two child integer sets are disjoint.
</details>

<details markdown="1">
<summary><strong>2. In a maximization node, the incumbent is 15 and LP bound is 14.7. Should we branch?</strong></summary>

No. Every feasible integer solution in that node has objective at most 14.7, which is below the feasible incumbent 15. Fathom by bound.
</details>

<details markdown="1">
<summary><strong>3. In minimization, the incumbent cost is 9 and a node has LP cost 8.5. Can it be pruned?</strong></summary>

Not by the raw bound: a cost below 9 is still possible. If every integer-feasible cost is known to be integer-valued, \\(\lceil 8.5\rceil=9\\) and equality pruning is valid for finding one optimizer.
</details>

<details markdown="1">
<summary><strong>4. The root LP is feasible. Does that prove an integer solution exists?</strong></summary>

No. Select the LP-only scenario: the relaxation can meet 4.5 blocks at \\(B=7\\), but the two capacity constraints imply total delivery at most \\(14/3\\). Integer delivery would have to be at least 5, which is impossible. The family demonstrates integer infeasibility after valid tree closure.
</details>

<details markdown="1">
<summary><strong>5. A maximizing frontier has bounds 18, 20 and 16, with a feasible incumbent of 17. What is the global bound interval?</strong></summary>

The global upper bound is \\(\max(17,18,20,16)=20\\); the best feasible lower bound is 17. The interval is \\([17,20]\\) and the absolute gap is 3. Prune the branch with bound 16.
</details>

<details markdown="1">
<summary><strong>6. Why is an integral LP optimizer enough to close its node?</strong></summary>

It is feasible in the original node and attains the relaxation bound. Since the integer feasible set is contained in the relaxation, no integer point in that node can improve it.
</details>

<details markdown="1">
<summary><strong>7. Does processing the left child before the right child alter the mathematical optimum?</strong></summary>

No. A valid exhaustive branch-and-bound search covers or correctly fathoms every integer point. Order changes when a good incumbent is found, and therefore how quickly valid pruning occurs. Compare both settings in LAB-D.
</details>

## Recap and next step

Branch-and-bound solves integer optimization by partitioning the search space, using optimistic node bounds, updating incumbents from feasible solutions and pruning only with valid evidence. A completed tree establishes an exact optimum or integer infeasibility, whereas an unfinished tree provides only whatever bounds and feasible solutions have been obtained.

Continue to [OPT-012: Branch-and-Cut]({{ '/optimization/learn/algorithms/branch-and-cut/' | relative_url }}), which explains how valid inequalities tighten relaxations without deleting integer-feasible decisions. Also revisit [LAB-D]({{ '/optimization/labs/branch-and-bound/' | relative_url }}) and compare both objective senses and bound settings.
