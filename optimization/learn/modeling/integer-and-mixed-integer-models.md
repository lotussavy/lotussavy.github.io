---
layout: optimization-lesson
title: "Integer and Mixed-Integer Models"
seo_title: "Integer and Mixed-Integer Models: LP Relaxation and Rounding | Optimization Lab"
description: "Compare continuous, mixed-integer and integer linear models, understand LP relaxation bounds and rounding failures, and verify small exact solutions with Python."
permalink: /optimization/learn/modeling/integer-and-mixed-integer-models/
lesson_id: OPT-007
lesson_status: published
level: modeling
level_label: Mathematical Modeling
difficulty: Beginner
estimated_minutes: 24
subtitle: "Keep the objective and resources fixed. Choose which decisions must be whole."
learning_objectives:
  - "Distinguish a linear program, integer linear program and mixed-integer linear program."
  - "Assign integer, continuous and binary decisions from their physical meaning."
  - "Explain why an LP relaxation bounds a maximization model and what its gap measures."
  - "Demonstrate why rounding can violate feasibility or lose optimality."
  - "Verify a small mixed-integer solution and distinguish integer infeasibility from relaxation infeasibility."
prerequisites:
  - title: "OPT-005: Variables and Domains"
    url: /optimization/learn/modeling/variables-and-domains/
  - title: "OPT-006: Linear Programs and Geometry"
    url: /optimization/learn/modeling/linear-programs-and-geometry/
previous_lesson:
  title: "Linear Programs and Geometry"
  url: /optimization/learn/modeling/linear-programs-and-geometry/
next_lesson:
  title: "Model Assumptions and Validation"
  url: /optimization/learn/modeling/model-assumptions-and-validation/
concepts: [integer-program, mixed-integer-linear-program, lp-relaxation, integrality-gap, binary-variable, optimality-certificate]
labs: [integrality-comparison]
reviewed_on: 2026-12-09
last_modified_at: 2026-12-09
math_reviewed: true
accessibility_reviewed: true
code_verified: true
license: "© 2026 Kamal Acharya. All rights reserved."
robots: index,follow
sitemap: true
---

> **Teaching model:** Activities, limits and score coefficients are synthetic. Whole-hour scheduling is a modeling rule, not a property of time itself. This lesson uses a new numerical instance of OPT-006's linear resource structure; it does not change that released lab.

## In one minute

A linear program can choose fractional quantities. An integer linear program requires all its decision variables to be whole numbers. A mixed-integer linear program combines integer decisions with continuous ones. The objective and resource rules can remain linear in all three cases.

The distinction matters when a decision represents an indivisible action or a whole scheduling block. Fractional values may fit the arithmetic while failing the real decision rule.

Removing integrality restrictions gives an LP relaxation. For the same maximization objective and remaining constraints, it admits every original feasible decision and possibly more, so its optimum is an upper bound. A fractional LP answer is not automatically usable in the restricted model.

You will compare three domains on identical resources, find a mixed solution with a fractional continuous coordinate, and see why rounding can be infeasible or suboptimal. You will also encounter an LP-feasible model whose integer version has no solution.

**Your goal:** Justify the domains, check every rule, and explain what the relaxation does and does not certify.

## Driving question

Suppose a team schedules two activities during one planning period. Let \\(x\\) and \\(y\\) be their durations in hours, with \\(0\le x,y\le5\\). Activity A earns 4 synthetic points/hour and uses two staff-hours per activity-hour. B earns 3 points/hour and uses one staff-hour. Both use shared time.

The supplied allowances are **5.5 hours of shared time** and **7 staff-hours**. Maximize \\(4x+3y\\).

Compare three scheduling policies:

| Policy | Domain of x | Domain of y |
|---|---|---|
| Continuously adjustable activities | Real hours | Real hours |
| A uses whole one-hour blocks; B is adjustable | Integer hours | Real hours |
| Both use whole one-hour blocks | Integer hours | Integer hours |

An integer duration here counts one-hour blocks numerically. It does not mean all scheduling quantities must be integer. In a different application, \\(x\\) might count vehicles while \\(y\\) measures divisible fuel; their coefficients and units would need to match that meaning.

The continuous answer is \\((1.5,4)\\). If A must use whole-hour blocks, should you round 1.5 to 2, floor it to 1, or solve the restricted model?

