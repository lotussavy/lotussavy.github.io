# OPT-007 Release Review — Integer and Mixed-Integer Models

**Review date:** December 9, 2026 (America/Chicago). **Disposition: PASS within the documented review scope.** OPT-007 and the Integrality Comparison are published and verified live.

**Released teaching source:** 8c7657f70a4e1d9bb9901a27baed84631c8b3e01, branch opt007-integer-mixed-models-2026-12-09, promoted after both final candidate workflows passed. A subsequent documentation-only closeout records verification without changing teaching code.

## Authorized package

The owner requested complete OPT-007 and live publication. ADR-039 superseded the preceding design-only handoff.

- [Complete lesson](https://lotussavy.github.io/optimization/learn/modeling/integer-and-mixed-integer-models/): eleven sections, five aligned objectives/questions, definitions, original certificates, binary activation and failure modes.
- [Integrality Comparison](https://lotussavy.github.io/optimization/labs/integrality/): reusable/standalone activity comparing LP, x-integer/y-continuous MILP and ILP; complete optimal sets, native controls, rule checks, rounding, presets, reset/error recovery and static fallback.
- [Exact Python reproduction](https://lotussavy.github.io/assets/code/optimization/opt007_example.py): Python 3.10+, standard library, exact Fraction boundary intersections and enumeration; displayed/downloaded code identical.
- Homepage Level 2, start guide, OPT-006 next link, four glossary additions and a52-entry local catalog:38 terms, seven lessons and seven activities.

Earlier releases remain accepted. OPT-008 has not been started.

## Mathematical and content review

The original model maximizes 4x+3y under x+y≤5.5,2x+y≤7 and 0≤x,y≤5. x,y measure activity-hours; integer restrictions mean whole one-hour scheduling blocks. Objective coefficients and resources are synthetic and have stated units. The LP optimum is uniquely(1.5,4), value 18, certified by4x+3y=2(x+y)+(2x+y)≤18 and attainment. The mixed optimum is uniquely(1,4.5), value 17.5; the integer optimum is uniquely(2,3), value 17.

Mixed solutions retain continuous y. The method exhausts integer x 0–5, optimizes each continuous y interval and preserves all tied intervals. The integer model enumerates all 36 domain pairs. The mixed feasible set is a union of vertical intervals, not a filled polygon joining different integer x values. Tied integer points do not imply all their convex combinations are feasible.

Nearest rounding gives(2,4), violating both default resources. Flooring gives feasible(1,4), score16<17. LP relaxation is an upper bound for the same maximization model; equality can occur. The displayed absolute gaps0.5 and 1 compare known optimal values and are distinct from MIP termination gaps. If x+y=0.5, LP/mixed are feasible while ILP is empty; an empty LP implies restricted infeasibility. Binary activation t≤5u is distinguished from minimum operation and from physical amount.

Primary Google OR-Tools, SciPy milp and HiGHS options documentation were opened December 9. Numeric examples, derivations and graphics are original. See OPT_007_INSTRUCTIONAL_DESIGN.md for alignment and supported ranges.

## Executed acceptance

| Area | Result |
|---|---|
| Mathematical/data/search |64 Node tests pass, including eight new groups over 36,456 independent geometry/objective cases and all 49 default coefficient pairs; earlier exhaustive gates retained |
| Generated catalog/metadata |Four tests pass;52 entries,19 canonical/indexable routes on the sitemap; previews excluded |
| Python |Seven examples execute;20 regressions pass, including 1,854 independent SciPy 1.17.0/HiGHS comparisons and exact displayed/downloaded-source identity |
| Build/links |Strict Jekyll build passes;120 HTML pages and 5,224 local link/asset references checked |
| Behavior |Ten suites pass: domain changes, distinct optima, rounding failures, integral relaxation, restricted infeasibility, full tied intervals, rule checks, keyboard, reset/error recovery, math, mobile and no-JavaScript fallbacks |
| Accessibility/reflow |57 audits=19 routes×1280/375/320px; zero WCAG-tagged axe violations, document overflow, raw TeX or math errors after math/fonts/search/disclosures are ready |
| Direct public interaction |Lesson and standalone comparison observed; LP/MILP/ILP values, rounding, thin-set infeasibility, reset and knowledge checks verified. 51 mathematical passages have 51 assistive-MathML alternatives, with zero renderer errors |
| Production delivery |All19 public routes return HTTP200; all 17 optimization JS files and seven Python downloads match source; four versioned comparison dependencies and compiled CSS load. Four metadata/catalog tests pass against downloaded production snapshots |

Every earlier gate remains enabled. Review flags were set after the first full Optimization validation passed, then the final candidate and main reran the complete workflows.

## Solver verification settings

The download itself has no solver dependency. The independent test harness uses SciPy 1.17.0/HiGHS, explicit bounds and integrality vectors, mip_rel_gap0, presolve off, and forwarded mip_feasibility_tolerance1e-9. In this pinned environment, default presolve returned an incorrect optimum or false infeasibility for two seeded half-hour mixed-domain fixtures; disabling presolve resolved them. Another fixture drifted about 6.25e-7 under default integrality tolerance; tighter tolerance resolved it.

Exact optimum, status, feasibility and integrality assertions were retained rather than weakened. Only SciPy's expected option-forwarding warning is suppressed. These are observations of this verification configuration, not a general claim about all solver versions.

## Release evidence

| Stage | Result | Evidence |
|---|---|---|
| Final candidate Optimization |Success|[candidate_optimization](https://github.com/lotussavy/lotussavy.github.io/actions/runs/48470875683)|
| Final candidate site-wide |Success|[candidate_site](https://github.com/lotussavy/lotussavy.github.io/actions/runs/48470875649)|
| Main Optimization |Success|[main_optimization](https://github.com/lotussavy/lotussavy.github.io/actions/runs/48471329126)|
| Main site-wide |Success|[main_site](https://github.com/lotussavy/lotussavy.github.io/actions/runs/48471329180)|
| Pages |Success|[pages](https://github.com/lotussavy/lotussavy.github.io/actions/runs/48471328518)|
| Public pages, controls, assets and catalog |Verified|Direct browser and source-identity checks above|

## Performance and review limits

Lighthouse12.8.2 simulated mobile baselines against local CI builds:

| Run | Performance | Accessibility | SEO | LCP | CLS | TBT |
|---|---:|---:|---:|---:|---:|---:|
| Final candidate | 81 | 100 | 100 | 3.7 s | 0 | 340 ms |
| Main | 90 | 100 | 100 | 2.0 s | 0 | 360 ms |

These variable lab measurements are not field-user Core Web Vitals or INP. The aspirational2.5s field LCP target is not claimed met; field performance remains unmeasured.

Native keyboard controls, named numerical/graph alternatives, contrast, reduced motion, narrow reflow and WCAG-tagged axe audits are included. Dedicated NVDA/VoiceOver/Orca compatibility remains unexecuted AT-001 under ADR-029. Assisted and automated review does not claim full WCAG conformance, independent external human peer review, a learning-outcome study or empirical operational validation.

## Closeout and next step

OPT-007 is Done. M5 remains In Progress because OPT-008 is still planned. The next owner-directed lesson is **OPT-008: Model Assumptions and Validation**. Begin its assumption-toggle and deliberately broken-model design when requested; no work on that lesson was performed here.
