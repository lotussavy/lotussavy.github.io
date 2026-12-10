---
layout: optimization-lesson
title: "Linear Programming Explorer"
seo_title: "Interactive Linear Programming Geometry Explorer | Optimization Lab"
description: "Change linear objective coefficients, compare every feasible vertex, inspect tight constraints and explore unique, edge and constant-objective optima."
permalink: /optimization/labs/linear-programming/
lesson_id: OPT-006-ACTIVITY
lesson_status: published
level: modeling
level_label: Mathematical Modeling
difficulty: Beginner
estimated_minutes: 10
subtitle: "One region, different rankings, sometimes many best decisions."
learning_objectives:
  - "Connect objective level lines to a bounded continuous LP."
  - "Read the full optimal set and check constraints at a selected point."
prerequisites:
  - title: "OPT-003: Feasibility and Trade-offs"
    url: /optimization/learn/foundations/feasibility-and-trade-offs/
concepts: [linear-program, extreme-point, level-set, tight-constraint, optimal-face]
labs: [lp-region-explorer]
reviewed_on: 2026-12-09
last_modified_at: 2026-12-09
math_reviewed: true
accessibility_reviewed: false
code_verified: false
robots: index,follow
sitemap: true
---

## Predict the point of contact

Keep the resources fixed and change the objective coefficients. The feasible region stays the same while its best decision can change. Compare the default unique optimum, an entire optimal edge, and a zero objective. All scores and resources are synthetic teaching values.

{% include optimization/labs/lp.html %}

## Interpret the answer

With the default objective 3x+2y, every feasible score is at most (x+y)+(2x+y)≤8+10=18. Feasible (2,6) attains this bound and is the unique optimizer. The selected point (3,4) has tight staffing but scores only 17.

For objective 2x+y, every point on the segment (2,6)–(5,0) attains 10. The table lists its endpoints; the optimal-set text preserves the infinitely many tied points between them. With both coefficients zero, every feasible point is optimal.

The optional minimum can make the set empty or reduce it to a line. A singleton can also be feasible. The fixed 0–10 bounds prevent an unbounded objective in every supported scenario. The vertex calculation does not depend on candidate slider samples.

## Continue learning

Read [OPT-006: Linear Programs and Geometry]({{ '/optimization/learn/modeling/linear-programs-and-geometry/' | relative_url }}) for definitions, certificates, failure modes, five knowledge checks and the [exact Python reproduction]({{ '/assets/code/optimization/opt006_example.py' | relative_url }}).
