---
layout: optimization-lesson
title: "LP Relaxations and Bounds"
seo_title: "LP Relaxations and Bounds: Certify Integer Solutions | Optimization Lab"
description: "Explore LP relaxations, upper and lower bounds for maximization and minimization, integrality gaps, integer-valued objective tightening and optimality certificates with exact interactive geometry and Python."
permalink: /optimization/learn/algorithms/lp-relaxations-and-bounds/
lesson_id: OPT-010
lesson_status: published
level: algorithms
level_label: Optimization Algorithms
difficulty: Intermediate
estimated_minutes: 30
subtitle: "Relax the model. Bound the answer. Know what the bound proves."
learning_objectives:
  - "Explain why the LP relaxation contains every integer-feasible solution."
  - "Assign the correct upper and lower bounds for both objective senses."
  - "Distinguish a candidate-based optimality gap from the integrality gap."
  - "Tighten a valid bound when the objective is integer-valued and identify an optimality certificate."
  - "Interpret missing bounds, infeasible models and zero-denominator relative gaps correctly."
prerequisites:
  - title: "OPT-006: Linear Programs and Geometry"
    url: /optimization/learn/modeling/linear-programs-and-geometry/
  - title: "OPT-007: Integer and Mixed-Integer Models"
    url: /optimization/learn/modeling/integer-and-mixed-integer-models/
  - title: "OPT-009: Enumeration, Search, and Complexity"
    url: /optimization/learn/algorithms/enumeration-search-and-complexity/
previous_lesson:
  title: "Enumeration, Search, and Complexity"
  url: /optimization/learn/algorithms/enumeration-search-and-complexity/
next_lesson:
  title: "Branch-and-Bound"
  url: /optimization/learn/algorithms/branch-and-bound/
concepts: [lp-relaxation, upper-bound, lower-bound, integrality-gap, optimality-gap, relative-optimality-gap, integer-objective-bound, optimality-certificate]
labs: [relaxation-explorer]
reviewed_on: 2026-12-25
last_modified_at: 2026-12-25
math_reviewed: true
accessibility_reviewed: true
code_verified: true
license: "© 2026 Kamal Acharya. All rights reserved."
robots: index,follow
sitemap: true
---

> **Teaching scope:** All resource quantities and scores are original synthetic data. The example uses exact small-model geometry and enumeration, not a commercial MIP solver, operational data or measured speedups.

## In one minute

In OPT-009, complete enumeration proved an optimum by checking every candidate. For large integer models, that can be prohibitively expensive. Instead of asking only “What is the best feasible solution I have found?”, a solver also asks “How good could any solution possibly be?”

A linear programming (LP) relaxation removes integrality requirements while keeping all other constraints and the same objective. This permits additional fractional decisions. Because every integer-feasible decision is still allowed, the LP optimum is an upper bound for a maximization problem and a lower bound for a minimization problem. A feasible integer decision supplies the opposite bound.

The space between these bounds is uncertainty about the optimal objective. It is not automatically the true loss of the current solution. When the bounds meet, the candidate is provably optimal. When an objective is known to be integer-valued, a fractional LP bound can sometimes be tightened enough to prove optimality immediately.

**Your goal:** Explain the direction, validity and strength of each bound before moving on to search with pruning.

## Driving question

Imagine allocating two activities in **whole delivery blocks**, x and y. One block of A earns 3 score points and one block of B earns 2. The activities consume two shared resources differently.

| Quantity | A (x) | B (y) | Rule |
|---|---:|---:|---|
| Resource 1 (units/block) | 2 | 1 | At most B units |
| Resource 2 (units/block) | 1 | 2 | At most B units |
| Delivery (blocks/block) | 1 | 1 | At least D blocks |
| Score (points/block) | 3 | 2 | Maximize or minimize the same score |

Each activity must use a nonnegative whole number of blocks. At the default B=7 and D=3.5, selecting (2,2) satisfies both resources and the delivery requirement. Its score is 10. Is this the highest achievable score? Can we prove that without inspecting every possible whole-block pair?

For minimization, interpret score as a cost with the same coefficients. The objective direction changes, not the feasible region. The question becomes: can any whole-block plan cost less than the current candidate?

## Interactive intuition