## Interactive intuition

1. Keep the default LP. Read its optimal decision and value, then change only **Decision domains** to Mixed. The selected point stays fixed. Which check fails?
2. Select **an optimal decision**. The mixed answer has integer \\(x=1\\) and fractional \\(y=4.5\\). Change to Integer and inspect the integrality check again.
3. Select the integer optimum. Compare all three rows and the **LP bound minus optimum** column.
4. In Integer mode, choose **Round LP decision**. Which resource rules fail? Then choose **Floor LP decision**. It is feasible here, but is it optimal?
5. Choose **Relaxation already integral**. Does the bound still need to be strictly larger than the restricted optimum?
6. Choose **Integer infeasible, LP feasible**. Compare all three model rows. Then compare **All models infeasible**.
7. Choose **Tied mixed intervals** in Mixed mode. Read the intervals: points along each vertical segment are allowed, but points between different integer x values are excluded. Reset when finished.

{% include optimization/labs/integrality.html %}

## What you observed

The same resources and objective produce three different certified answers:

| Model | Unique optimizer (x, y), hours | Optimal value | LP bound minus optimum |
|---|---|---:|---:|
| LP | (1.5, 4) | 18 | 0 |
| Mixed: x integer, y continuous | (1, 4.5) | 17.5 | 0.5 |
| Integer: x and y integer | (2, 3) | 17 | 1 |

The mixed model allows fractional \\(y\\). Rounding every coordinate would impose an additional restriction that the model never requested.

Nearest rounding of the LP point gives \\((2,4)\\): shared time becomes \\(6>5.5\\), and staffing becomes \\(8>7\\). Both resources fail even though both numbers are integers. Flooring gives \\((1,4)\\), which is feasible but scores 16. Feasible \\((2,3)\\) scores 17. Feasibility after rounding is not an optimality proof.

The feasible sets satisfy \\(F_{\mathrm{integer}}\subseteq F_{\mathrm{mixed}}\subseteq F_{\mathrm{LP}}\\). Thus, when these optima exist,

\\[
z_{\mathrm{integer}}\le z_{\mathrm{mixed}}\le z_{\mathrm{LP}}.
\\]

Equality is possible. With time allowance 5 instead of 5.5, all three models attain 17 at \\((2,3)\\). These comparisons require the **same objective and remaining constraints**; they do not apply to unrelated models or different score formulas.

## Formal definition

An **integer linear program (ILP)** has a linear objective and linear constraints, with all decision variables restricted to integers. A **mixed-integer linear program (MILP)** permits a combination of integer and continuous variables. “MIP” is often used broadly for mixed-integer optimization; specify linearity when it matters.

A **binary variable** is an integer variable restricted to \\(\lbrace0,1\rbrace\\). It represents one defined yes/no decision. General integer variables are not automatically binary or nonnegative; the stated bounds impose those restrictions.

An **LP relaxation** removes integer and binary requirements while keeping their bounds, objective and all other constraints. Relaxing \\(u\in\lbrace0,1\rbrace\\), for example, gives \\(0\le u\le1\\), not an unbounded real variable.

Here the **absolute integrality gap** is \\(z_{\mathrm{LP}}-z_{\mathrm{restricted}}\\) for a maximization instance whose two finite optima are known. The displayed gaps are measured in points. They are not a MIP solver's termination gap between an incumbent and its best bound. Relative gap conventions vary and are not used in this activity.

| Quantity | Meaning | Role |
|---|---|---|
| x, y | Activity-hours, bounded 0–5 | Decisions; the chosen policy determines integrality |
| a, b | Synthetic points/hour, default 4 and 3 | Fixed objective coefficients |
| T | Shared hours, default 5.5 | Fixed resource allowance |
| S | Staff-hours, default 7 | Fixed resource allowance |
| M | Optional minimum total activity-hours | Fixed lower requirement when enabled |

## Mathematical formulation

Keep the following objective and constraints for all three domains:

\\[
\max\ z=4x+3y,\qquad
x+y\le5.5,\qquad 2x+y\le7,\qquad 0\le x,y\le5.
\\]

Then select the domains:

