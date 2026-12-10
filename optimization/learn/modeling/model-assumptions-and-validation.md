---
layout: optimization-lesson
title: "Model Assumptions and Validation"
seo_title: "Model Assumptions and Validation: Audit Rules, Units and Results | Optimization Lab"
description: "Diagnose missing constraints, inconsistent units and conflicting requirements; distinguish code verification, policy checks, sensitivity analysis and real-world model validation."
permalink: /optimization/learn/modeling/model-assumptions-and-validation/
lesson_id: OPT-008
lesson_status: published
level: modeling
level_label: Mathematical Modeling
difficulty: Beginner
estimated_minutes: 24
subtitle: "Check what the model assumes before trusting what it optimizes."
learning_objectives:
  - "Distinguish implementation verification, declared-policy auditing and empirical validation."
  - "Trace a decision policy into domains, units, constraints and an objective."
  - "Detect missing rules, inconsistent units and conflicting requirements."
  - "Audit every reported optimizer and preserve ties and infeasibility correctly."
  - "Interpret sensitivity experiments without claiming real-world validation."
prerequisites:
  - title: "OPT-006: Linear Programs and Geometry"
    url: /optimization/learn/modeling/linear-programs-and-geometry/
  - title: "OPT-007: Integer and Mixed-Integer Models"
    url: /optimization/learn/modeling/integer-and-mixed-integer-models/
previous_lesson:
  title: "Integer and Mixed-Integer Models"
  url: /optimization/learn/modeling/integer-and-mixed-integer-models/
next_lesson:
  title: "Enumeration, Search, and Complexity"
  url: /optimization/learn/algorithms/enumeration-search-and-complexity/
concepts: [model-assumption, model-verification, model-validation, dimensional-consistency, sensitivity-analysis, infeasibility]
labs: [model-audit]
reviewed_on: 2026-12-09
last_modified_at: 2026-12-09
math_reviewed: true
accessibility_reviewed: true
code_verified: true
license: "© 2026 Kamal Acharya. All rights reserved."
robots: index,follow
sitemap: true
---

> **Teaching scope:** Every kit, price, cost, time and demand value below is synthetic. The independent audit checks an explicitly declared teaching policy. No observed business data or empirical validation results are supplied.

## In one minute

An optimizer answers the mathematical question you give it. Its calculations can be correct while an important operating rule is missing.

A useful review separates three questions. Does the implementation solve the written formulation correctly? Does that formulation, and the decision it produces, respect the declared requirements? Does evidence support using the model for its intended real situation?

These questions need different checks. Independent calculations and regression tests support verification. Rule tracing, units and candidate audits expose formulation errors. Validation needs a justified connection to the real system, an intended use, evidence and acceptance criteria.

This lesson lets you omit rules, mix units, create a contradiction and examine tied or loss-making optima. You will also change hypothetical inputs and explain why a sensitivity result is not an observed validation result.

**Your goal:** Explain exactly what a successful check establishes and what evidence remains missing.

## Driving question

A small team plans how many kits to **complete and sell during one period**. Let \\(n\\) be that whole-number count. Each kit takes **30 minutes**, sells for **12 dollars**, and incurs **7 dollars** of variable cost.

The declared policy supplies:

| Requirement | Default value | Mathematical meaning |
|---|---:|---|
| Available production time T | 3 hours | Work must fit the available time |
| Maximum demand D | 4 kits | Every completed kit is sold; there is no inventory |
| Required minimum R | 2 kits | The period must serve at least this many kits |
| Decision domain | Integers 0–12 | Kits are indivisible; the teaching range is bounded |

The synthetic variable profit is \\((12-7)n=5n\\) dollars. The complete model chooses \\(n=4\\), reporting profit 20.

If someone removes the demand constraint, the optimizer chooses \\(n=6\\) and reports 30. Has the team found a better decision, or has the question changed?

## Interactive intuition