1. At the default maximum, locate the green continuous polygon, blue integer points and orange candidate. Predict whether the fractional LP solution is a valid whole-block decision.
2. Read both raw bounds: 10 and 35/3. Compare the exact integer reference of 11. Which gap concerns the candidate, and which compares the two exact models?
3. Choose **Use an optimal integer candidate**. The bound rounds down to 11 and the selected score is 11. Explain why the raw gap is positive but the integer-tightened gap equals zero.
4. Select **Minimization**. Note the direction reversal: the LP supplies a lower bound of 7 and the same selected candidate supplies an upper bound of 10. Try the optimal integer candidate of cost 9. Is it certified using the LP bound alone?
5. Select **Coincident bounds**. Then choose **LP feasible, integer infeasible** and **Both infeasible**. Explain which implication about feasibility is valid.
6. Choose **Zero objective** and inspect the relative gap. Move either candidate slider to an infeasible input and explain why it cannot supply a candidate-side bound.

{% include optimization/labs/relaxation.html %}

## What you observed

For the default maximization, the LP polygon has three vertices: \\((3.5,0)\\), \\((7/3,7/3)\\), and \\((0,3.5)\\). Their scores are 10.5, 35/3, and 7 points. The middle vertex is the LP maximum.

The integer feasible set contains just three points: \\((1,3)\\), \\((2,2)\\), and \\((3,1)\\), with respective scores 9, 10, and 11.

| Objective | LP optimum | Integer optimum | Selected (2,2) | Raw interval for integer optimum |
|---|---:|---:|---:|---|
| Maximize | 35/3 | 11 | 10 | [10, 35/3] |
| Minimize | 7 | 9 | 10 | [7, 10] |

The relaxed maximum's fractional solution is not allowed by the original model. Rounding both coordinates to 2 gives a feasible but suboptimal integer solution; rounding up to 3 violates both resource constraints. Always check the rounded decisions.

At the minimum, \\((0,3.5)\\) is LP-optimal, yet \\((0,4)\\) violates resource 2. The true integer minimum is \\((1,3)\\). Minimization and maximization must not share the same bound-direction formula.

## Formal definition

Let \\(F_I\\) denote the integer-feasible set and \\(F_R\\) the LP-relaxed feasible set. Since the relaxation removes only the integrality requirements,

\\[
F_I\subseteq F_R.
\\]

The objective \\(f(x)=c^Tx\\) is the same on both sets. When both optima are finite and attained, the subset relationship gives:

\\[
\max_{x\in F_I} f(x)\le\max_{x\in F_R}f(x)
\\]

\\[
\min_{x\in F_R} f(x)\le\min_{x\in F_I} f(x).
\\]

For any feasible integer decision \\(\hat x\\), let its value be \\(z_c=f(\hat x)\\). Write \\(z_I^{\star}\\) for the exact integer optimum and \\(z_R^{\star}\\) for the relaxation optimum. Then:

\\[
\text{Max:}\quad z_c\le z_I^{\star}\le z_R^{\star}
\\]

\\[
\text{Min:}\quad z_R^{\star}\le z_I^{\star}\le z_c.
\\]

A **lower bound** \\(L\\) is no greater than the optimum. An **upper bound** \\(U\\) is no less than the optimum. This language does not change with objective sense; what supplies each bound changes. A candidate must be feasible to supply its bound, whereas a relaxation bound must follow from a valid set enlargement and exact/sufficiently certified optimization (not a sampled LP point).

## Mathematical formulation

The integer program is

\\[
\max\;\text{or}\;\min\quad 3x+2y
\\]

subject to the resource constraints and delivery requirement:

\\[
2x+y\le B,\qquad x+2y\le B,
\\]

\\[
x+y\ge D,
\\]

with domains

\\[
x,y\in\mathbb Z_{\ge0}.
\\]

The LP replaces the last line by \\(x,y\in\mathbb R_{\ge0}\\). All other rules and coefficients are unchanged. B is an integer between 0 and 12, and D is a half-integer between 0 and 8.

**Independent analytic upper bound:** For the default B=7, multiply resource 1 by \\(4/3\\), resource 2 by \\(1/3\\), and add:

\\[
\frac43(2x+y)+\frac13(x+2y)
=3x+2y\le\frac{35}{3}.
\\]

