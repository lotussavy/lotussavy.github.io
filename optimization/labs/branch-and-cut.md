---
layout: optimization-lesson
title: "Branch-and-Cut Explorer"
seo_title: "Branch-and-Cut Explorer: Interactive Valid Cuts and Search | Optimization Lab"
description: "Visualize before and after LP relaxations, verify preservation of integer points, and compare exact branch-and-cut search with branch-and-bound."
permalink: /optimization/labs/branch-and-cut/
lesson_id: OPT-012-ACTIVITY
lesson_status: published
level: algorithms
level_label: Optimization Algorithms
difficulty: Intermediate
estimated_minutes: 20
subtitle: "See what a valid cut removes — and what it must preserve."
learning_objectives:
  - "Identify a violated global or node-local inequality and inspect its proof."
  - "Observe LP bounds and preserved integer points before and after a cut."
  - "Compare the exact certificate, processed nodes and number of LP solves."
prerequisites:
  - title: "OPT-011: Branch-and-Bound"
    url: /optimization/learn/algorithms/branch-and-bound/
concepts: [branch-and-cut, cutting-plane, valid-inequality, separation, global-cut, local-cut, relaxation-strength]
labs: [branch-and-cut-explorer]
reviewed_on: 2026-12-25
last_modified_at: 2026-12-25
math_reviewed: true
accessibility_reviewed: false
code_verified: true
robots: index,follow
sitemap: true
---

## Experiment with cutting planes

The original synthetic resource model from OPT-011 uses whole service blocks x and y, score 3x+2y, two resource constraints with limit B, and a minimum delivery D. Cuts are added only when the current LP optimizer violates a proven valid inequality.

{% include optimization/labs/branch-and-cut.html %}

## Explain your result

With default maximization, sum the two capacity constraints and round the integer sum down to x+y ≤ 4. The root LP upper bound changes from 35/3 to 11, and the integer point (3,1) achieves that bound. The no-cut search needs three LP solves at three nodes; the cut search needs two LP solves at one node. In the local-cut minimization scenario, the root branches first, and the cut x ≥ 2 is valid only in the branch with y ≤ 2. It would exclude the global optimal integer point (1,3) if incorrectly applied throughout the tree. The final minimum is 9 in both searches.

## Continue learning

Read [OPT-012: Branch-and-Cut]({{ '/optimization/learn/algorithms/branch-and-cut/' | relative_url }}) for proofs, examples, mathematics and knowledge checks. [Download the Python implementation]({{ '/assets/code/optimization/opt012_example.py' | relative_url }}).