1. Start with **Complete formulation**. Read both feasible sets and the independent checks at \\(n=4\\).
2. Choose **Demand rule omitted**, then select the encoded optimum. The solver arithmetic succeeds at \\(n=6\\). Which declared rule fails?
3. Choose **Same optimum, missing minimum**. Both models still choose 4. Inspect all feasible counts: why does one matching answer fail to prove formulation equivalence?
4. Choose **Minimum omitted, negative margin**. Compare the encoded decision 0 with the declared minimum 2. A negative objective can still be the optimal value of a feasible required-service model.
5. Compare **Equivalent minute units** with **Inconsistent time units**. The first preserves the answer; the second is rejected before solving.
6. Choose **Conflicting requirements**. Read the contradiction rather than deleting a rule to obtain a result.
7. Choose **Zero margin and ties**. Inspect every optimizer and its audit. Reset, then compare the sensitivity rows.

{% include optimization/labs/validation.html %}

## What you observed

At the default inputs the domain and time permit \\(n=0,\ldots,6\\). Adding demand and minimum leaves \\(\lbrace2,3,4\rbrace\\), so the positive-margin optimum is 4.

| Change | Encoded result | Declared-policy interpretation |
|---|---|---|
| Complete formulation | n=4, profit 20 | Passes every declared rule |
| Demand omitted | n=6, formula profit 30 | Violates demand 4; the reported profit is not achievable under this policy |
| Minimum omitted, positive margin | n=4, profit 20 | Optimum matches, but extra encoded choices 0 and 1 violate the minimum |
| Minimum omitted, price 5 and cost 7 | n=0, profit0 | Violates minimum 2; the declared optimum is n=2, profit −4 |
| Required minimum 5, demand 4 | Infeasible when both rules are included | No count can meet both requirements |
| 30n minutes compared directly with T hours | Invalid units | An encoded feasible set or optimum is not computed |

A written rule can be **redundant at particular inputs**. If time already limits \\(n\le2\\) while demand permits \\(n\le4\\), omitting demand does not enlarge the current feasible set. The lab reports that implication separately from explicit rule coverage. A future change in time or demand can make the rule relevant again.

With zero margin, all feasible counts tie. If a minimum is omitted, some tied encoded optimizers can pass the declared policy while others fail. Audit every reported choice; one acceptable optimizer does not certify all of them.

## Formal definition

A **model assumption** is a stated simplification or condition used to represent a decision setting. Here durations, prices, costs and demand are known constants for one period; every kit is identical; production and sales are the same count; and storage, setup effects and uncertainty are excluded.

**Implementation verification** checks whether calculations and code faithfully implement the specified mathematical formulation. **Declared-policy auditing** checks that requirements are represented and that proposed decisions satisfy them.

**Model validation** assesses whether the representation is adequate for its intended use, using domain review, relevant real-system evidence and stated acceptance criteria. Agreement between two implementations of the same assumptions supports verification; both can share an unrealistic assumption.

**Dimensional consistency** requires compatible units in an equality or inequality, and coherent units in sums. **Sensitivity analysis** studies how specified outputs or decisions change when chosen inputs or assumptions change.

| Check | Evidence it can provide | Evidence it does not supply by itself |
|---|---|---|
| Independent arithmetic or solver comparison | Agreement with the specified mathematical problem | Evidence that omitted business requirements are acceptable |
| Policy and unit audit | Consistency with declared rules and measurement conventions | Empirical accuracy of the declared assumptions |
| Hypothetical scenario comparison | Dependence on the changed inputs | A measurement of actual demand or processing time |
| Real-system comparison for a defined use | Evidence toward validation under the tested conditions | A guarantee for every future operating condition |

These distinctions follow the general verification/validation perspective in NASA-STD-7009B. The kit example is our own synthetic learning exercise.

## Mathematical formulation

The complete declared model is

\\[
\max\ \Pi(n)=(P-C)n
\\]

subject to

\\[
0.5n\le T,\qquad n\le D,\qquad n\ge R,\qquad
n\in\lbrace0,1,\ldots,12\rbrace.
\\]

Here \\(P,C\\) are dollars per kit, so \\(\Pi\\) is a dollar amount for the modeled period. The time coefficient is **0.5 hour per kit**. Equivalently,

\\[
30n\le60T
\\]

uses **minutes on both sides**. Comparing \\(30n\\) minutes with the numerical value of \\(T\\) in hours mixes units; it must be corrected before the encoded problem is interpreted.

