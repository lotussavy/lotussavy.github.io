---
layout: optimization-lesson
title: "Linear Programs and Geometry"
seo_title: "Linear Programs and Geometry: Vertices and Optimal Edges | Optimization Lab"
description: "Move linear objective lines over a feasible region, distinguish a unique optimum from an optimal edge, check tight constraints, and reproduce the results in Python."
permalink: /optimization/learn/modeling/linear-programs-and-geometry/
lesson_id: OPT-006
lesson_status: published
level: modeling
level_label: Mathematical Modeling
difficulty: Beginner
estimated_minutes: 22
subtitle: "Read a linear model as a region, a direction and a supporting line."
learning_objectives:
  - "Recognize a continuous linear program from its objective and constraints."
  - "Interpret half-planes, vertices and objective level lines."
  - "Find and certify the optimum of a bounded two-variable linear program."
  - "Explain why an entire edge can be optimal and why tightness alone is insufficient."
  - "Distinguish empty, line, point and constant-objective cases from unbounded objectives."
prerequisites:
  - title: "OPT-003: Feasibility and Trade-offs"
    url: /optimization/learn/foundations/feasibility-and-trade-offs/
  - title: "OPT-005: Variables and Domains"
    url: /optimization/learn/modeling/variables-and-domains/
previous_lesson:
  title: "Variables and Domains"
  url: /optimization/learn/modeling/variables-and-domains/
next_lesson:
  title: "Integer and Mixed-Integer Models"
  url: /optimization/learn/modeling/integer-and-mixed-integer-models/
concepts: [linear-program, feasible-set, extreme-point, level-set, tight-constraint, slack, optimal-face]
labs: [lp-region-explorer]
reviewed_on: 2026-12-09
last_modified_at: 2026-12-09
math_reviewed: true
accessibility_reviewed: true
code_verified: true
license: "© 2026 Kamal Acharya. All rights reserved."
robots: index,follow
sitemap: true
---

> **Teaching model:** Activities, resource limits and score coefficients are synthetic. This lesson adds a linear objective to OPT-003's continuous feasibility model. It does not reuse OPT-005's quadratic objective or impose integer decisions.

## In one minute

A linear program chooses real-valued decisions to maximize or minimize a linear objective while satisfying linear constraints. In two dimensions, each inequality keeps one side of a straight boundary. Their intersection is the feasible region.

The objective adds a way to rank that region. Points with the same linear score lie on parallel lines when the objective is nonconstant. Move such a line toward higher scores until it last touches the feasible set. That contact can be one corner or an entire edge.

For a nonempty bounded region defined by closed linear constraints, at least one vertex is optimal. This does **not** mean every optimal point must be a vertex. If two vertices tie for the maximum, every point between them ties too.

You will explore those cases, check constraints at a selected point, and certify a small model's answer with a bound and independent Python calculations.

**Your goal:** Explain both the best objective value and the complete set of decisions that attain it.

## Driving question

How should a team divide activity-hours between two divisible tasks?

Let \\(x\\) and \\(y\\) be the hours of Activities A and B during one planning period. Both consume one hour of a shared time budget per activity-hour. A needs two staff-hours per activity-hour; B needs one. Suppose the team has **8 shared hours** and **10 staff-hours**.

Give A a synthetic score of **3 points/hour** and B **2 points/hour**. The team's score is \\(z=3x+2y\\). A earns more per activity-hour, but also consumes more staffing. Which combination should win?

The feasible point \\((3,4)\\) uses all staffing and scores 17. Is using a resource completely enough to prove that this decision is optimal? Predict the answer before selecting an optimal point.

## Interactive intuition

