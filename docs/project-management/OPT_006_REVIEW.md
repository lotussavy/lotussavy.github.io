# OPT-006 Release Review — Linear Programs and Geometry

**Review date:** December 9, 2026 (America/Chicago). **Disposition: IN REVIEW.** The owner authorized complete OPT-006 and live publication. Candidate branch: opt006-linear-programs-geometry-2026-12-09.

## Package and mathematical review

Eleven lesson sections, five aligned objectives/questions, original two-variable continuous LP, reusable/standalone LAB-C, exact standard-library Python, four glossary additions and six-lesson discovery/navigation. See OPT_006_INSTRUCTIONAL_DESIGN.md for alignment and supported inputs.

Default maximize3x+2y over 0≤x,y≤10, x+y≤8, 2x+y≤10. Vertices (0,0),(5,0),(2,6),(0,8); unique optimizer(2,6), value18. Certificate 3x+2y=(x+y)+(2x+y)≤18; equality requires both resource boundaries. Selected(3,4) is feasible with tight staffing but scores17.

For objective2x+y, the full optimal segment (2,6)–(5,0) attains10, including nonvertex(3,4). All feasible points optimize a zero objective. Empty, line and singleton presets remain distinct. Bounds prevent unbounded objective values. A general LP can be unbounded or have no vertices; the vertex guarantee is explicitly scoped to nonempty bounded polytopes. Interface samples do not define the continuous domain.

MIT's primary geometry lecture, SciPy linprog and Python Fraction documentation were opened December9. The synthetic coefficients, derivations and graphics are original. Python boundary enumeration is independent of JS clipping; HiGHS rows are built separately in the tests.

## Executed checks

| Area | Current evidence |
|---|---|
| Mathematical/data/search | 56 Node checks pass, including eight new LP groups, 40,656 independent comparisons and all49 default objective pairs; previous exhaustive geometry checks retained |
| Python LP | Example executes; four regression groups pass, including618 HiGHS comparisons under SciPy1.17.0 and displayed/downloaded-source identity |
| Generated catalog/metadata | Pending build: expect46 entries=34 terms+6 lessons+6 activities,17 public routes |
| Browser/accessibility | Pending candidate run; new suite plus all eight earlier suites and51 viewport audits retained |
| Main/Pages/public delivery | Pending; do not mark release complete before verification |

## Review boundary

Native keyboard controls, named numerical/graph alternatives, reduced motion, mobile reflow and WCAG-tagged axe audits are included in acceptance. Dedicated NVDA/VoiceOver/Orca compatibility remains unexecuted AT-001 under ADR-029. Automated/assisted inspection is not full WCAG conformance, an independent external human peer review, or a learning-outcome study. Lighthouse is a local simulated baseline, not field-user performance.

## Next gate

Run both candidate workflows; resolve observed defects without weakening old tests. Only after they pass, promote the tested source to main, verify main checks/Pages and inspect production interactions/assets/metadata. Update this report and current continuity records with exact evidence.
