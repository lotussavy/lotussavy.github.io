# Project State — Optimization Learning Lab

**Updated:** December 9, 2026 (America/Chicago).

**Current checkpoint:** OPT-007 Integer and Mixed-Integer Models and the reusable/standalone Integrality Comparison are published and verified live. The foundation MVP, OPT-005–006 and LAB-C remain accepted. M5 continues with OPT-008 still planned.

**Published teaching source:** 8c7657f70a4e1d9bb9901a27baed84631c8b3e01, branch opt007-integer-mixed-models-2026-12-09, promoted after both final candidate workflows passed. Documentation-only closeout records successful main/Pages/public checks without changing tested teaching code.

| Work item | State | Evidence / next action |
|---|---|---|
| BL-001–010 / foundation MVP |Done|Earlier reports; regressions retained|
| OPT-005–006 / domains and LP geometry |Done|OPT_005_REVIEW.md, OPT_006_REVIEW.md|
| BL-011 / LAB-C LP explorer |Done|Independent geometry/HiGHS and live verification|
| OPT-007 / lesson, comparison and Python |Done|OPT_007_REVIEW.md; aligned assessments, exact certificates and public verification|
| M5 / modeling expansion |In Progress|OPT-005–007 and LAB-C complete; OPT-008 planned|
| OPT-008 / Model Assumptions and Validation |Ready; not started|Next owner-directed instructional design|
| AT-001 / dedicated screen-reader compatibility |Ready; unexecuted|ADR-029 boundary retained|

## Live learning path

-  [OPT-007: Integer and Mixed-Integer Models](https://lotussavy.github.io/optimization/learn/modeling/integer-and-mixed-integer-models/)
-  [Integrality Comparison](https://lotussavy.github.io/optimization/labs/integrality/)
-  [Exact Python](https://lotussavy.github.io/assets/code/optimization/opt007_example.py)
-  Homepage Level 2, start guide and OPT-006 next link connect seven lessons, seven activities,38 glossary terms and 52 catalog entries. All19 public routes are canonical/indexable/on the sitemap; previews remain excluded.

## Evidence

Default LP(1.5,4)/18, x-integer mixed(1,4.5)/17.5 and integer(2,3)/17 share one linear objective and resources. LP superset bounds, rounding failures, complete mixed intervals/tied points, integer infeasibility and binary activation are explained without treating interface samples as continuous domains.

- 68 Node checks pass:64 model/data/search plus four generated catalog/metadata tests. New tests cover36,456 independent cases and all 49 default coefficient pairs.
- Seven Python examples execute;20 regressions pass, including 1,854 HiGHS comparisons with documented solver settings and source identity.
- Ten behavior suites and 57 accessibility/reflow audits pass across 19 routes×1280/375/320px. Strict Jekyll build checks 120 pages and 5,224 local references.
- Successful release gates: [candidate_optimization](https://github.com/lotussavy/lotussavy.github.io/actions/runs/48470875683), [candidate_site](https://github.com/lotussavy/lotussavy.github.io/actions/runs/48470875649), [main_optimization](https://github.com/lotussavy/lotussavy.github.io/actions/runs/48471329126), [main_site](https://github.com/lotussavy/lotussavy.github.io/actions/runs/48471329180), [pages](https://github.com/lotussavy/lotussavy.github.io/actions/runs/48471328518).
- Direct public controls, model comparisons, rounding, infeasibility and reset verified. 51 rendered mathematical passages have 51 assistive-MathML alternatives and zero errors. All19 routes return HTTP200;24 JS/Python files match source; deployed catalog/metadata tests pass.
- Main mobile Lighthouse: performance 90, accessibility 100, SEO 100, LCP 2.0 s, CLS 0, TBT 360 ms. This is a variable local simulation; field performance and the aspirational field LCP target remain unmeasured. AT-001 and external human peer/learner studies remain unperformed.

## Next exact action

When the owner begins the next lesson, design **OPT-008: Model Assumptions and Validation**. Define realistic assumption checks, an intentionally inconsistent model, independent detection tests and assessment alignment. Preserve prior releases and regression gates. OPT-008 is not started; no background work is implied.
