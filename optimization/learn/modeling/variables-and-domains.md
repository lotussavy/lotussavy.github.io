---
layout: optimization-lesson
title: "Variables and Domains"
seo_title: "Variables and Domains: Continuous, Integer and Binary | Optimization Lab"
description: "Choose continuous, integer and binary decision domains; compare feasibility, tied optima and exact solutions with an interactive runtime model and independent Python."
permalink: /optimization/learn/modeling/variables-and-domains/
lesson_id: OPT-005
lesson_status: published
level: modeling
level_label: Mathematical Modeling
difficulty: Beginner
estimated_minutes: 20
subtitle: "Before choosing a value, decide which values the model may use."
learning_objectives:
  - "Distinguish continuous, integer and binary decision variables."
  - "Check domain membership together with resource constraints."
  - "Explain how changing a domain can change the feasible set and optimum."
  - "Preserve tied optimizers and explain why rounding can fail."
  - "State what a binary choice represents and distinguish slider steps from the model domain."
prerequisites:
  - title: "OPT-002: Decisions, Objectives, and Constraints"
    url: /optimization/learn/foundations/decisions-objectives-constraints/
  - title: "OPT-004: What Does ‘Optimal’ Mean?"
    url: /optimization/learn/foundations/what-does-optimal-mean/
previous_lesson:
  title: "What Does ‘Optimal’ Mean?"
  url: /optimization/learn/foundations/what-does-optimal-mean/
next_lesson:
  title: "Linear Programs and Geometry"
  url: /optimization/learn/modeling/linear-programs-and-geometry/
concepts: [decision-variable, decision-domain, continuous-variable, integer-variable, binary-variable, feasible-set, optimizer]
labs: [domain-explorer]
reviewed_on: 2026-12-09
last_modified_at: 2026-12-09
math_reviewed: true
accessibility_reviewed: true
code_verified: true
license: "© 2026 Kamal Acharya. All rights reserved."
robots: index,follow
sitemap: true
---

> **Teaching model:** Machine runtimes, score coefficients and limits are synthetic. The example isolates the effect of an allowed-value rule. It is not an empirical production model. The same quadratic score is used for all three domains; this is not a linear-programming model.

## In one minute

A decision variable represents something the model chooses. Its **domain** specifies which values it may take. That choice matters before an algorithm starts searching.

If an amount can be divided, a continuous variable may be suitable. If you are counting whole vehicles, an integer variable captures that requirement. If you are deciding whether to take one specific action, a binary variable uses 0 for “no” and 1 for “yes.” Bounds and other constraints still apply to each type.

A number can satisfy a spending or time limit while violating its domain. For example, 2.5 vehicles may fit a calculation but cannot represent a fleet of whole vehicles. Likewise, a binary value of 1 can be disallowed by another constraint.

In this lesson, you will keep an objective fixed and change the allowed values. You will see different optimal decisions, an integer tie, and a rounded answer that breaks a rule.

**Your goal:** Choose a domain that matches the decision's meaning, then check every remaining constraint.

## Driving question

How long should a small machine run during one model period?

Let \\(x\\) be its numerical runtime in **hours**. Compare three scheduling rules:

| Rule | Allowed runtime before applying the time limit |
|---|---|
| Continuously adjustable operation | Any real duration from 0 through 6 hours |
| Whole-hour scheduling blocks | 0, 1, 2, 3, 4, 5 or 6 hours |
| One optional one-hour run | Skip it (0 hours) or perform it (1 hour) |

The third rule defines a different scheduling restriction. It does not turn “on” into permission to run for any duration.

The supplied time allowance is \\(U\\) hours. All three schedules must satisfy \\(x\le U\\). Their illustrative net score is \\(S(x)=10x-2x^2\\) points. More runtime initially helps, but the quadratic penalty eventually outweighs the gain.

At \\(U=4\\), should the best runtime be the same under every rule? Predict an answer before comparing the rows.

## Interactive intuition

1. Keep **Continuous**, \\(U=4\\) and candidate \\(x=2.5\\). Read the domain and time checks separately.
2. Change only **Decision domain** to **Integer**. The candidate remains 2.5. Which check now fails? Select **an optimal x** and find both tied optimal values in the table.
3. Change to **Binary**. Predict the only two possible numerical values, then select an optimal x.
4. Keep Binary and lower the time allowance to **0.5**. Why can the value 1 belong to the binary domain but still be infeasible?
5. Reset. Set \\(U=2.5\\), then compare Continuous and Integer. Would rounding the continuous optimum upward preserve feasibility?
6. Set \\(U=0\\). Observe that every domain still has one feasible choice. Reset when finished.