The nonnegative multipliers preserve the direction of both inequalities. The point \\((7/3,7/3)\\) meets both resource limits exactly and also meets delivery. Therefore the bound is attained in the LP, not merely conjectured from a chart. This is a simple linear combination certificate (a glimpse of LP duality).

**Independent analytic lower bound:** For minimization, nonnegativity gives

\\[
3x+2y=2(x+y)+x\ge2D=7.
\\]

The point \\((0,3.5)\\) attains this lower bound while satisfying the resources. Hence the minimum relaxed value is exactly 7.

### Two different gaps

The **absolute integrality gap** compares the exact LP optimum to the exact integer optimum:

\\[
g_{\rm int}=\lvert z_R^{\star}-z_I^{\star}\rvert.
\\]

It is \\(2/3\\) for our maximum and \\(2\\) for our minimum. It requires both exact finite optima. It describes this model's relaxation strength, not how close an arbitrary candidate is to the integer optimum.

The **absolute candidate bound gap** is \\(U-L\\). For the default selected maximum, \\(35/3-10=5/3\\); the actual loss is only 1 because the exact integer optimum is 11. For minimizing the same candidate, the raw gap is \\(10-7=3\\), while the actual loss is 1. In real large models the exact loss is usually unknown while the bound gap is known.

A useful relative convention is \\(g_{\rm rel}=(U-L)/\lvert z_c\rvert\\) when the candidate is nonzero. Our default raw maximum candidate gap is about 16.67%. This is not the same as dividing 2/3 by the LP value, and other denominators are possible. Gurobi's MIPGap attribute uses the absolute incumbent objective in its denominator. The explorer displays “undefined” at a zero candidate; solver-specific zero handling and termination rules must be checked in the solver's documentation.

### Tightening the bound

Here all integer decisions have integer objective values (integer coefficients and no continuous contribution). For maximization, \\(z_I^{\star}\le35/3\\) implies

\\[
z_I^{\star}\le\lfloor35/3\rfloor=11.
\\]

The feasible candidate \\((3,1)\\) achieves 11, so 11 ≤ integer optimum ≤ 11. The candidate is certified optimal by the tightened bound, even though the raw integrality gap is positive. For minimization, round a valid lower bound **up**, using \\(\lceil z_R^{\star}\rceil\\), because the integer optimum cannot be fractional. Here the minimum LP value is already 7; it does not certify cost 9.

Never round a maximum bound up to strengthen it or a minimum bound down to strengthen it. More importantly, don't apply integer rounding to an objective that need not be integer-valued (for example, a MILP with a continuous cost term). Numerical solver tolerances also deserve care; this lesson's bounds use exact rational arithmetic.

## Solution approach

The browser solves the tiny relaxed LP by intersecting every pair of the five constraint boundaries. It retains intersections meeting all inequalities. A nonempty bounded polytope has a vertex where a linear objective reaches its optimum; if an entire optimal edge is tied, its endpoints and their convex combinations describe the optimal face.

Every possible vertex in this family has coordinates that are integer multiples of \\(1/6\\): determinants of the boundary pairs have magnitude 1, 2 or 3, and the half-integer right-hand side occurs only on the delivery boundary, whose nonparallel intersections have determinant 1. Scaling by six yields exact integer coordinates and exact constraint/score comparisons. Degenerate lines and points are included; parallel boundaries do not supply unique intersections.

For the integer problem, all feasible x and y lie in \\([0,B]\\). Enumerating every integer pair gives a separate exact reference, including ties. This is appropriate for a tiny teaching model; the method is not an efficient general MIP algorithm.

### What can we infer before enumerating?

- An **empty relaxation** implies the integer problem is infeasible, because the smaller set cannot contain a solution.
- A **feasible relaxation** does not imply integer feasibility: B=7, D=4.5 has a fractional LP solution but no integer-feasible pair.
- A **feasible integer candidate and coincident valid bounds** establish an optimum. A nonzero gap does not prove a candidate is suboptimal; there might be a stronger bound.
- An unbounded relaxation provides no finite bound in its improving direction; it does not establish that a more restricted integer model is feasible and unbounded. This lab is deliberately bounded for every setting.
- If no integer candidate has been found, leave its side of the interval missing. A failed trial alone does not prove infeasibility.

