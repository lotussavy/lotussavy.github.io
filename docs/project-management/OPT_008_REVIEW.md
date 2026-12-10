# OPT-008 Release Review — Model Assumptions and Validation

**Date:** December 9, 2026 (America/Chicago). **Disposition: IN REVIEW.** Candidate branch: opt008-model-assumptions-validation-2026-12-09. The owner authorized complete OPT-008 and live publication under ADR-040.

## Package and content review

The eleven-section lesson, five aligned objectives/questions, reusable/standalone Model Audit Lab, exact Python and five glossary additions are implemented. See OPT_008_INSTRUCTIONAL_DESIGN.md for alignment, ranges and acceptance.

The original synthetic kit policy maximizes(P−C)n over integer0–12 with time0.5n≤T, demand n≤D and minimum n≥R. Defaults3h, demand4, minimum2, price12/cost7 give feasible2,3,4 and unique4/profit20. The independent certificate uses interval bounds and margin sign. Every optimum is preserved and audited.

Fault switches edit the encoded model while an independent minute-based audit retains every declared rule. Omissions, a matching optimum with extra invalid choices, negative profit, zero-margin ties and explicit infeasibility witnesses are distinguished. Hours/minutes conversion preserves results; inconsistent units are rejected before defining the encoded feasible set. A currently implied rule is reported separately from explicit coverage, avoiding the claim that every omitted expression changes the current feasible set.

Verification, declared-policy auditing, sensitivity and intended-use validation are separated. The scenario table is hypothetical, with listed inputs and fixed remaining rules; no empirical model validation is claimed. NASA-STD-7009B and the primary OR-Tools verification API were opened on the review date.

## Executed checks and pending gates

| Area | Evidence |
|---|---|
| Pure model |Eight new groups pass;79,092 sampled formulations agree with an independent bounds/sign oracle and policy checks|
| Python |Four new groups pass, including640 HiGHS comparisons, exact certificates and displayed/downloaded source identity|
| Build/catalog/browser/a11y |First candidate Optimization validation passed:76 Node checks,24 Python regressions,11 behavior suites and63 audits across21 routes×1280/375/320px; no WCAG-tagged axe violations, overflow, raw TeX or renderer errors. Strict build checks122 pages and5,361 local references|
| Main/Pages/public delivery |Pending; no release completion claimed yet|

## Review boundary and next gate

Audit native controls, labels, numerical/graph alternatives, keyboard, contrast, reduced motion, mobile reflow and WCAG-tagged axe. AT-001 dedicated screen-reader compatibility remains unexecuted under ADR-029. Automated/assisted review is not full WCAG conformance, external human peer review, a learning-outcome study or real-world model validation. Lighthouse is simulated local performance.

Pass both candidate workflows, promote tested source, then verify main/Pages/public controls, source delivery and metadata. Close OPT-008 and M5 only with recorded evidence. OPT-009 remains unstarted.

First candidate `ae0fad8c0e4bb04f805a90419d91cd3cd4545006` passed [Optimization validation](https://github.com/lotussavy/lotussavy.github.io/actions/runs/48474308825). Review flags now reflect executed checks; final candidate/main/Pages/public gates still precede completion. The objective is described as a dollar amount for the modeled period, preserving dimensional clarity.