{% include optimization/labs/domains.html %}

## What you observed

At the default time limit, the same formula produces three comparisons:

| Domain | All optimal runtimes (hours) | Optimal score (points) |
|---|---:|---:|
| Continuous | 2.5 | 12.5 |
| Integer | 2 and 3 | 12 |
| Binary | 1 | 8 |

The integer row has **two optimizers**, each attaining the single optimal value 12. The activity button selects the smaller one for convenience; it does not remove the other.

Changing the domain changes which decisions compete. The arithmetic score at 2.5 remains 12.5, but that candidate cannot win an integer or binary problem because it is excluded from those feasible sets.

Here the feasible binary choices are contained in the feasible integer choices, which are contained in the feasible continuous interval. For the **same maximization objective and other constraints**, restricting the choices cannot increase the optimal value. That conclusion follows from set inclusion; it is not a claim about every comparison between unrelated models.

A time allowance of 0.5 leaves the binary model with only 0. A zero allowance leaves every model with only 0. Neither case is an empty feasible set. A negative score would also not, by itself, make an otherwise allowed runtime infeasible.

## Formal definition

A **domain** is the allowed-value set assigned to a variable. Bounds and other constraints intersect that set to produce feasible decisions.

| Type | General meaning | Example when that meaning fits |
|---|---|---|
| Continuous | Real values are permitted within the stated bounds | A divisible fuel quantity or continuously adjustable duration |
| Integer | Integral values; bounds determine whether negative values are allowed | The number of vehicles assigned |
| Binary | Only 0 and 1 are permitted | Whether one specific facility opens or one specified action is taken |

Integers are not automatically nonnegative: \\(-2\\) is an integer. Nonnegativity is an additional bound when the decision needs it. Likewise, “continuous” does not mean unbounded, positive, or evenly spaced.

Binary is a special integer domain: \\(\lbrace0,1\rbrace\subset\mathbb{Z}\\). It may still be restricted by other constraints. At \\(U=0.5\\), value \\(x=1\\) passes domain membership but fails the time rule.

The right type depends on the model's meaning. Runtime could be continuous on one machine and limited to fixed blocks on another. A control you can edit on this page is not automatically an optimization variable: \\(U\\) is given while solving each scenario; \\(x\\) is chosen.

**Slider steps describe the interface.** The continuous model includes \\(x=2.6\\) even though the candidate slider moves in quarter-hour increments. Its mathematical domain includes every real value in the stated interval.

## Mathematical formulation

For each domain, solve

\\[
\max S(x)=10x-2x^2
\qquad\text{subject to}\qquad x\le U,\quad x\in D.
\\]

The three choices of \\(D\\) are:

- Continuous: \\(D=[0,6]\\).
- Integer: \\(D=\lbrace0,1,2,3,4,5,6\rbrace\\).
- Binary: \\(D=\lbrace0,1\rbrace\\).

The feasible set is \\(D\cap[0,U]\\). The activity's supplied limits run from 0 to 6 hours in half-hour steps. The numerical coefficients carry units of **10 points per hour** and **2 points per squared hour**, so the resulting objective is measured in points.

At \\(U=4\\), the integer feasible set is \\(\lbrace0,1,2,3,4\rbrace\\). At \\(U=2.5\\), it is \\(\lbrace0,1,2\rbrace\\): a fractional upper bound does not make fractional integer decisions legal.

When a binary indicator controls a **four-hour** block, a clearer formulation is \\(y\in\lbrace0,1\rbrace\\), \\(t=4y\\), with \\(t\\) measured in hours. The time rule becomes \\(4y\le U\\). Changing the physical interpretation requires changing that relationship; merely relabeling the binary control would be misleading.

## Solution approach

The method depends on the domain. We do not search a sampled graph and call its highest dot a continuous proof.

For the real interval, complete the square:

\\[
S(x)=\frac{25}{2}-2\left(x-\frac{5}{2}\right)^2.
\\]

