---
layout: optimization-lesson
title: "Model Audit Lab"
seo_title: "Model Audit Lab: Missing Rules, Units and Validation | Optimization Lab"
description: "Audit encoded constraints against a declared policy, reject inconsistent units, explain infeasibility and compare synthetic sensitivity scenarios."
permalink: /optimization/labs/model-audit/
lesson_id: OPT-008-ACTIVITY
lesson_status: published
level: modeling
level_label: Mathematical Modeling
difficulty: Beginner
estimated_minutes: 10
subtitle: "Trace the rules. Check the units. Audit the decision."
learning_objectives:
  - "Diagnose missing rules, inconsistent units and conflicting requirements."
  - "Separate internal checks and sensitivity experiments from real-world validation."
prerequisites:
  - title: "OPT-007: Integer and Mixed-Integer Models"
    url: /optimization/learn/modeling/integer-and-mixed-integer-models/
concepts: [model-assumption, model-verification, model-validation, dimensional-consistency, sensitivity-analysis]
labs: [model-audit]
reviewed_on: 2026-12-09
last_modified_at: 2026-12-09
math_reviewed: true
accessibility_reviewed: false
code_verified: false
robots: index,follow
sitemap: true
---

## Inspect the question before its answer

This synthetic model chooses how many kits to complete and sell in one period. Rule switches intentionally alter the encoded formulation. The declared policy retains the original demand and service rules, while shared numerical inputs can change to define a new hypothetical scenario.

{% include optimization/labs/validation.html %}

## Explain the audit

The complete default policy allows2,3,4 kits and optimizes at4, profit20. Omitting demand gives encoded optimum6, profit30, but violates the declared sales limit4. Omitting the minimum can leave the same optimum while allowing extra disallowed choices.

Hours and minutes give identical results when both sides are converted consistently. A mixed-unit expression is rejected before solving; that state differs from a valid but infeasible model with contradictory requirements. Negative contribution margin can also produce a negative optimum without infeasibility.

Sensitivity comparisons show conditional model responses. They do not provide observed evidence about a real business. The audit's internal checks establish consistency with a declared teaching policy.

## Continue learning

Read [OPT-008: Model Assumptions and Validation]({{ '/optimization/learn/modeling/model-assumptions-and-validation/' | relative_url }}) for the verification/validation distinction, certificates, a practical evidence plan, five knowledge checks and the [exact Python reproduction]({{ '/assets/code/optimization/opt008_example.py' | relative_url }}).
