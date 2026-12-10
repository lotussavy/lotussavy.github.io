# Project State — Optimization Learning Lab

**Updated:** December 9, 2026 (America/Chicago).

**Current checkpoint:** OPT-008 Model Assumptions and Validation and reusable/standalone Model Audit Lab are published and verified live. M5/Level 2 modeling expansion is complete; the foundation MVP and earlier releases remain accepted.

**Published teaching source:** a693042230b24ce0ad634e659299f5164d6460c6, branch opt008-model-assumptions-validation-2026-12-09. Final candidate/main workflows, Pages and production verification passed. Documentation-only closeout does not change tested teaching code.

| Work item | State | Evidence / next action |
|---|---|---|
| BL-001–010 / foundation MVP |Done|Earlier reports and retained regressions|
| OPT-005–007 and LAB-C |Done|Original release reports preserved|
| OPT-008 / lesson, Model Audit Lab and Python |Done|OPT_008_REVIEW.md; five aligned assessments and independent checks|
| M5 / modeling expansion |Done|OPT-005–008 and LAB-C live; model/solver cross-check and full regressions pass|
| M6 / algorithms expansion |Ready; not started|OPT-009 instructional design is next|
| OPT-009 / Enumeration, Search, and Complexity |Ready; not started|Next owner-directed lesson|
| AT-001 / dedicated screen-reader compatibility |Ready; unexecuted|ADR-029 boundary retained|

## Live learning path

- [OPT-008: Model Assumptions and Validation](https://lotussavy.github.io/optimization/learn/modeling/model-assumptions-and-validation/)
- [Model Audit Lab](https://lotussavy.github.io/optimization/labs/model-audit/)
- [Exact Python](https://lotussavy.github.io/assets/code/optimization/opt008_example.py)
- Homepage, start guide and OPT-007 next link connect eight lessons, eight activities, 43 terms and 59 entries. All 21 public routes are canonical/indexable/on the sitemap; previews remain excluded.

## Evidence

The synthetic kit model separates verified arithmetic, declared-policy auditing and intended-use validation. It detects omissions, the matching-answer trap, incompatible units and contradictions; preserves negative/zero optima and every tie; reports currently implied rules separately; and labels sensitivity as hypothetical.

- 76 Node checks pass:72 model/data/search and four generated metadata/catalog tests. New coverage includes 79,092 independently checked sampled formulations.
- Eight Python examples execute;24 regressions pass, including 640 SciPy 1.17.0/HiGHS comparisons and displayed/downloaded source identity.
- Eleven behavior suites and 63 accessibility/reflow audits pass across 21 routes×1280/375/320px. Strict build checks 122 pages and 5,361 local references.
- Successful gates: [Candidate Optimization](https://github.com/lotussavy/lotussavy.github.io/actions/runs/48474769543), [Candidate site-wide](https://github.com/lotussavy/lotussavy.github.io/actions/runs/48474769547), [Main Optimization](https://github.com/lotussavy/lotussavy.github.io/actions/runs/48475221002), [Main site-wide](https://github.com/lotussavy/lotussavy.github.io/actions/runs/48475220997), [Pages](https://github.com/lotussavy/lotussavy.github.io/actions/runs/48475219989).
- Direct production checks confirm controls, omissions, units, contradictions, reset and 43 math/assistive-MathML passages with zero errors. All 21 routes return HTTP200;27 JS/Python files match source; deployed catalog/metadata checks pass.
- Main simulated mobile Lighthouse: performance 89, accessibility 100, SEO 100, LCP 3.4 s, CLS 0, TBT 140 ms. Field-user performance remains unmeasured. AT-001, external peer review, learning outcomes and empirical model validation remain unperformed.

## Next exact action

When the owner starts the next lesson, design **OPT-009: Enumeration, Search, and Complexity** in Level 3/Algorithms. Define a small candidate-count/search experiment, independent exact oracle and assessment alignment before implementation. Preserve the accepted foundation/modeling packages and all regression gates. OPT-009 is not started; no background work is implied.