1. Keep the default constraints and objective. Compare selected \\((3,4)\\) with the vertex table. Which vertex attains the highest score?
2. Select **an optimal point**. Read the time and staffing checks. Then move only the **Activity B score** slider. Do the feasible vertices change?
3. Choose **Optimal edge**. The objective becomes \\(2x+y\\). Selected \\((3,4)\\) is optimal even though it is not a vertex. Read the entire optimal segment.
4. Choose **Favor activity B**. Which endpoint now wins, and why does the objective line change direction?
5. Choose **Zero objective**. The selected interior point is optimal. Why is there no distinguished objective line?
6. Compare **Empty set**, **Line segment** and **Single point**. A zero-area set can still contain an optimizer. Reset when finished.

{% include optimization/labs/lp.html %}

## What you observed

With the default resources, the feasible polygon has four vertices:

| Vertex (x, y), hours | Score 3x + 2y, points | Tight resource constraints |
|---|---:|---|
| (0, 0) | 0 | Neither |
| (5, 0) | 15 | Staffing |
| (2, 6) | 18 | Time and staffing |
| (0, 8) | 16 | Time |

Domain bounds may also be tight, such as \\(y=0\\) at \\((5,0)\\). The table's last column lists the two resource constraints only.

The unique default optimizer is \\((2,6)\\), with value **18 points**. Point \\((3,4)\\) has tight staffing but scores only 17. A tight constraint describes equality at a point; it does not by itself establish optimality or the value of extra capacity.

Changing only \\(a,b\\) changes how feasible points are ranked. It leaves the region fixed. For objective \\(2x+y\\), both \\((2,6)\\) and \\((5,0)\\) score 10. Their whole connecting segment also scores 10, including \\((3,4)\\). The vertex table identifies optimal endpoints; the **All optimal decisions** text includes every point between them.

With both coefficients zero, every feasible point scores zero. The whole feasible region is optimal, including its interior when it has one.

## Formal definition

A **linear program (LP)** has continuous decision variables, a linear objective and linear equality or inequality constraints. Fixed constants are allowed. Products of decision variables, squares, or variable-dependent coefficients generally break linearity. Integer restrictions produce an integer or mixed-integer model rather than a continuous LP.

A **half-plane** is the set satisfying one two-variable linear inequality. Intersect the active half-planes and domain bounds to obtain the feasible region. These closed regions are convex: the segment between any two feasible decisions remains feasible.

An **extreme point**, or vertex, cannot be written as a strict convex combination of two distinct feasible points. Here these are polygon corners, segment endpoints, or the sole point of a singleton set.

For fixed \\(a,b\\), a **level set** contains points sharing one value \\(z\\). If \\((a,b)\ne(0,0)\\), the equation \\(ax+by=z\\) describes a line. The **optimal face** is the set of all feasible points attaining the optimum; it may be a vertex, a segment, or the whole region.

| Symbol | Meaning and units | Role in one solve |
|---|---|---|
| x, y | Divisible activity-hours | Continuous decision variables |
| a, b | Synthetic points per activity-hour | Fixed objective coefficients, 0–6 |
| T | Shared time allowance, hours | Fixed limit, 0–20 |
| S | Staffing capacity, staff-hours | Fixed limit, 0–30 |
| M | Optional minimum total activity, hours | Fixed limit, 0–20 |

The staffing multipliers 2 and 1 have units of staff-hours per activity-hour. The fixed bounds \\(0\le x,y\le10\\) always apply, even when resource rules are unchecked.

## Mathematical formulation

The default model is

\\[
\max_{x,y\in\mathbb{R}}\ z=3x+2y
\\]

subject to

\\[
x+y\le8,\qquad 2x+y\le10,\qquad
0\le x\le10,\quad 0\le y\le10.
\\]

In the lab, replace 3 and 2 by \\(a,b\\), and 8 and 10 by \\(T,S\\). A checked minimum adds \\(x+y\ge M\\). An unchecked rule is removed, not replaced by a zero limit.

At a feasible point, the resource slacks are

\\[
s_T=T-x-y,\qquad s_S=S-2x-y.
\\]

Both are nonnegative when their rules pass; zero means tight. For the minimum, the nonnegative surplus is \\(x+y-M\\), displayed as slack in the rule table. A negative residual is a violation, not unused capacity.