In branch-and-bound, each subproblem can have its own relaxation bound. For a maximization node, if its upper bound is no greater than an incumbent elsewhere, that node cannot improve the incumbent. For minimization, a node's lower bound must be no smaller than the incumbent to exclude a better solution. Equality pruning suffices when searching for one optimal solution or its value; finding every tied optimizer can require retaining equal-bound nodes. The next lesson will develop the tree and valid pruning rules.

## Python implementation

[Download the complete Python example]({{ '/assets/code/optimization/opt010_example.py' | relative_url }}) and run it using Python 3.10 or newer. The standard-library code independently scans feasible intervals in scaled coordinates rather than intersecting boundary pairs. It uses exact fractions for outcomes.

```python
"""OPT-010: exact LP relaxation and integer bounds (standard library).
Model: min/max 3x+2y, 2x+y<=B, x+2y<=B, x+y>=D, x,y>=0.
D=D2/2. Scaled coordinates X=6x, Y=6y include all LP vertices.
"""
from fractions import Fraction


def solve(B=7, D2=7, sense="max", x=2, y=2):
    for n, hi in ((B, 12), (D2, 16), (x, 12), (y, 12)):
        if type(n) is not int or not 0 <= n <= hi:
            raise ValueError("Unsupported integer setting.")
    if sense not in ("max", "min"):
        raise ValueError("Unsupported objective sense.")
    choose = max if sense == "max" else min

    def scan(step):
        # For each X the feasible Y interval is
        # [max(0,3D2-X), min(6B-2X,(6B-X)/2)].
        # All LP vertices lie on the sixth-lattice; restricting
        # the scan to its X values preserves a continuous optimum.
        values = []
        for X in range(0, 6*B+1, step):
            low = max(0, 3*D2-X)
            high = min(6*B-2*X, (6*B-X)//2)
            first = -(-low//step)*step
            last = high//step*step
            if first <= last:
                Y = last if sense == "max" else first
                values.append(3*X+2*Y)
        return Fraction(choose(values), 6) if values else None

    lp, ip = scan(1), scan(6)
    valid = 2*x+y <= B and x+2*y <= B and 2*(x+y) >= D2
    candidate = Fraction(3*x+2*y) if valid else None
    if lp is None:
        tight = None
    elif sense == "max":
        tight = lp.numerator//lp.denominator
    else:
        tight = -(-lp.numerator//lp.denominator)
    gap = abs(lp-ip) if lp is not None and ip is not None else None
    raw = abs(lp-candidate) if lp is not None and candidate is not None else None
    certificate = abs(tight-candidate) if raw is not None else None
    relative = raw/abs(candidate) if raw is not None and candidate else None
    return lp, ip, candidate, tight, gap, raw, certificate, relative


if __name__ == "__main__":
    maximum = solve()
    minimum = solve(sense="min")
    assert maximum[:7] == (Fraction(35, 3), 11, 10, 11, Fraction(2, 3), Fraction(5, 3), 1)
    assert minimum[:7] == (7, 9, 10, 7, 2, 3, 3)
    assert solve(x=3, y=1)[6] == 0  # integer-valued upper bound certifies
    assert solve(D2=9)[:2] == (Fraction(35, 3), None)
    assert solve(D2=10)[:2] == (None, None)
    assert solve(B=6, D2=8)[:2] == (10, 10)
    assert solve(B=0, D2=0, x=0, y=0)[7] is None
    print("Maximum: LP=35/3, integer=11, selected=10, tightened upper=11.")
    print("Minimum: LP=7, integer=9, selected=10, tightened lower=7.")
    print("PASS: both senses, tightened certificate, LP-only, infeasible, zero.")
```

The script reports the maximum 35/3 versus integer 11 and the minimum 7 versus integer 9. Its certificate is computed separately from the exact integer reference. Independent regression tests also compare the LP and integer values with SciPy/HiGHS, including both feasibility statuses. Solver verification is of this synthetic family, not evidence that the model represents a real operation.

## Failure modes and assumptions

