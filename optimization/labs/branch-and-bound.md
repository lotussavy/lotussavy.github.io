---
layout: optimization-lesson
title: "Branch-and-Bound Tree"
seo_title: "Branch-and-Bound Tree: Interactive Search and Pruning | Optimization Lab"
description: "Step through an exact integer optimization tree, compare node LP bounds, track the incumbent and prove optimality or infeasibility in LAB-D."
permalink: /optimization/labs/branch-and-bound/
lesson_id: OPT-011-ACTIVITY
lesson_status: published
level: algorithms
level_label: Optimization Algorithms
difficulty: Intermediate
estimated_minutes: 20
subtitle: "Solve one node at a time and see why each branch closes."
learning_objectives:
  - "Trace each node relaxation and valid disjunction."
  - "Distinguish node bounds, global bounds and feasible incumbents."
  - "Recognize all three fathoming mechanisms and exact terminal status."
prerequisites:
  - title: "OPT-010: LP Relaxations and Bounds"
    url: /optimization/learn/algorithms/lp-relaxations-and-bounds/
concepts: [branch-and-bound, branching, search-node, node-bound, fathoming, search-frontier]
labs: [branch-and-bound-tree]
reviewed_on: 2026-12-25
last_modified_at: 2026-12-25
math_reviewed: true
accessibility_reviewed: false
code_verified: true
robots: index,follow
sitemap: true
---

## Explore the search

This is an original synthetic two-variable model. Whole blocks x and y earn score 3x+2y, consume two resources with limit B, and must collectively deliver at least D blocks.

{% include optimization/labs/branch-and-bound.html %}

## Explain your result

For default maximization, the LP root is fractional at (7/3, 7/3) with upper bound 35/3. Right-first search creates an incumbent of 11 at (3,1), then prunes the remaining node when its LP upper bound is 11. A gap of zero or an exhausted frontier with an incumbent certifies optimality. Switch to minimizing to observe lower bounds, and compare left-first versus right-first traversal. The LP-only case finishes with no incumbent, which certifies integer infeasibility; the both-infeasible case finishes at the root.

## Continue learning

Read [OPT-011: Branch-and-Bound]({{ '/optimization/learn/algorithms/branch-and-bound/' | relative_url }}) for the derivations, global bounds, exact implementation and knowledge checks. [Download the Python example]({{ '/assets/code/optimization/opt011_example.py' | relative_url }}).