The formulation switches intentionally omit \\(n\le D\\) or \\(n\ge R\\). The declared-policy audit retains both. Changing the numerical value of \\(D\\), \\(R\\), \\(T\\), \\(P\\) or \\(C\\) instead defines a new hypothetical data scenario, which both models receive.

The declared feasible interval has upper endpoint

\\[
U=\min\left(12,D,\lfloor2T\rfloor\right),
\qquad R\le n\le U,\quad n\in\mathbb Z.
\\]

If \\(R>U\\), the declared model is infeasible. For example, \\(n\ge5\\) and \\(n\le4\\) cannot both hold. A unit error is a different diagnosis: it prevents a meaningful encoded formulation rather than establishing a valid model's infeasibility.

## Solution approach

For the encoded model, check unit compatibility first. If it fails, report **Invalid units** and leave the feasible set undefined. Otherwise enumerate all 13 integer candidates and apply the included rules.

For an independent certificate of the complete policy, derive \\([R,U]\\). If the interval is nonempty:

- \\(P>C\\): the objective increases with n, so choose \\(n=U\\).
- \\(P<C\\): it decreases with n, so choose \\(n=R\\).
- \\(P=C\\): every integer in \\([R,U]\\) ties at zero.

At the defaults, \\(U=\min(12,4,6)=4\\), \\(R=2\\) and \\(P-C=5\\). Every feasible profit is at most \\(5(4)=20\\), attained at 4. If demand is omitted, the encoded upper endpoint becomes 6. Its reported optimum is correct for that altered question, but \\(6>D\\) fails the declared audit.

Check the candidate independently in physical units:

\\[
n\in\lbrace0,\ldots,12\rbrace,\qquad
30n\le60T,\qquad n\le D,\qquad n\ge R.
\\]

This audit does not read the rule-inclusion switches as permission to ignore a requirement. It also compares the entire feasible sets, so identical optimal values cannot hide extra disallowed choices.

An infeasibility diagnosis should state a witness, such as \\(R>D\\) or \\(30R>60T\\). Review the assumptions, data or commitments with the responsible decision maker; silently dropping a requirement solves a different problem.

### What would support validation in practice?

Define the intended decision and acceptable prediction errors before testing. Review the assumptions with people who perform the work. Compare processing-time and sales assumptions with appropriate observed records, including conditions relevant to the proposed use. Keep evidence used to tune a model separate from evidence used to evaluate it where possible, document discrepancies and limits, then monitor performance when conditions change.

No such records are supplied here. Passing this lab's internal checks establishes consistency with a synthetic policy, not empirical adequacy.

## Python implementation

The independent reproduction uses exact fractions and the interval/sign certificate rather than copying the browser's candidate enumeration. The audit checks the declared physical rules regardless of fault switches.

[Download the complete Python example]({{ '/assets/code/optimization/opt008_example.py' | relative_url }}), save it as opt008_example.py and run with **Python 3.10 or newer**. Only the standard library is required. The displayed code is identical to the download.

