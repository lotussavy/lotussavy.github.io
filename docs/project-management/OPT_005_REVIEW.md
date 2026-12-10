# OPT-005 Release Review — Variables and Domains

**Review date:** December 9, 2026 (America/Chicago). **Disposition: PASS within the documented review scope.** OPT-005 and the Domain Explorer are published and verified live.

**Released source:** `e27bb088ee13366ed59031c313a3b0aa566f5c16`, branch `opt005-variables-domains-2026-12-09`. Subsequent documentation-only commits record completion without changing tested teaching code.

## Authorized package

The owner requested completing OPT-005, pushing it and making it live. This superseded the earlier design-only allocation under ADR-037. The release includes:

- [Complete Level 2 lesson](https://lotussavy.github.io/optimization/learn/modeling/variables-and-domains/): eleven sections, five aligned objectives, five knowledge checks, worked proofs and primary references.
- [Reusable/standalone Domain Explorer](https://lotussavy.github.io/optimization/labs/domains/): native controls, number lines, exact comparison table, independent domain/time checks, best-value selection, reset/error recovery and static fallback.
- [Independent Python reproduction](https://lotussavy.github.io/assets/code/optimization/opt005_example.py): Python 3.10+, standard library and exact rational arithmetic.
- Homepage Level 2, start guide, previous/next links, four glossary term destinations and a 40-entry local search catalog.

The four-lesson foundation MVP remains accepted under MVP_REVIEW_REPORT.md. This extension is an original nonlinear one-variable teaching model; LAB-C and OPT-006 remain planned.

## Content and mathematical review

The five objectives and assessments align with OPT_005_INSTRUCTIONAL_DESIGN.md. x is numerical runtime in hours; U is a supplied time allowance. The synthetic score S(x)=10x−2x² is measured in points, with coefficient units stated. Bounds and domain membership are checked together.

The continuous, integer and binary domains are [0,6], {0,...,6} and {0,1}, each intersected with x≤U. General integers can be negative when their bounds allow it. Interface grids do not define all real values. Binary means an optional one-hour run here; a four-hour block instead uses t=4y and 4y≤U.

Completing the square gives S(x)=12.5−2(x−2.5)². The unique continuous optimizer is min(U,2.5); finite-domain answers are obtained by complete enumeration and checked against independent piecewise certificates. At U=4 the answers are continuous x=2.5 / value 12.5, integer x=2 and 3 / value 12 and binary x=1 / value 8. At U=2.5, rounding upward to3 violates the unchanged time limit; integer x=2 is optimal. Binary U=0.5 leaves only0; U=0 leaves one point in every domain. An infeasible point's arithmetic score never competes as a feasible objective value.

Primary Gurobi variable documentation, Google's integer-model example and Python Fraction documentation were opened on the review date. They support definitions/implementation background; the score coefficients, scenario and certificates are original.

## Executed acceptance checks

| Area | Evidence and result |
|---|---|
| Mathematical/data/search tests | 48 Node tests pass, including eight new domain tests over 13 limits and 975 control/domain/candidate combinations; independent certificates, off-grid membership, nesting, rounding, ties, boundary/error cases and immutability |
| Built reference/metadata tests | Four tests pass; 40 entries = 30 terms + five lessons + five activities; all 15 public routes canonical/indexable/on sitemap; previews excluded |
| Python | All five examples execute; twelve regressions pass. New exact-rational certificates and domain checks pass; displayed code matches the download |
| Production build and links | Strict Jekyll build passes; 116 HTML pages and 4,949 same-site link/asset references checked |
| Browser regressions | Eight suites pass, retaining every earlier gate. New lesson/activity coverage checks types, both constraints, ties, rounding, sub-hour/zero limits, keyboard, reset/error recovery, math, mobile and static fallback |
| Accessibility/reflow | 45 audits = 15 routes × 1280/375/320 px; disclosures opened, math/fonts/search awaited; zero WCAG-tagged axe violations, document overflow, raw TeX or math errors |
| Direct production inspection | Lesson and activity, all three domains, integer ties, sub-hour infeasibility, keyboard/reset, search/links and 45 equations with 45 assistive-MathML alternatives verified |
| Public delivery | 15 public routes return HTTP 200; all 13 optimization JavaScript files and five Python downloads match repository bytes. Four metadata/index tests also pass against production snapshots |

The explicit selector label fixes an overlong accessible name that included option text. Static-fallback assertions now expect all ten released lesson/activity links. The result summary uses singular “hour” for one-hour decisions. Script URLs carry the Jekyll build timestamp so returning browsers fetch the current model/UI after a release. A retained older script was observed and corrected during public verification. These repairs preserve all existing assertions and release gates.

## Release evidence

| Stage | Result | Evidence |
|---|---|---|
| Candidate Optimization validation | Success | [Run](https://github.com/lotussavy/lotussavy.github.io/actions/runs/48443769861) |
| Candidate site-wide build/browser/performance | Success | [Run](https://github.com/lotussavy/lotussavy.github.io/actions/runs/48443769817) |
| Main Optimization validation | Success | [Run](https://github.com/lotussavy/lotussavy.github.io/actions/runs/48444277397) |
| Main site-wide checks | Success | [Run](https://github.com/lotussavy/lotussavy.github.io/actions/runs/48444277681) |
| Pages deployment | Success | [Run](https://github.com/lotussavy/lotussavy.github.io/actions/runs/48444276217) |
| Public lesson/activity/search/downloads | Verified | Direct browser and HTTP/source-identity checks recorded above |

## Performance baseline and limits

The candidate site-wide workflow records this Lighthouse 12.8.2 simulated mobile result:

| Page | Performance | Accessibility | SEO | LCP | CLS | TBT |
|---|---:|---:|---:|---:|---:|---:|
| OPT-005 | 93 | 100 | 100 | 2.0 s | 0 | 270 ms |

This is a local-CI lab baseline, not field-user Core Web Vitals or INP. An earlier candidate measured 86 performance and LCP 3.4 s. Record these as variable lab baselines rather than evidence of a software performance improvement; field-user performance remains unmeasured.

Accessibility review follows ADR-029: native controls, labels/status, keyboard, contrast, mathematical alternatives, narrow layouts and automated audits. Dedicated NVDA/VoiceOver/Orca compatibility remains unexecuted AT-001. The report does not claim universal assistive-technology compatibility, full WCAG conformance, independent external peer review, a student learning-outcome study or empirical machine validation.

## Release verdict and next milestone

**GO:** the complete owner-authorized OPT-005 package meets its recorded acceptance gates and is live. The public model, exact answers, narrative and executable reproduction agree. M5 is in progress; the next owner-directed milestone is **OPT-006: Linear Programs and Geometry — instructional design**. OPT-006 and LAB-C were not started here.