- **Confusing bound direction:** The relaxed maximum is an upper bound; the relaxed minimum is a lower bound.
- **Treating a fractional LP decision as implementable:** It may violate the original domains. A relaxation gives a bound, not necessarily an integer solution.
- **Equating LP feasibility with integer feasibility:** The LP-only scenario disproves this.
- **Using a gap from an infeasible candidate:** An infeasible score is not an incumbent-side bound. Missing values remain missing.
- **Confusing candidate loss and integrality gap:** The selected candidate may differ from the best integer solution.
- **Rounding blindly:** Rounding coordinates can violate constraints. Integer-valued objective bound tightening is a different operation.
- **Claiming every positive gap proves suboptimality:** A bound may be loose. Even the exact integer optimizer can retain a positive raw LP gap.
- **Comparing percentage gaps without a denominator:** Relative gap conventions and treatment of zero depend on the solver; report the definition and availability.
- **Extrapolating the toy example:** LP relaxation quality varies with formulation; a good bound here does not establish good performance for real routing or scheduling.

## Knowledge check

Try the questions before opening the answers.

<details markdown="1"><summary><strong>1. Why can an LP relaxation have additional feasible solutions but never exclude an original feasible decision?</strong></summary>

All original constraints remain except integrality, so every feasible integer point satisfies the relaxed rules. Fractional points may now be permitted. Thus \\(F_I\subseteq F_R\\).

</details>

<details markdown="1"><summary><strong>2. Which bound direction is supplied by a feasible solution of a minimization problem? Which direction is supplied by its LP optimum?</strong></summary>

A feasible solution supplies an upper bound; the relaxed optimum supplies a lower bound. In the default example these are 10 and 7, respectively. Their interval contains the true integer minimum, 9.

</details>

<details markdown="1"><summary><strong>3. For the default maximum, why are the candidate bound gap and integrality gap different?</strong></summary>

The candidate score is 10, so the candidate gap is \\(35/3-10=5/3\\). The integer optimum is 11, so the integrality gap is \\(35/3-11=2/3\\). The actual candidate loss is 1. Only the exact integer and LP optima are used in the integrality gap.

</details>

<details markdown="1"><summary><strong>4. How can score 11 be certified if the relaxed maximum is 35/3?</strong></summary>

The whole-block objective is integer-valued. The upper bound can be tightened to \\(\lfloor35/3\rfloor=11\\). Score 11 is feasible, so lower bound = upper bound = 11. The argument would not generally hold if the objective were continuous-valued.

</details>

<details markdown="1"><summary><strong>5. If the LP is feasible but enumeration finds no feasible integer decision, is this a contradiction?</strong></summary>

No. At B=7, D=4.5 the relaxed point (7/3,7/3) is feasible, but every integer decision has total delivery at most 4. If the LP is infeasible then the original model must also be infeasible.

</details>

<details markdown="1"><summary><strong>6. At B=D=0, why is the absolute gap zero but the displayed relative gap undefined?</strong></summary>

The feasible zero solution and the LP bound both equal zero, so the exact optimum is zero. The chosen relative convention divides by the absolute candidate score, which is also zero. The absolute certificate remains valid without division.

</details>

## Recap and next step

A relaxation is a method for obtaining valid objective bounds by relaxing constraints, not a way to make a fractional solution feasible in the original model. Read the objective sense first, attach the feasible candidate and LP optimum to their correct sides, and distinguish the integrality gap from the candidate certificate gap. Coincident valid bounds prove the optimal value.

Try the [standalone LP Relaxation Explorer]({{ '/optimization/labs/relaxation/' | relative_url }}) again. Review [OPT-009]({{ '/optimization/learn/algorithms/enumeration-search-and-complexity/' | relative_url }}) if the exact search reference is unfamiliar. Continue to [OPT-011: Branch-and-Bound]({{ '/optimization/learn/algorithms/branch-and-bound/' | relative_url }}), which uses these bounds to avoid searching subproblems that cannot improve an incumbent.

**Primary references:**

- [Gurobi Optimizer Model Attributes](https://docs.gurobi.com/projects/optimizer/en/current/reference/attributes/model.html): ObjVal, ObjBound, and relative MIPGap conventions. The explorer's mathematical gap is explicitly distinguished from solver termination behavior.
- [SciPy linprog — HiGHS](https://docs.scipy.org/doc/scipy/reference/optimize.linprog-highs.html): linear programming conventions and independent numerical verification.
- [SciPy milp](https://docs.scipy.org/doc/scipy/reference/generated/scipy.optimize.milp.html): mixed-integer linear programming interface. The public Python script requires neither SciPy nor a solver.
