---
layout: optimization-lesson
title: "Domain Explorer"
seo_title: "Continuous, Integer and Binary Domain Explorer | Optimization Lab"
description: "Compare three decision domains under one time limit and synthetic score, with exact optima, ties, independent rule checks and accessible number lines."
permalink: /optimization/labs/domains/
lesson_id: OPT-005-ACTIVITY
lesson_status: published
level: modeling
level_label: Mathematical Modeling
difficulty: Beginner
estimated_minutes: 8
subtitle: "Keep the objective fixed. Change the allowed values."
learning_objectives:
  - "Compare continuous, integer and binary feasible sets."
  - "Check domain membership separately from a resource rule."
prerequisites:
  - title: "OPT-004: What Does ‘Optimal’ Mean?"
    url: /optimization/learn/foundations/what-does-optimal-mean/
concepts: [decision-domain, continuous-variable, integer-variable, binary-variable, optimizer]
labs: [domain-explorer]
reviewed_on: 2026-12-09
last_modified_at: 2026-12-09
math_reviewed: true
accessibility_reviewed: false
code_verified: true
robots: index,follow
sitemap: true
---

## Same score, different allowed values

Predict which runtimes a continuous, integer or binary decision allows. Change the domain while keeping the time limit fixed, inspect both rule checks, and compare the certified answers. Every coefficient and score is a synthetic teaching assumption.

{% include optimization/labs/domains.html %}

## Interpret the comparison

The continuous interval permits every real runtime between zero and the time limit. Integer admits only whole-hour values. Binary admits only zero or one hour in this particular example; it does not mean zero or an arbitrary duration.

At U=4, the continuous optimum is 2.5 hours with score 12.5. Both integer runtimes 2 and 3 attain 12; the binary optimizer is 1, with score 8. At U=0.5, binary value 1 passes its domain rule but fails the time rule, so only 0 is feasible.

The table enumerates every discrete feasible choice and preserves ties. The continuous answer comes from a completing-the-square bound, not slider samples. This is a nonlinear one-variable model, separate from the later linear-programming lab.

## Continue learning

Read [OPT-005: Variables and Domains]({{ '/optimization/learn/modeling/variables-and-domains/' | relative_url }}) for definitions, proofs, rounding and binary-duration examples, five knowledge checks and the [independent Python reproduction]({{ '/assets/code/optimization/opt005_example.py' | relative_url }}).
