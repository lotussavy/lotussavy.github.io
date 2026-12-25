---
layout: optimization-lesson
title: "Annotated Solver Log Explorer"
seo_title: "Annotated Solver Log Explorer | Optimization Lab"
description: "Replay a reproducible branch-and-bound trace, inspect the feasible objective and global bound, test gap targets and limits, and interpret termination."
permalink: /optimization/labs/solver-logs/
lesson_id: OPT-014-ACTIVITY
lesson_status: published
level: algorithms
level_label: Optimization Algorithms
difficulty: Intermediate
estimated_minutes: 25
subtitle: "Watch the certificate evolve as a deterministic search proceeds."
learning_objectives:
  - "Inspect processed and open nodes, feasible objective, bound and both gap measures."
  - "Explain termination before exact proof and unavailable or infinite gaps."
  - "Compare objective directions, shifts and exact certificates."
prerequisites:
  - title: "OPT-011: Branch-and-Bound"
    url: /optimization/learn/algorithms/branch-and-bound/
  - title: "OPT-013: Heuristics vs Exact Methods"
    url: /optimization/learn/algorithms/heuristics-versus-exact-methods/
concepts: [best-known-solution, optimality-gap, relative-optimality-gap, global-objective-bound, gap-tolerance, solver-status, node-limit, time-limit, optimality-certificate]
labs: [solver-logs-explorer]
reviewed_on: 2026-12-25
last_modified_at: 2026-12-25
math_reviewed: true
accessibility_reviewed: false
code_verified: true
robots: index,follow
sitemap: true
---

## Read the progress of an exact search

This small generated teaching log uses best-bound branch-and-bound with integer-tightened fractional knapsack bounds. It is not a commercial-solver log. The node count is deterministic work, not time. Predict how the gap will change before advancing the replay.

{% include optimization/labs/solver-logs.html %}

## Interpret the outcome

The first scenario begins with 19 and an upper bound of 22. After nine processed nodes, the feasible pair B,C attains 22, proving optimality. The second scenario keeps the feasible benefit at 15 as the upper bound falls from 23 to 15 at row 11. The absolute gap is the width of the certified interval, not necessarily the actual objective loss. Change the shift to explore infinite and opposite-sign relative gaps, or disable the warm start to see a missing feasible objective. A gap-target or node-limit stop is not automatically an exact certificate.

## Continue learning

Read [OPT-014: Optimality Gap and Solver Logs]({{ '/optimization/learn/algorithms/optimality-gap-and-solver-logs/' | relative_url }}) for the mathematical proof, production log interpretation and knowledge checks. [Download the Python implementation]({{ '/assets/code/optimization/opt014_example.py' | relative_url }}).
