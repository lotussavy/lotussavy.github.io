# OPT-006 Instructional Design — Linear Programs and Geometry

**Date:** December 9, 2026 (America/Chicago). **Scope:** complete OPT-006 and LAB-C for the owner's requested live release; ADR-038 supersedes the older design-only handoff.

## Learning alignment

| Objective | Experiment or explanation | Assessment |
|---|---|---|
| Recognize a continuous LP | Linear score/constraints; contrast OPT-005's quadratic and integer restrictions | Question 1 |
| Interpret region, vertices and level lines | Reuse LAB-B region; change only a,b; horizontal/vertical/zero cases | Predictions 1–4; vertex table |
| Find and certify an optimum | Compare all vertices, derive 18-point bound and prove attainment/uniqueness | Question 2 |
| Preserve the whole optimal face; distinguish tightness | (3,4) tight but suboptimal for 3x+2y; optimal nonvertex for 2x+y | Questions 3–4 |
| Distinguish degenerate/infeasible/unbounded cases | Empty, line, point and zero presets; fixed box scope and external unbounded example | Question 5 |

## Original synthetic model

Maximize ax+by over real 0≤x,y≤10. Active time x+y≤T and staffing 2x+y≤S are optional; minimum x+y≥M is off by default. x,y are activity-hours; a,b are points/hour; T,M hours; S staff-hours. T ranges 0–20, S 0–30, M 0–20, a,b 0–6, all integer parameters. Candidate controls move by half an hour but the domain remains continuous.

Default T=8, S=10, minimum off, a=3, b=2, selected (3,4). Vertices (0,0),(5,0),(2,6),(0,8); unique optimizer (2,6), score18. Global certificate: 3x+2y=(x+y)+(2x+y)≤18, attained only at the two tight resource boundaries' unique intersection.

For a=2,b=1, staffing bounds the score by10 and every point on (2,6)–(5,0) attains it. For a=b=0 every feasible point is optimal. The full optimal face is the convex hull of optimal vertices. Never claim every optimizer must be a vertex.

## Implementation and interaction

- Shared lesson layout; eleven sections, five objectives/questions, primary references and source-identical Python.
- Reusable include and standalone LAB-C. Pure LP module adds objective evaluation to verified LAB-B clipping geometry; separate DOM controller. Versioned script URLs avoid returning-browser cache mismatch.
- Native labels/controls, reset, preset selector, choose-one-optimal-vertex action, per-rule checks, full optimal-set text, vertex scores and SVG. Shape/line/dash/text encoding does not rely on color alone.
- Static correct default graph/tables with disabled controls when JavaScript is absent. Mobile graph/table overflow stays within named keyboard-focusable scrollers. Reduced-motion support and recoverable error state.
- Fixed box always applies: all nonempty models have finite attained maxima. Empty/line/singleton remain distinct. Binding does not imply optimality or a positive shadow price.

## Independent verification plan

Eight Node LP tests include fixed-corner reference cases, all49 default coefficient pairs, 40,656 supported model comparisons against an independently implemented boundary-intersection oracle, optimal-face semantics, axis/zero level lines, membership, errors and immutability. Existing exhaustive LAB-B geometry tests remain enabled.

Python uses exact Fraction boundary enumeration rather than clipping. Four regression groups cover certificates/convex combinations, validation, displayed/downloaded source identity and 618 independent SciPy1.17.0/HiGHS comparisons (490 fixture/coefficient cases plus128 seeded cases). Compare optimal value and feasibility; do not demand the same chosen optimizer when ties exist.

Extend navigation, glossary34/search46, six-lesson journey, nine behavior suites, 17-route ×3-viewport accessibility/reflow audit, strict build/link checks and mobile Lighthouse. Candidate gates precede main promotion; main checks, Pages and direct production review precede Done. Dedicated screen-reader compatibility remains AT-001 under ADR-029; assisted review does not imply external human peer review or learner outcomes.