```python
"""OPT-008: check written rules, units and a declared synthetic kit policy.

Python 3.10+; standard library only. Exact fractions and closed-form bounds.
Matching this policy is an internal check, not empirical model validation.
"""
from fractions import Fraction as F

DEFAULTS = dict(time=F(3), demand=4, minimum=2, price=12, cost=7,
                demandOn=True, minimumOn=True, units="hours")


def settings(**changes):
    if changes.keys() - DEFAULTS.keys():
        raise ValueError("Unknown setting.")
    s = dict(DEFAULTS, **changes)
    for key, upper in (("time", 6), ("demand", 12), ("minimum", 12),
                       ("price", 20), ("cost", 20)):
        if type(s[key]) not in (int, str, F):
            raise ValueError("Use integers, fraction strings or Fraction.")
        s[key] = F(s[key])
        step = 2 if key == "time" else 1
        if not 0 <= s[key] <= upper or (s[key]*step).denominator != 1:
            raise ValueError("Unsupported range or step.")
    if s["units"] not in ("hours", "minutes", "mismatch"):
        raise ValueError("Unknown time representation.")
    if any(type(s[k]) is not bool for k in ("demandOn", "minimumOn")):
        raise ValueError("Rule switches must be booleans.")
    return s


def solve(declared=False, **changes):
    if type(declared) is not bool:
        raise ValueError("declared must be boolean.")
    s = settings(**changes)
    if not declared and s["units"] == "mismatch":
        return dict(status="invalid units", feasible=None, optimal=(), value=None)
    # Normalize time first. Bounds, not sampled scores, certify this interval.
    upper = min(12, int(2*s["time"]),
                int(s["demand"]) if declared or s["demandOn"] else 12)
    lower = int(s["minimum"]) if declared or s["minimumOn"] else 0
    feasible = tuple(range(lower, upper+1))
    if not feasible:
        return dict(status="infeasible", feasible=(), optimal=(), value=None)
    margin = s["price"]-s["cost"]
    optimal = ((upper,) if margin > 0 else (lower,) if margin < 0 else feasible)
    return dict(status="optimal", feasible=feasible, optimal=optimal,
                value=margin*optimal[0])


def audit(n, **changes):
    s = settings(**changes)
    if type(n) not in (int, str, F):
        raise ValueError("Supply a rational candidate.")
    n = F(n)
    checks = dict(domain=n.denominator == 1 and 0 <= n <= 12,
                  time=30*n <= 60*s["time"], demand=n <= s["demand"],
                  minimum=n >= s["minimum"])
    return dict(feasible=all(checks.values()), checks=checks)


if __name__ == "__main__":
    reference = solve(declared=True)
    assert reference["optimal"] == (4,) and reference["value"] == 20
    assert solve(units="minutes") == solve(units="hours")
    broken = solve(demandOn=False)
    assert broken["optimal"] == (6,) and broken["value"] == 30
    assert not audit(6)["feasible"]
    hidden = solve(minimumOn=False)
    assert hidden["optimal"] == reference["optimal"]
    assert hidden["feasible"] != reference["feasible"]
    assert solve(units="mismatch")["status"] == "invalid units"
    assert solve(minimum=5)["status"] == "infeasible"
    assert solve(price=5)["optimal"] == (2,)
    assert solve(price=5, minimumOn=False)["optimal"] == (0,)
    assert solve(price=7)["optimal"] == (2, 3, 4)
    print("Default: sell4 kits, profit20. Missing demand: model chooses6, audit fails.")
    print("PASS: units, hidden omission, conflict, negative margin and complete ties.")
```

The default output confirms 4 kits and profit 20, followed by omission, units, conflict, margin and tie checks. Invalid units return an undefined feasible set; valid infeasibility returns an empty set and no objective value. Those states are not replaced by a zero-profit answer.

Separate project tests compare typed encoded and declared models with an independent SciPy/HiGHS integer solver. A solver verification routine checks the supplied domains, constraints and objective; it cannot discover a requirement that was never supplied. Google OR-Tools documents this mathematical scope for its VerifySolution method.

## Failure modes and assumptions

- **Trusting “optimal” without the formulation.** A solver can correctly optimize a model that omitted demand or required service.
- **Checking only the returned objective.** The hidden-minimum example returns the expected value20 while admitting extra choices 0 and 1.
- **Calling every omitted rule an immediate numerical error.** Some rules are implied at current inputs. Trace the implication and test conditions where it stops holding.
- **Treating incompatible units as ordinary infeasibility.** Normalize both sides first. Do not report a numerical optimum for a rejected expression.
- **Confusing a loss with no solution.** At price 5, cost 7 and minimum 2, feasible n=2 has optimal profit −4. The minimum cannot be silently discarded to obtain zero.
- **Discarding tied decisions.** With zero margin every feasible kit count is optimal; different ties can have different policy-audit outcomes in a broken formulation.
- **Changing several assumptions without recording them.** The sensitivity table states each scenario's actual time and demand, holds other declared inputs fixed, and retains all policy rules.
- **Calling a scenario test validation.** More hypothetical demand increases the computed opportunity, but supplies no evidence that actual demand will rise.
- **Overextending the example.** Setup time, heterogeneous kits, uncertain demand, inventory and fixed costs may matter in a real application. Their relevance and evidence must be assessed for that intended use.