Objective lines \\(3x+2y=z\\) have slope \\(-3/2\\). Increasing \\(z\\) moves parallel lines toward the direction \\((3,2)\\). A coefficient of zero gives a horizontal or vertical line without requiring division by that coefficient. If both coefficients are zero, level zero is the entire plane; other levels are empty.

## Solution approach

**For this bounded two-variable model:** find every feasible vertex, evaluate its score, keep the largest value, and retain all vertices attaining it. Their convex hull describes the entire optimal set. Enumeration of vertices is exact in principle; the browser uses floating-point geometry with a stated tolerance.

Why are vertices sufficient here? Every point in a nonempty bounded polytope is a convex combination of its vertices. A linear function at that point is the same weighted average of their objective values, so it cannot exceed the largest vertex value. Equality can hold between tied best vertices. This argument requires the stated polytope assumptions; it is not a theorem that arbitrary optimization problems have corner solutions.

For the default, solve the two tight resource boundaries:

\\[
x+y=8,\qquad 2x+y=10
\quad\Longrightarrow\quad (x,y)=(2,6).
\\]

Checking their intersection alone would not prove optimality. Here is a certificate valid for **every feasible point**:

\\[
3x+2y=(x+y)+(2x+y)\le8+10=18.
\\]

Point \\((2,6)\\) satisfies every constraint and attains 18. The upper bound and attainment prove optimality. To attain equality, both resource inequalities must be tight; their unique intersection proves uniqueness.

For objective \\(2x+y\\), staffing itself gives the bound 10. All feasible points on \\(2x+y=10\\) attain it. Substituting \\(y=10-2x\\) into the other rules gives \\(2\le x\le5\\), so the complete optimal segment is

\\[
(x,y)=(2+3t,\ 6-6t),\qquad 0\le t\le1.
\\]

The lab's **Select an optimal point** button chooses one optimal vertex for convenience. It preserves the full segment or region in the text. A general LP solver can return one optimizer even when many exist.

## Python implementation

The reproduction below enumerates pairs of boundary equations using exact rational arithmetic. It checks each intersection against all active inequalities, rather than copying the browser's polygon-clipping algorithm. Bounds guarantee a finite vertex list for every nonempty supported region, including a line or singleton.

[Download the complete Python example]({{ '/assets/code/optimization/opt006_example.py' | relative_url }}), save it as opt006_example.py and run it with **Python 3.10 or newer**. No packages are needed. The code below is identical to the download.