Every score is at most \\(25/2=12.5\\). If \\(U\ge2.5\\), the feasible point \\(x=2.5\\) attains that bound. If \\(0\le U<2.5\\), the point in \\([0,U]\\) closest to 2.5 is \\(U\\), so that endpoint is optimal. Thus the unique continuous optimizer is \\(\min(U,2.5)\\).

For the integer model, enumerate all feasible whole-hour values. At \\(U=4\\), their scores are:

| x (hours) | 0 | 1 | 2 | 3 | 4 |
|---|---:|---:|---:|---:|---:|
| S(x) (points) | 0 | 8 | 12 | 12 | 8 |

Both 2 and 3 attain 12. For the binary model, enumeration considers only feasible members of \\(\lbrace0,1\rbrace\\). These procedures certify the stated small examples; they are not claims about the cost of solving general integer models.

**Rounding is not a solution method in general.** At \\(U=2.5\\), rounding the continuous optimizer 2.5 upward to 3 violates the time limit. The integer optimizer is 2. Even rounding that happens to preserve feasibility does not establish optimality for an arbitrary model.

## Python implementation

The independent reproduction uses exact rational arithmetic from Python's standard library. Supply a fraction as a string such as "5/2" or as a Fraction; the example rejects floating-point inputs to keep that distinction explicit.

[Download the complete Python example]({{ '/assets/code/optimization/opt005_example.py' | relative_url }}), save it as opt005_example.py and run it with Python 3.10 or newer. The code below is identical to the download.

```python
"""OPT-005: exact rational arithmetic for the synthetic runtime model.

Python 3.10+; standard library only. Use strings or Fraction for fractions.
No grid search is used to certify the continuous optimum.
"""
from fractions import Fraction

DOMAINS = ("continuous", "integer", "binary")


def bounded(value):
    if type(value) not in (int, str, Fraction):
        raise ValueError("Use an integer, a fraction string, or Fraction.")
    try:
        x = Fraction(value)
    except (ValueError, ZeroDivisionError) as error:
        raise ValueError("Supply a finite rational number.") from error
    if not 0 <= x <= 6:
        raise ValueError("The teaching range is 0 through 6.")
    return x


def score(x):
    return 10 * x - 2 * x * x


def allowed(kind, upper, candidate):
    if kind not in DOMAINS:
        raise ValueError("Choose continuous, integer or binary.")
    upper, x = bounded(upper), bounded(candidate)
    in_domain = (kind == "continuous" or
                 (kind == "integer" and x.denominator == 1) or
                 (kind == "binary" and x in (0, 1)))
    return in_domain and x <= upper


def solve(kind, upper="4"):
    if kind not in DOMAINS:
        raise ValueError("Choose continuous, integer or binary.")
    upper = bounded(upper)
    if kind == "continuous":
        best = min(upper, Fraction(5, 2))
        return (best,), score(best)
    candidates = range(2) if kind == "binary" else range(7)
    feasible = tuple(Fraction(x) for x in candidates if x <= upper)
    value = max(score(x) for x in feasible)
    return tuple(x for x in feasible if score(x) == value), value


if __name__ == "__main__":
    expected = {
        "continuous": ((Fraction(5, 2),), Fraction(25, 2)),
        "integer": ((Fraction(2), Fraction(3)), Fraction(12)),
        "binary": ((Fraction(1),), Fraction(8)),
    }
    for kind in DOMAINS:
        points, value = solve(kind)
        assert (points, value) == expected[kind]
        print(f"{kind}: x = {', '.join(map(str, points))}; score = {value}")
    assert not allowed("integer", "4", "5/2")
    assert not allowed("binary", "1/2", "1")
    assert solve("integer", "5/2") == ((Fraction(2),), Fraction(12))
    assert all(solve(kind, "0") == ((Fraction(0),), 0) for kind in DOMAINS)
    print("PASS: domain membership, tied optima, capacity and zero-limit cases.")
```

The default output lists continuous \\(x=5/2\\), score \\(25/2\\); integer \\(x=2,3\\), score 12; and binary \\(x=1\\), score 8. The browser uses a separately tested JavaScript implementation. Its supported slider values are exactly representable in binary arithmetic; displayed numbers are rounded to six decimal places when needed.

## Failure modes and assumptions

