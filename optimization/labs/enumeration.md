---
layout: optimization-lesson
title: "Enumeration Explorer"
seo_title: "Enumeration Explorer: Candidate Counts and Exact Search | Optimization Lab"
description: "Count binary and multiway assignments and permutations, then step, play, pause or complete a small exact project search with honest incumbent and certificate states."
permalink: /optimization/labs/enumeration/
lesson_id: OPT-009-ACTIVITY
lesson_status: published
level: algorithms
level_label: Optimization Algorithms
difficulty: Beginner
estimated_minutes: 12
subtitle: "See the difference between finding a good answer and proving it is best."
learning_objectives:
  - "Explain growth in candidate counts and distinguish it from measured runtime."
  - "Interpret search coverage, incumbents, ties and exact completion certificates."
prerequisites:
  - title: "OPT-007: Integer and Mixed-Integer Models"
    url: /optimization/learn/modeling/integer-and-mixed-integer-models/
concepts: [enumeration, search-space, combinatorial-growth, time-complexity, big-o-notation, best-known-solution]
labs: [enumeration-explorer]
reviewed_on: 2026-12-10
last_modified_at: 2026-12-10
math_reviewed: false
accessibility_reviewed: false
code_verified: false
robots: index,follow
sitemap: true
---

## Count first, then search

The counting panel computes exact numbers without generating enormous spaces. The project panel checks every assignment of a small original synthetic model: each project is either chosen or skipped, effort is limited, and total benefit is maximized. An optional nonempty rule changes feasibility.

{% include optimization/labs/enumeration.html %}

## Explain the record

The four-project default has 16 candidates and nine feasible assignments. After eight ascending checks, the best-known benefit is 9. After ten, it is 11 but the record remains incomplete. Completing all sixteen checks certifies the unique optimizer A,D, assignment 1001, effort 7 and benefit 11.

At capacity 6 the exact tied optimizers are D and A,C, both benefit 8. At capacity 0, the empty choice is optimal if allowed; requiring at least one project makes the complete model infeasible. “None found” during an incomplete search is not a certificate of infeasibility.

The staircase shows the best feasible value found so far, and the table lists only checked candidates. No candidate is pruned. Full coverage certifies this finite model, while the candidate count alone is not a measured runtime or a lower bound on every algorithm.

## Continue learning

Read [OPT-009: Enumeration, Search, and Complexity]({{ '/optimization/learn/algorithms/enumeration-search-and-complexity/' | relative_url }}) for counting rules, the formulation, proof, complexity assumptions and five knowledge checks. [Download its Python reproduction]({{ '/assets/code/optimization/opt009_example.py' | relative_url }}), which runs with Python 3.10+ and the standard library.