```python
"""OPT-006: exact two-variable bounded LP by boundary intersections.

Python 3.10+; standard library only. All coefficients are synthetic.
The continuous region is not a slider grid. Optimal vertices describe
the entire optimal set through their convex combinations.
"""
from fractions import Fraction
from itertools import combinations

DEFAULTS = dict(time=8, staff=10, minimum=6, timeOn=True,
                staffOn=True, minimumOn=False, a=3, b=2)


def settings(**changes):
    if changes.keys() - DEFAULTS.keys():
        raise ValueError("Unknown model setting.")
    s = dict(DEFAULTS, **changes)
    for key, upper in (("time", 20), ("staff", 30), ("minimum", 20),
                       ("a", 6), ("b", 6)):
        if type(s[key]) is not int or not 0 <= s[key] <= upper:
            raise ValueError(f"{key} must be an integer in [0, {upper}].")
    for key in ("timeOn", "staffOn", "minimumOn"):
        if type(s[key]) is not bool:
            raise ValueError(f"{key} must be a boolean.")
    return s


def inequalities(s):
    # Each tuple (u, v, w) means u*x + v*y <= w.
    rows = [(-1, 0, 0), (0, -1, 0), (1, 0, 10), (0, 1, 10)]
    if s["timeOn"]:
        rows.append((1, 1, s["time"]))
    if s["staffOn"]:
        rows.append((2, 1, s["staff"]))
    if s["minimumOn"]:
        rows.append((-1, -1, -s["minimum"]))
    return rows


def solve(**changes):
    s = settings(**changes)
    rows, vertices = inequalities(s), set()
    for (a, b, c), (d, e, f) in combinations(rows, 2):
        determinant = a * e - b * d
        if not determinant:
            continue
        x = Fraction(c * e - b * f, determinant)
        y = Fraction(a * f - c * d, determinant)
        if all(u * x + v * y <= w for u, v, w in rows):
            vertices.add((x, y))
    vertices = tuple(sorted(vertices))
    if not vertices:
        return dict(status="infeasible", vertices=(), optimal_vertices=(),
                    value=None)
    values = {p: s["a"] * p[0] + s["b"] * p[1] for p in vertices}
    best = max(values.values())
    return dict(status="optimal", vertices=vertices,
                optimal_vertices=tuple(p for p in vertices if values[p] == best),
                value=best)


if __name__ == "__main__":
    result = solve()
    assert result["optimal_vertices"] == ((Fraction(2), Fraction(6)),)
    assert result["value"] == 18
    print("Default: (2, 6) hours; maximum score = 18 points.")
    print("Certificate: 3x+2y = (x+y)+(2x+y) <= 8+10 = 18.")
    tied = solve(a=2, b=1)
    assert tied["optimal_vertices"] == ((Fraction(2), Fraction(6)),
                                       (Fraction(5), Fraction(0)))
    print("With 2x+y: every point on the segment (2,6)--(5,0) scores 10.")
    assert solve(a=0, b=0)["optimal_vertices"] == result["vertices"]
    assert solve(minimumOn=True, minimum=9)["status"] == "infeasible"
    assert solve(minimumOn=True, minimum=8)["value"] == 18
    assert solve(time=0)["optimal_vertices"] == ((Fraction(0), Fraction(0)),)
    print("PASS: optimal edge, zero objective, empty, line and single-point cases.")
```

The default output reports \\((2,6)\\), value 18, and the bound certificate. The optimal-edge case reports both endpoints; **all their convex combinations**, not only those two points, are optimal.

The project's separate verification suite cross-checks exact objective values and infeasibility against SciPy's HiGHS solver. It minimizes \\(-ax-by\\) because linprog is a minimization interface, and explicitly supplies both 0–10 bounds. Different optimizers are acceptable when their common best value is certified.

## Failure modes and assumptions

- **Checking a sampled grid.** Half-hour controls are an interface choice; the model permits every real feasible pair. The optimum is derived from geometry, not the highest sampled dot.
- **Calling every tight point optimal.** At the default objective, \\((3,4)\\) has tight staffing but loses to \\((2,6)\\).
- **Calling every optimizer a vertex.** With objective \\(2x+y\\), the interior of the optimal edge is optimal too. A zero objective makes the whole nonempty feasible set optimal.
- **Equating zero area with infeasibility.** A line segment and a singleton can have optimal decisions. In the empty preset, \\(x+y\ge9\\) contradicts \\(x+y\le8\\), so no optimizer or feasible objective value exists.
- **Confusing infeasibility with an unbounded objective.** Infeasible means no point satisfies the rules. Unbounded maximization means feasible scores can grow without limit. This lab's fixed box prevents that second case. Outside the lab, maximizing \\(x\\) subject only to \\(x\ge0\\) is unbounded.
- **Generalizing boundedness.** An unbounded region need not have an unbounded objective: maximizing \\(-x\\) over \\(x\ge0\\) attains 0. A general LP region can also have no vertices.
- **Changing the problem while describing one solve.** Moving coefficients or limits defines a new scenario. Synthetic linear scores assume constant per-hour contributions and additive resources; they are not measured operational benefits.
- **Treating numerical tolerance as exact equality.** Browser membership and tie comparisons use \\(10^{-9}\\); displayed coordinates use up to six decimals. The Python example uses exact fractions.

## Knowledge check

Try each question before opening its answer.

