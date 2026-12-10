# OPT-007 Release Review — Integer and Mixed-Integer Models

**Date:** December 9, 2026 (America/Chicago). **Disposition: IN REVIEW.** Candidate branch: opt007-integer-mixed-models-2026-12-09. The owner explicitly requested complete OPT-007 and live publication.

## Package and mathematical review

The complete eleven-section lesson, five aligned objectives/questions, reusable/standalone Integrality Comparison, exact standard-library Python and four glossary additions are implemented. See OPT_007_INSTRUCTIONAL_DESIGN.md for domains, units, assumptions, supported controls and assessment alignment.

Default maximize4x+3y under x+y≤5.5,2x+y≤7,0≤x,y≤5. Continuous optimum(1.5,4)/18, mixed x-integer optimum(1,4.5)/17.5 and integer optimum(2,3)/17. Nearest rounding(2,4) violates both resources; flooring(1,4) is feasible but scores16. LP set inclusion gives upper bounds; absolute gaps between known optima are distinct from solver stopping gaps.

The complete mixed set is a union of vertical y intervals at integer x, not a filled polygon joining them. All ties and zero-objective intervals/points are preserved. With x+y=0.5, LP/mixed are feasible but integer is empty; empty LP implies restricted emptiness. Binary activation and continuous amount are distinguished, including the need for an additional minimum-operation rule.

Primary Google OR-Tools, SciPy milp and HiGHS option documentation were opened December9. Numeric examples, certificates and graphics are original.

## Executed checks and pending gates

| Area | Evidence |
|---|---|
| Pure model | Eight new Node groups pass;36,456 independent geometry/objective comparisons and49 default coefficient pairs |
| Python | Four new groups pass, including1,854 HiGHS comparisons and displayed/downloaded-source identity |
| Solver verification settings | SciPy1.17.0, presolve off after reproduced bad reductions, mip_rel_gap0 and tighter forwarded mip_feasibility_tolerance1e-9; exact assertions retained |
| Build/catalog/browser/a11y | First candidate Optimization workflow passed:68 Node checks,20 Python regressions,10 behavior suites and57 audits=19 routes×1280/375/320px; zero WCAG-tagged axe violations, overflow, raw TeX or renderer errors. Strict build checks120 pages and5,224 local references |
| Main/Pages/public delivery | Pending; do not mark complete before live verification |

SciPy's standard mixed-domain presolve returned an incorrect optimum or false infeasibility for two seeded fixtures. Disabling presolve resolved those checks. A third fixture's default integrality tolerance produced objective drift around6.25e-7; tightening HiGHS feasibility to1e-9 resolved it without relaxing acceptance tolerances. These are observations of this pinned verification environment, not a broad claim about all solver versions. The downloadable exact example is independent of SciPy.

## Review boundary and next gate

Native controls, numerical/graph alternatives, keyboard, contrast, reduced motion, mobile reflow and WCAG-tagged axe audits are in scope. Dedicated screen-reader compatibility remains unexecuted AT-001 under ADR-029. Assisted/automated review is not full WCAG conformance, external human peer review, a learner-outcome study or empirical model calibration. Lighthouse is simulated local performance, not field-user Core Web Vitals.

Pass both candidate workflows, then promote tested source and verify main, Pages, public controls, source-identical assets and metadata. Record exact evidence and update continuity files. OPT-008 remains unstarted.

First candidate `15cb19b052d4d7588709750f671ec865c60eddc6` passes [Optimization validation](https://github.com/lotussavy/lotussavy.github.io/actions/runs/48470526574). Review flags now reflect completed checks; final candidate/main/public gates still precede completion.