- LP: \\(x,y\in\mathbb{R}\\).
- Mixed: \\(x\in\mathbb{Z},\ y\in\mathbb{R}\\).
- Integer: \\(x,y\in\mathbb{Z}\\).

The optional minimum adds \\(x+y\ge M\\). Controls change \\(T,S,M\\) in half-hour units and \\(a,b\\) in whole points/hour. The continuous decisions still include all real feasible values, including values between the candidate control's quarter-hour samples.

For a separate activation example, let \\(u\\) mean “enable one optional activity” and \\(t\\) its duration:

\\[
u\in\lbrace0,1\rbrace,\qquad 0\le t\le5u.
\\]

If \\(u=0\\), duration must be zero. If \\(u=1\\), duration can be any value from 0 to 5 hours. The coefficient 5 is a justified physical duration bound in this example. This constraint alone permits enabling without running; a positive minimum duration would require an additional rule such as \\(Lu\le t\\). A fixed setup cost \\(Fu\\) could enter a linear objective. The binary indicator and physical amount have different meanings and units.

## Solution approach

For the LP, reuse the bounded geometric method from OPT-006. The default certificate is

\\[
4x+3y=2(x+y)+(2x+y)\le2(5.5)+7=18.
\\]

Feasible \\((1.5,4)\\) attains 18. Equality requires both resource boundaries to be tight, whose unique intersection gives that point.

For the mixed model, enumerate the six possible values \\(x=0,1,\ldots,5\\). For each fixed integer x, the remaining continuous y lies in

\\[
\max(0,M-x)\le y\le\min(5,T-x,S-2x)
\\]

when the minimum is enabled; otherwise its lower endpoint is zero. Discard a slice if its lower endpoint exceeds its upper endpoint.

At the default positive B score, choose the largest feasible y on each slice:

| Integer x | Full feasible y interval | Best y | Best score |
|---:|---|---:|---:|
| 0 | [0, 5] | 5 | 15 |
| 1 | [0, 4.5] | 4.5 | 17.5 |
| 2 | [0, 3] | 3 | 17 |
| 3 | [0, 1] | 1 | 15 |
| 4, 5 | Empty | — | — |

Exhausting these slices certifies the mixed optimum \\((1,4.5)\\). If \\(b=0\\), every y on a best slice ties. Keep the **union** of those vertical intervals; connecting different integer x values would wrongly admit fractional x.

For the integer model, enumerate all 36 pairs in \\(\lbrace0,\ldots,5\rbrace^2\\), check every constraint, and compare feasible scores. This certifies \\((2,3)\\), value 17. All tied points are retained. Unlike LP vertices, two tied integer decisions do not generally make every point between them feasible.

The LP optimum bounds the restricted maximization because it searches a superset. A restricted-feasible decision attaining that LP bound certifies restricted optimality. A gap above zero does not make the restricted model unsolved here: both exact optima are known. Large MILPs use solver methods and bounds rather than this tiny enumeration; algorithm details belong to later lessons.

## Python implementation

The independent reproduction uses exact rational boundary intersections for the LP and mixed slices, and full pair enumeration for the integer model. It does not copy the browser's scaled polygon-clipping implementation.

[Download the complete Python example]({{ '/assets/code/optimization/opt007_example.py' | relative_url }}), save as opt007_example.py and run with **Python 3.10 or newer**. Only the standard library is needed. The displayed code is identical to the download.

