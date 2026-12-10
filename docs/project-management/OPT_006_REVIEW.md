# OPT-006 Release Review — Linear Programs and Geometry

**Review date:** December 9, 2026 (America/Chicago). **Disposition: PASS within the documented review scope.** OPT-006 and LAB-C are published and verified live.

**Released source:** `298e64ceb92ed22f47cb79c97f50a20445ff8d16`, branch `opt006-linear-programs-geometry-2026-12-09`, promoted to main after both final candidate workflows passed. A subsequent documentation-only closeout records verification without changing teaching code.

## Authorized package

The owner requested completing OPT-006 and making it live. ADR-038 superseded the preceding design-only handoff. The release includes:

- [Complete lesson](https://lotussavy.github.io/optimization/learn/modeling/linear-programs-and-geometry/): eleven sections, five aligned objectives, five knowledge checks, definitions, proofs, failure modes and primary references.
- [LAB-C: Linear Programming Explorer](https://lotussavy.github.io/optimization/labs/linear-programming/): reusable/standalone interaction, native controls, objective lines, vertex scores, full optimal-set descriptions, individual rule checks, reset, presets, error recovery and static fallback.
- [Exact Python reproduction](https://lotussavy.github.io/assets/code/optimization/opt006_example.py): Python 3.10+, standard library only, Fraction boundary intersections; identical to the displayed code.
- Homepage Level 2, start guide, OPT-005 next link, four glossary additions and a 46-entry local catalog: 34 terms, six lessons and six activities.

The accepted foundation MVP and OPT-005 are preserved. OPT-007 has not been started.

## Content and mathematical review

The original synthetic continuous model maximizes ax+by over real 0≤x,y≤10. Optional time x+y≤T, staffing 2x+y≤S and minimum x+y≥M are applied only when checked. Decision and parameter meanings, coefficient units, control ranges and the continuous domain are explicit. Half-hour candidate controls do not discretize the model.

At the default a=3, b=2, T=8, S=10 and minimum off, vertices are (0,0), (5,0), (2,6), (0,8). The unique optimizer is (2,6), value 18. Every feasible point satisfies 3x+2y=(x+y)+(2x+y)≤18. Attaining equality forces both resource boundaries, whose unique intersection proves uniqueness. Selected (3,4) is feasible with tight staffing but scores only 17; tightness alone does not prove optimality or a positive value of added capacity.

For objective 2x+y, the complete optimal segment (2,6)–(5,0) attains 10, including nonvertex (3,4). A zero objective makes every feasible point optimal. The UI describes the full convex hull of tied optimal vertices; its selection button chooses one vertex for convenience. Empty, line and singleton sets remain distinct. The vertex guarantee is scoped to a nonempty bounded polytope; fixed bounds prevent unbounded objective values in this lab. General LP examples distinguish an unbounded region from an unbounded objective.

MIT's geometry lecture, SciPy linprog and Python Fraction documentation were opened December 9. The numerical model, coefficients, derivations and graphics are original. JavaScript reuses verified LAB-B clipping geometry; Python independently enumerates boundary intersections using exact fractions. HiGHS test rows are constructed separately from the Python example.

## Executed acceptance checks

| Area | Result and evidence |
|---|---|
| Mathematical/data/search | 56 Node tests pass, including eight new LP groups, 40,656 independently checked LP settings and all 49 default coefficient pairs; all earlier exhaustive model tests retained |
| Generated catalog/metadata | Four tests pass; 46 entries, 17 canonical/indexable public routes on the sitemap; previews excluded |
| Python | Six examples execute; 16 regression tests pass. Four new LP groups include exact certificates, face semantics, validation, source identity and 618 SciPy 1.17.0/HiGHS comparisons |
| Build and links | Strict production Jekyll build passes; 118 HTML pages and 5,087 same-site link/asset references checked |
| Behavior | Nine browser suites pass, including unique/edge/zero optima, empty/line/singleton sets, objective-only changes, rule toggles, infeasible high-score exclusion, horizontal/vertical lines, keyboard, reset/error recovery, math, mobile and no-JavaScript fallback |
| Accessibility/reflow | 51 audits = 17 routes × 1280/375/320 px; zero WCAG-tagged axe violations, document overflow, raw TeX or math-renderer errors after math/fonts/search and disclosures are ready |
| Direct public interaction | Lesson and standalone lab verified; default optimum, nonvertex edge optimum, zero objective, empty set, selection, keyboard and reset observed. Lesson has 52 rendered mathematical passages, 52 assistive-MathML alternatives and zero renderer errors |
| Production delivery | 17 public routes return HTTP 200. All 15 optimization JavaScript files and six Python downloads match repository bytes; all three build-versioned lab scripts and compiled LP CSS load correctly. Four metadata/catalog tests pass against downloaded production snapshots |

The first complete candidate also passed both workflows. Final review flags were then set from that evidence, and range outputs were changed to suppress repeated announcements in favor of one atomic status summary. The final candidate and main reran the full gates. No previous assertion, suite or threshold was disabled.

## Release evidence

| Stage | Result | Link |
|---|---|---|
| Final candidate Optimization validation | Success | [Run 48452465913](https://github.com/lotussavy/lotussavy.github.io/actions/runs/48452465913) |
| Final candidate site-wide build/browser/performance | Success | [Run 48452465887](https://github.com/lotussavy/lotussavy.github.io/actions/runs/48452465887) |
| Main Optimization validation | Success | [Run 48452948200](https://github.com/lotussavy/lotussavy.github.io/actions/runs/48452948200) |
| Main site-wide checks | Success | [Run 48452948166](https://github.com/lotussavy/lotussavy.github.io/actions/runs/48452948166) |
| GitHub Pages deployment | Success | [Run 48452945787](https://github.com/lotussavy/lotussavy.github.io/actions/runs/48452945787) |
| Public pages, interactions, assets and catalog | Verified | Direct browser and HTTP/source-identity checks above |

## Performance baseline and review limits

Lighthouse 12.8.2 against the local CI build records the following simulated mobile baselines:

| Run | Performance | Accessibility | SEO | LCP | CLS | TBT |
|---|---:|---:|---:|---:|---:|---:|
| Final candidate | 85 | 100 | 100 | 3.5 s | 0 | 260 ms |
| Main | 81 | 100 | 100 | 3.6 s | 0 | 340 ms |

The earlier candidate scored 89 with LCP 3.3 s. These are variable lab measurements, not field-user Core Web Vitals, INP or evidence of a software performance improvement. The simulated LCP exceeds the blueprint's aspirational 2.5 s field target; production field performance remains unmeasured and is a maintenance measurement item.

Acceptance includes native keyboard controls, labels, numerical/graph alternatives, contrast, reduced motion, narrow reflow and WCAG-tagged axe audits. Dedicated NVDA/VoiceOver/Orca compatibility remains unexecuted AT-001 under ADR-029. Assisted and automated review does not claim full WCAG conformance, external human peer review, a learning-outcome study or empirical operational validation.

## Closeout and next step

OPT-006 and BL-011/LAB-C are Done. M5 remains In Progress because OPT-007–008 are still planned. The next owner-directed lesson is **OPT-007: Integer and Mixed-Integer Models**. Begin its instructional design and LP-relaxation/integer comparison when requested; no work on that lesson was performed in this release.