## Knowledge check

Try each question before opening its answer.

<details markdown="1"><summary><strong>1. If two implementations agree on an optimum, is the real-world model validated?</strong></summary>

Their agreement supports verification of the specified problem. They can share the same omitted requirement or unrealistic assumption. Validation requires evidence about suitability for a stated real use, with appropriate criteria and domain review.

</details>

<details markdown="1"><summary><strong>2. Why does omitting demand produce n=6, and why does its reported profit 30 fail the declared policy?</strong></summary>

Time permits six kits and the positive margin favors the largest encoded count. The declared demand is four, so six kits completed and sold in the period is infeasible under that policy. The reported formula value belongs to a different feasible set.

</details>

<details markdown="1"><summary><strong>3. Does getting n=4 and profit 20 prove that the minimum requirement was encoded?</strong></summary>

No. With positive margin, a model missing minimum 2 can still choose4, while also allowing0 and 1. Compare the feasible sets and trace requirements. If a rule is implied at particular inputs, document that fact rather than assuming it will stay redundant after changes.

</details>

<details markdown="1"><summary><strong>4. How do a unit mismatch, contradictory requirements and a negative optimum differ?</strong></summary>

A minute/hour mismatch must be corrected before solving a meaningful encoded formulation. Requirements n≥5 and n≤4 define a valid but infeasible problem. A negative optimum can occur in a feasible model, such as required service with a negative contribution margin.

</details>

<details markdown="1"><summary><strong>5. What does the default sensitivity table establish about more time and more demand?</strong></summary>

Under the stated synthetic assumptions, increasing time from 3 to 4 hours leaves profit 20 because demand 4 already limits sales. Increasing demand to 6 at 3 hours raises the computed optimum to30. These conditional model results do not measure actual demand, processing accuracy or real-world profit.

</details>

## Recap and next step

Verification, policy auditing and validation answer different questions. Check domains, units, requirement coverage, every proposed decision, complete ties and infeasibility witnesses. Use independent calculations and deliberate failure cases to test implementation. Use sensitivity to expose dependence on assumptions, and relevant real-system evidence to assess adequacy for a defined use.

Explore the [standalone Model Audit Lab]({{ '/optimization/labs/model-audit/' | relative_url }}) or revisit [OPT-007's domain and relaxation comparison]({{ '/optimization/learn/modeling/integer-and-mixed-integer-models/' | relative_url }}). This completes the four modeling lessons in Level 2. Continue with [OPT-009: Enumeration, Search, and Complexity]({{ '/optimization/learn/algorithms/enumeration-search-and-complexity/' | relative_url }}) in the Algorithms level.

### References and reproducibility

1. NASA Office of the Chief Engineer. [NASA-STD-7009B: Standard for Models and Simulations](https://standards.nasa.gov/sites/default/files/standards/NASA/B/1/NASA-STD-7009B-Final-3-5-2024.pdf), March 5, 2024. Primary background for intended use, assumptions, verification, validation and credibility evidence. Our numerical model and audit examples are original.
2. Google OR-Tools. [MPSolver Python API: VerifySolution](https://or-tools.github.io/docs/pdoc/ortools/linear_solver/pywraplp.html#Solver.VerifySolution). Primary documentation for checking the supplied mathematical solution: domains, constraints and objective accuracy.
3. Optimization Learning Lab. [Pure audit model](https://github.com/lotussavy/lotussavy.github.io/blob/main/assets/js/optimization/validation-model.js), [independent model tests](https://github.com/lotussavy/lotussavy.github.io/blob/main/scripts/optimization/validation-model.test.cjs), [HiGHS cross-checks](https://github.com/lotussavy/lotussavy.github.io/blob/main/scripts/optimization/opt008_example.test.py), and [review evidence](https://github.com/lotussavy/lotussavy.github.io/blob/main/docs/project-management/OPT_008_REVIEW.md).

References checked December 9, 2026 (America/Chicago). Model version 1.0.0. No empirical calibration, external human peer review or measured learning outcomes are claimed.