```python
"""OPT-007: exact LP, mixed-integer and integer comparison.

Python 3.10+; standard library only. Synthetic activity-hour model.
Returned LP vertices generate their convex hull; mixed slices are a UNION
of vertical intervals at integer x, never a filled polygon between them.
"""
from fractions import Fraction as F
from itertools import combinations

DEFAULTS = dict(time=F(11, 2), staff=F(7), minimum=F(1, 2),
                minimumOn=False, a=4, b=3)
KINDS = ("lp", "mixed", "integer")


def settings(**changes):
    if changes.keys() - DEFAULTS.keys():
        raise ValueError("Unknown model setting.")
    s = dict(DEFAULTS, **changes)
    for key, upper in (("time", 10), ("staff", 15), ("minimum", 10),
                       ("a", 6), ("b", 6)):
        if type(s[key]) not in (int, str, F):
            raise ValueError("Use integers, fraction strings or Fraction.")
        s[key] = F(s[key])
        scale = 1 if key in ("a", "b") else 2
        if not 0 <= s[key] <= upper or (s[key] * scale).denominator != 1:
            raise ValueError("Setting outside its teaching range or step.")
    if type(s["minimumOn"]) is not bool:
        raise ValueError("minimumOn must be boolean.")
    return s


def solve(kind, **changes):
    if kind not in KINDS:
        raise ValueError("Choose lp, mixed or integer.")
    s = settings(**changes)
    rows = [(-1, 0, 0), (0, -1, 0), (1, 0, 5), (0, 1, 5),
            (1, 1, s["time"]), (2, 1, s["staff"])]
    if s["minimumOn"]:
        rows.append((-1, -1, -s["minimum"]))

    def feasible(p):
        return all(a * p[0] + b * p[1] <= c for a, b, c in rows)

    candidates = set()
    if kind == "lp":
        for (a, b, c), (d, e, f) in combinations(rows, 2):
            det = a * e - b * d
            if det:
                candidates.add((F(c * e - b * f, det),
                                F(a * f - c * d, det)))
    elif kind == "integer":
        candidates = {(F(x), F(y)) for x in range(6) for y in range(6)}
    else:
        # Intersect each integer-x line with every nonvertical boundary.
        candidates = {(F(x), F(c - a * x, b)) for x in range(6)
                      for a, b, c in rows if b}
    candidates = tuple(sorted(p for p in candidates if feasible(p)))
    if not candidates:
        return dict(value=None, optimal=())
    values = {p: s["a"] * p[0] + s["b"] * p[1] for p in candidates}
    best = max(values.values())
    return dict(value=best, optimal=tuple(p for p in candidates if values[p] == best))


if __name__ == "__main__":
    expected = {"lp": (F(18), ((F(3, 2), F(4)),)),
                "mixed": (F(35, 2), ((F(1), F(9, 2)),)),
                "integer": (F(17), ((F(2), F(3)),))}
    for kind in KINDS:
        result = solve(kind)
        assert (result["value"], result["optimal"]) == expected[kind]
        print(f"{kind}: optimum {result['value']}; points {result['optimal']}")
    # Same objective and constraints: LP is an upper bound for maximization.
    assert solve("lp")["value"] >= solve("mixed")["value"] >= solve("integer")["value"]
    # A feasible relaxation does not imply a feasible integer model.
    thin = dict(time="1/2", minimum="1/2", minimumOn=True)
    assert solve("lp", **thin)["value"] == 2
    assert solve("mixed", **thin)["value"] == F(3, 2)
    assert solve("integer", **thin)["value"] is None
    print("PASS: three distinct optima, relaxation bound and integer infeasibility.")
```

The default values are LP 18, mixed \\(35/2=17.5\\), and integer 17. For an LP result, tied optimal vertices describe their full convex hull. For a mixed result, tied endpoints at the **same integer x** describe that vertical interval; do not join endpoints across different x values. Integer results list every tied point.

The separate project tests compare all three domain choices against SciPy's HiGHS interface using integrality vectors \\((0,0)\\), \\((1,0)\\), and \\((1,1)\\). They negate objective coefficients for minimization, state the bounds explicitly and check status before reading objective values. SciPy is a verification dependency; it is not required by this download.

## Failure modes and assumptions

- **Choosing domains by convenience.** A quantity is integer because its interpretation requires indivisibility or fixed blocks, not because an interface slider has steps.
- **Making every variable integer.** In a MILP some quantities remain divisible. The default mixed optimum has \\(y=4.5\\).
- **Rounding and declaring victory.** Nearest rounding violates both default resources; flooring is feasible but loses a point against the integer optimum.
- **Reading the relaxation as an implementable decision.** A fractional answer can bound a restricted model without satisfying its domains.
- **Inferring integer feasibility from LP feasibility.** With \\(x+y=0.5\\), the LP is feasible, but two integer coordinates cannot have sum 0.5. In the lab, time and minimum together impose this equality. The mixed model remains feasible at \\((0,0.5)\\).
- **Reversing the infeasibility implication.** An infeasible LP relaxation implies the restricted models are infeasible, since their feasible sets are contained in it. The converse need not hold.
- **Confusing gap meanings.** The activity's difference of known optimal values is not a solver stopping tolerance. If the restricted model is infeasible, the displayed finite optimal-value difference is undefined.
- **Treating a binary link as a complete operating policy.** An activation upper bound does not by itself enforce minimum operation, sequencing, staffing or a setup cost.
- **Overgeneralizing the toy method.** Six mixed slices and 36 integer pairs are intentionally small. No empirical calibration, general solver performance or real scheduling recommendation is claimed.