- **Checking only the resource rule.** A feasible decision must satisfy domain membership and the time limit together.
- **Treating binary as an arbitrary amount.** This activity's values 0 and 1 mean zero and one hour. A longer optional block needs an explicit duration relationship.
- **Rounding without rechecking.** The rounded value can violate constraints or lose the best feasible answer.
- **Discarding tied optimizers.** At the default limit, both integer runtimes 2 and 3 are optimal.
- **Confusing interface samples with the real domain.** Quarter-hour controls do not discretize the continuous mathematical problem.
- **Assuming type determines linearity.** This objective is quadratic under all three domains. Linear-programming geometry is a later lesson.
- **Generalizing the score to operations.** Real scheduling would require evidence for its benefits, costs, timing and resource assumptions. The coefficients here are original teaching values.

## Knowledge check

Try each question before opening its answer.

<details markdown="1"><summary><strong>1. Which domains fit divisible fuel, a vehicle count and a yes/no facility decision?</strong></summary>

Continuous can represent divisible fuel within its bounds; integer represents whole vehicles; binary represents the yes/no indicator. The physical meaning and operating rules must justify each choice. A nonnegative integer count still needs its nonnegative bound.

</details>

<details markdown="1"><summary><strong>2. At U=4, is x=2.5 feasible for the integer model because its score is highest?</strong></summary>

No. It satisfies the time limit but violates the whole-number domain. Its formula value 12.5 is not a feasible integer objective value. The integer optimizers are 2 and 3, each with score 12.

</details>

<details markdown="1"><summary><strong>3. At U=0.5, is binary x=1 feasible? Is the model empty?</strong></summary>

Value 1 belongs to the binary domain but exceeds the time limit. Value 0 satisfies both rules, so the model has one feasible point and optimal score 0.

</details>

<details markdown="1"><summary><strong>4. Why can rounding the continuous answer fail when U=2.5?</strong></summary>

The continuous optimizer is 2.5. Rounding upward gives 3, which violates x≤2.5. Enumeration of the integer feasible set {0,1,2} gives the unique optimizer 2 with score 12. Rounding alone supplies no general feasibility or optimality certificate.

</details>

<details markdown="1"><summary><strong>5. How should a binary choice represent skipping or running one four-hour block?</strong></summary>

Let y be 0 or 1 and define physical runtime t=4y hours. Then impose 4y≤U. If U=3 hours, y=1 is infeasible, leaving only the skipped block. In the explorer itself the optional block lasts one hour, so its numerical runtime values are 0 and 1.

</details>

## Recap and next step

A variable's domain specifies which values may be chosen. Continuous, integer and binary decisions express different modeling assumptions. Feasibility requires the domain and every other rule; the objective ranks only feasible choices. Restricting a fixed maximization model can reduce its best value, and rounding a continuous optimizer does not solve the restricted model.

Explore the [standalone Domain Explorer]({{ '/optimization/labs/domains/' | relative_url }}), then continue to [OPT-006: Linear Programs and Geometry]({{ '/optimization/learn/modeling/linear-programs-and-geometry/' | relative_url }}). It adds a linear objective to a two-variable feasible region and explains vertices, tight constraints and optimal edges.

### References and reproducibility

1. Gurobi Optimization. [Variables: continuous, general integer and binary variables](https://docs.gurobi.com/projects/optimizer/en/current/concepts/modeling/variables.html). Primary reference for variable types, bounds and numerical tolerances.
2. Google OR-Tools. [Solving a MIP Problem](https://developers.google.com/optimization/mip/mip_example). Companion example showing how an integer requirement changes a linear model; this lesson's original quadratic example uses its own analytic/enumeration methods.
3. Python Software Foundation. [fractions — Rational numbers](https://docs.python.org/3/library/fractions.html). Exact rational arithmetic and string construction.
4. Optimization Learning Lab. [Domain model and certificates](https://github.com/lotussavy/lotussavy.github.io/blob/main/assets/js/optimization/domains-model.js), [independent model tests](https://github.com/lotussavy/lotussavy.github.io/blob/main/scripts/optimization/domains-model.test.cjs), and [review evidence](https://github.com/lotussavy/lotussavy.github.io/blob/main/docs/project-management/OPT_005_REVIEW.md).

References checked December 9, 2026 (America/Chicago). Model version 1.0.0; synthetic score and scheduling assumptions are original. The mathematics certifies the specified model, not measured machine performance.
