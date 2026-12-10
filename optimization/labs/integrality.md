---
layout: optimization-lesson
title: "Integrality Comparison"
seo_title: "LP Relaxation vs Mixed-Integer and Integer Solutions | Optimization Lab"
description: "Compare LP, mixed-integer and integer feasible sets and exact optima; test rounding and distinguish a feasible relaxation from integer feasibility."
permalink: /optimization/labs/integrality/
lesson_id: OPT-007-ACTIVITY
lesson_status: published
level: modeling
level_label: Mathematical Modeling
difficulty: Beginner
estimated_minutes: 10
subtitle: "Same resources and objective. Different allowed decisions."
learning_objectives:
  - "Compare LP, mixed-integer and integer decisions on fixed data."
  - "Check relaxation bounds, rounding and integer feasibility."
prerequisites:
  - title: "OPT-006: Linear Programs and Geometry"
    url: /optimization/learn/modeling/linear-programs-and-geometry/
concepts: [integer-program, mixed-integer-linear-program, lp-relaxation, integrality-gap]
labs: [integrality-comparison]
reviewed_on: 2026-12-09
last_modified_at: 2026-12-09
math_reviewed: true
accessibility_reviewed: false
code_verified: false
robots: index,follow
sitemap: true
---

## Predict the restricted answer

Keep the objective and resource limits fixed while changing the variable domains. The mixed model requires only Activity A to use whole one-hour blocks; Activity B stays continuously adjustable. The integer model requires both to use whole-hour blocks. All coefficients and scores are synthetic teaching values.

{% include optimization/labs/integrality.html %}

## Explain the comparison

The default LP reaches18 points at (1.5,4). The mixed model reaches17.5 at (1,4.5); the integer model reaches17 at (2,3). The LP feasible region contains both restricted sets, so its maximum bounds theirs from above.

Rounding the LP point to (2,4) violates both resources. Flooring to (1,4) is feasible but scores16, below the integer optimum17. Neither operation is a general solution method.

The thin-set preset forces x+y=0.5. Its LP and mixed models are feasible, but two integer coordinates cannot satisfy that equality. The LP relaxation alone therefore cannot establish integer feasibility.

Mixed feasible sets are unions of vertical intervals at integer x values. Their interiors along y are permitted; points between the different x values are excluded. Tied integer optima remain separate points.

## Continue learning

Read [OPT-007: Integer and Mixed-Integer Models]({{ '/optimization/learn/modeling/integer-and-mixed-integer-models/' | relative_url }}) for definitions, relaxation bounds, binary activation, exact certificates, five knowledge checks and the [independent Python reproduction]({{ '/assets/code/optimization/opt007_example.py' | relative_url }}).