## Knowledge check

Try each question before opening its answer.

<details markdown="1"><summary><strong>1. If vehicle count is whole but fuel quantity is divisible, must both decisions be integer?</strong></summary>

No. Use an integer count and a continuous fuel amount if those meanings fit the operation. With a linear objective and linear constraints this is a MILP. Bounds and all resource relationships still need to be stated.

</details>

<details markdown="1"><summary><strong>2. Why does the default LP value 18 bound the mixed value 17.5 and integer value 17?</strong></summary>

Every restricted-feasible decision is LP-feasible, with the same objective value and other constraints. Maximizing over the larger LP set cannot give a smaller optimum. Equality can occur, as in the integral-relaxation preset.

</details>

<details markdown="1"><summary><strong>3. What fails when the default LP decision (1.5,4) is rounded or floored?</strong></summary>

Nearest rounding gives (2,4), which uses 6 shared hours and 8 staff-hours, exceeding 5.5 and 7. Flooring gives feasible (1,4), score16, but integer (2,3) scores17. The restricted problem must still be solved or certified.

</details>

<details markdown="1"><summary><strong>4. Does a feasible LP relaxation prove that the integer model is feasible?</strong></summary>

No. If time and minimum force x+y=0.5, real coordinates can satisfy it, but two integers cannot. An infeasible relaxation does prove restricted infeasibility because the restricted feasible set is a subset.

</details>

<details markdown="1"><summary><strong>5. Does t≤5u with binary u require positive duration whenever u=1?</strong></summary>

No. With nonnegative t, u=0 forces t=0, while u=1 permits every duration from0 through5, including0. A positive minimum operating duration L requires another rule such as Lu≤t. The bound5 should represent a justified maximum, not an arbitrary huge constant.

</details>

## Recap and next step

Domains encode which decisions may be chosen. LP, MILP and ILP can share the same linear objective and constraints while having different feasible sets, optima or feasibility status. For fixed maximization data, LP relaxation supplies an upper bound. Rounding supplies neither a general feasibility guarantee nor an optimality certificate. Verify the restricted decision and preserve its actual ties and continuous intervals.

Return to the [standalone Integrality Comparison]({{ '/optimization/labs/integrality/' | relative_url }}) or revisit [OPT-006's LP geometry]({{ '/optimization/learn/modeling/linear-programs-and-geometry/' | relative_url }}). Continue to [OPT-008: Model Assumptions and Validation]({{ '/optimization/learn/modeling/model-assumptions-and-validation/' | relative_url }}) to audit requirements, units, assumptions and evidence.

### References and reproducibility

1. Google OR-Tools. [Solving a MIP Problem](https://developers.google.com/optimization/mip/mip_example). Primary example of a linear model whose decisions must be integers. This lesson uses its own coefficients, domains and exact certificates.
2. SciPy developers. [scipy.optimize.milp](https://docs.scipy.org/doc/scipy/reference/generated/scipy.optimize.milp.html). Primary documentation for continuous/integer flags, bounds, linear constraints, objective sign, status and solver gap fields.
3. Optimization Learning Lab. [Pure comparison model](https://github.com/lotussavy/lotussavy.github.io/blob/main/assets/js/optimization/integrality-model.js), [independent model tests](https://github.com/lotussavy/lotussavy.github.io/blob/main/scripts/optimization/integrality-model.test.cjs), [HiGHS cross-checks](https://github.com/lotussavy/lotussavy.github.io/blob/main/scripts/optimization/opt007_example.test.py), and [review evidence](https://github.com/lotussavy/lotussavy.github.io/blob/main/docs/project-management/OPT_007_REVIEW.md).

References checked December 9, 2026 (America/Chicago). Model version1.0.0. Examples and graphics are original synthetic teaching material; no independent external peer review or learner-outcome study is claimed.
