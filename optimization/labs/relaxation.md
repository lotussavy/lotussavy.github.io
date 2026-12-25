---
layout: optimization-lesson
title: "LP Relaxation Explorer"
seo_title: "LP Relaxation Explorer: Compare Valid Objective Bounds | Optimization Lab"
description: "Explore LP and integer feasible sets, switch objective sense, check a candidate and compare raw and integer-tightened bounds with exact reference optima."
permalink: /optimization/labs/relaxation/
lesson_id: OPT-010-ACTIVITY
lesson_status: published
level: algorithms
level_label: Optimization Algorithms
difficulty: Intermediate
estimated_minutes: 15
subtitle: "Build a valid interval for an unknown integer optimum."
learning_objectives:
  - "Identify which model supplies the upper and lower bounds for either objective sense."
  - "Distinguish the raw, tightened and integrality gaps."
  - "Detect infeasibility and missing candidate bounds."
prerequisites:
  - title: "OPT-007: Integer and Mixed-Integer Models"
    url: /optimization/learn/modeling/integer-and-mixed-integer-models/
concepts: [lp-relaxation, upper-bound, lower-bound, integrality-gap, relative-optimality-gap, integer-objective-bound]
labs: [relaxation-explorer]
reviewed_on: 2026-12-25
last_modified_at: 2026-12-25
math_reviewed: true
accessibility_reviewed: false
code_verified: true
robots: index,follow
sitemap: true
---

## Experiment with bounds

The synthetic model has two whole-block decisions x and y, score 3x+2y, two resource limits B and minimum delivery D. Relaxing only integrality includes all allowed integer points and additional fractional points. The feasible region does not change when switching objective sense.

{% include optimization/labs/relaxation.html %}

## Explain your result

At B=7, D=3.5, the maximum LP value is 35/3 and the integer maximum is 11. The feasible candidate (2,2) earns 10; the interval [10, 35/3] tightens to [10, 11] because all integer scores are whole numbers. Select the optimal integer candidate to certify 11. At minimum, the LP value 7 is a lower bound and selected cost 10 is an upper bound; the exact integer minimum is 9, but the raw LP bound alone cannot certify it.

Choose the LP-only scenario: delivery of 4.5 blocks is possible fractionally but not with whole blocks. The exact enumeration proves integer infeasibility. In the both-infeasible scenario even the relaxation is empty. For B=D=0, zero is optimal and the absolute gap is zero; dividing by the candidate score is undefined.

## Continue learning

Read [OPT-010: LP Relaxations and Bounds]({{ '/optimization/learn/algorithms/lp-relaxations-and-bounds/' | relative_url }}) for derivations, mathematical assumptions, proofs and knowledge checks. [Download the Python example]({{ '/assets/code/optimization/opt010_example.py' | relative_url }}).