<details markdown="1"><summary><strong>1. Is maximizing 3x+2y with linear constraints and continuous x,y an LP? What if the objective contains x²?</strong></summary>

The first is a continuous LP. A nonzero squared term makes the objective nonlinear, even if every constraint remains linear. Requiring whole-number decisions changes the model to integer programming.

</details>

<details markdown="1"><summary><strong>2. Why is (2,6) globally optimal for the default model?</strong></summary>

It satisfies both resource limits and the bounds. Every feasible point has 3x+2y=(x+y)+(2x+y)≤8+10=18, and (2,6) attains 18. Attaining the bound forces both resource rules to be tight, whose unique intersection is (2,6).

</details>

<details markdown="1"><summary><strong>3. Does tight staffing make the default point (3,4) optimal?</strong></summary>

No. It is feasible and uses 10 staff-hours, but scores 17. Feasible (2,6) scores 18. Tightness is a constraint property at a point, not an optimality certificate.

</details>

<details markdown="1"><summary><strong>4. For objective 2x+y, are only the two best vertices optimal?</strong></summary>

No. Every point on the feasible segment from (2,6) to (5,0) attains 10, including nonvertex (3,4). With a=b=0 every feasible point instead attains the same value zero.

</details>

<details markdown="1"><summary><strong>5. What distinguishes the empty preset, a feasible line, and an unbounded objective?</strong></summary>

The empty preset imposes contradictory limits and has no feasible decision. A feasible line has zero area but may have a finite attained optimum. An unbounded objective admits arbitrarily high feasible scores; it cannot occur within this lab's fixed 0–10 box.

</details>

## Recap and next step

An LP combines continuous decisions, a linear objective and linear constraints. Geometry separates the feasible region from its ranking. For this nonempty bounded polytope, vertex evaluation finds a best value, while the optimal face includes every tied convex combination. A constraint being tight alone is insufficient; a valid bound plus a feasible point attaining it supplies a certificate.

Revisit the [standalone Linear Programming Explorer]({{ '/optimization/labs/linear-programming/' | relative_url }}) or [OPT-003's feasibility explanation]({{ '/optimization/learn/foundations/feasibility-and-trade-offs/' | relative_url }}). Continue to [OPT-007: Integer and Mixed-Integer Models]({{ '/optimization/learn/modeling/integer-and-mixed-integer-models/' | relative_url }}) to compare LP relaxation, integrality requirements and rounding.

### References and reproducibility

1. James Orlin and Ebrahim Nasrabadi, MIT OpenCourseWare. [Geometry and visualizations of linear programs, Lecture 3](https://ocw.mit.edu/courses/15-053-optimization-methods-in-management-science-spring-2013/resources/mit15_053s13_lec3/). Primary background for half-planes, parallel objective lines, bounded regions and existence of an optimal corner. This lesson's numerical model, derivations and graphics are original.
2. SciPy developers. [scipy.optimize.linprog](https://docs.scipy.org/doc/scipy/reference/generated/scipy.optimize.linprog.html). Primary documentation for objective sign, explicit bounds, HiGHS and solver status. SciPy is used in project verification; the downloadable example uses only the standard library.
3. Python Software Foundation. [fractions — Rational numbers](https://docs.python.org/3/library/fractions.html). Exact rational construction and arithmetic.
4. Optimization Learning Lab. [LP model](https://github.com/lotussavy/lotussavy.github.io/blob/main/assets/js/optimization/lp-model.js), [independent geometry checks](https://github.com/lotussavy/lotussavy.github.io/blob/main/scripts/optimization/lp-model.test.cjs), [HiGHS cross-checks](https://github.com/lotussavy/lotussavy.github.io/blob/main/scripts/optimization/opt006_example.test.py), and [review evidence](https://github.com/lotussavy/lotussavy.github.io/blob/main/docs/project-management/OPT_006_REVIEW.md).

References checked December 9, 2026 (America/Chicago). Model version 1.0.0. No empirical calibration, independent human peer review or student-learning study is claimed.
