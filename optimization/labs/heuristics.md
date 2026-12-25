---
layout: optimization-lesson
title: "Heuristic vs Exact Explorer"
seo_title: "Heuristic vs Exact Explorer: Greedy, Local Search and Proof | Optimization Lab"
description: "Compare deterministic greedy selection, local improvement, warm-started exact enumeration and a fractional LP bound on the same 0–1 selection instance."
permalink: /optimization/labs/heuristics/
lesson_id: OPT-013-ACTIVITY
lesson_status: published
level: algorithms
level_label: Optimization Algorithms
difficulty: Intermediate
estimated_minutes: 20
subtitle: "Experiment with fast feasible plans, search budgets and optimality proof."
learning_objectives:
  - "Compare greedy and locally improved feasible plans on the same instance."
  - "Interpret the fractional LP bound and integer-tightened objective gap."
  - "Recognize when a search prefix or full enumeration supplies a global certificate."
prerequisites:
  - title: "OPT-009: Enumeration, Search, and Complexity"
    url: /optimization/learn/algorithms/enumeration-search-and-complexity/
  - title: "OPT-010: LP Relaxations and Bounds"
    url: /optimization/learn/algorithms/lp-relaxations-and-bounds/
concepts: [heuristic, exact-method, greedy-heuristic, local-search, neighborhood, warm-start, knapsack-problem, optimality-gap, optimality-certificate]
labs: [heuristics-explorer]
reviewed_on: 2026-12-25
last_modified_at: 2026-12-25
math_reviewed: true
accessibility_reviewed: false
code_verified: true
robots: index,follow
sitemap: true
---

## Experiment with project selection

Six original synthetic projects require positive integer resource units and deliver nonnegative integer benefits. Choose any subset under the resource capacity; the empty selection is feasible. A greedy construction and optional local improvement find a feasible plan. An exact search examines a prefix of the 64 subsets, optionally starting with that plan. A fractional LP upper bound permits a certificate even before the full search if a feasible plan attains its integer floor.

{% include optimization/labs/heuristics.html %}

## Explain your result

The default greedy density rule obtains 19 via A,D,F and cannot improve with a single add or swap. B,C delivers 22 and is certified optimal since the exact fractional LP bound is 114/5, floor 22. In the improvement scenario the heuristic goes from 23 to 25 after one swap, attaining the integer upper bound. In the coincidental-optimum scenario, the heuristic has value 15 but the upper bound is 23; only a separate proof such as complete enumeration certifies 15. Counts compare work units, not wall-clock time.

## Continue learning

Read [OPT-013: Heuristics vs Exact Methods]({{ '/optimization/learn/algorithms/heuristics-versus-exact-methods/' | relative_url }}) for the model, reasoning and knowledge checks. [Download the Python implementation]({{ '/assets/code/optimization/opt013_example.py' | relative_url }}).
